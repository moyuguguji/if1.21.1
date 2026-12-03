// 伤害修正与难度战斗机制
// Java 类引用见 util/import.js($LivingShieldBlockEvent)
// 难度配置见 util/constdef.js(LIST_DIFFICULTIES / LIST_BOSSES)

// 1. 盾牌格挡标记
NativeEvents.onEvent($LivingShieldBlockEvent, event => {
    const { entity } = event
    if (entity.isPlayer() && event.blocked) {
        entity.persistentData.putBoolean('kubejs:shield_blocked', true)
    }
})

// 判断一次伤害是不是 Stealth and Alert 的刺杀
// 依据: data/stealth_and_alert/damage_type/assassination.json 里 message_id = "assassination"
function isAssassination(source) {
    if (!source) return false
    try {
        if (source.type().msgId === 'assassination') return true
    } catch (e) { }
    try {
        let t = source.getType()
        if (t === 'assassination' || t === 'stealth_and_alert:assassination') return true
    } catch (e) { }
    return false
}

// 2. 玩家受击: 难度受击倍率 + 指令加护/业 + 永恒难度特殊受击效果
EntityEvents.beforeHurt(event => {
    const { entity, source, damage } = event
    if (!source || !entity || !entity.isPlayer()) return
    // 刺杀伤害(stealth_and_alert:assassination)不吃难度/加护/业 的伤害修正, 直接放行
    if (isAssassination(source)) return
    if (entity.persistentData.getBoolean('kubejs:shield_blocked')) {
        entity.persistentData.remove('kubejs:shield_blocked')
        return
    }

    let difficulty = entity.persistentData.getByte(PD_KEY_DIFFICULTY)
    let diffCfg = LIST_DIFFICULTIES[difficulty]
    if (!diffCfg) return

    event.setDamage(damage * diffCfg.hurtMul)

    // 指令加护: 每层 -2% 受到伤害
    let cpEffect = entity.getEffect('kubejs:command_protection')
    if (cpEffect) {
        event.setDamage(event.damage * (1 - 0.02 * (cpEffect.amplifier + 1)))
    }

    // 业: 每 10 层 +5% 受到伤害
    let karmaEffect = entity.getEffect('kubejs:karma')
    if (karmaEffect) {
        event.setDamage(event.damage * (1 + 0.005 * (karmaEffect.amplifier + 1)))
    }

    let handler = difficultyHurtHandlers[difficulty]
    if (handler) handler(event)
})

/** @type {Record<number, (event: import("dev.latvian.mods.kubejs.entity.BeforeLivingEntityHurtKubeEvent").$BeforeLivingEntityHurtKubeEvent) => void>} */
let difficultyHurtHandlers = {
    5: event => {
        const { entity, source } = event
        let immediate = source.getImmediate()
        let actual = source.getActual()
        let player = entity

        // 无主箭矢(发射器等): 50% 概率随机负面效果
        if (!actual && immediate && immediate.type == 'minecraft:arrow') {
            if (player.random.nextFloat() > 0.5) return
            let randomEffectList = [
                { effect: 'minecraft:blindness', duration: 100, amplifier: 0 },
                { effect: 'minecraft:poison', duration: 100, amplifier: 0 },
                { effect: 'minecraft:slowness', duration: 100, amplifier: 0 },
                { effect: 'minecraft:weakness', duration: 100, amplifier: 0 },
                { effect: 'minecraft:levitation', duration: 40, amplifier: 0 },
                { effect: 'minecraft:instant_damage', duration: 0, amplifier: 0 },
                { effect: 'minecraft:mining_fatigue', duration: 100, amplifier: 0 }
            ]
            let selectedEffect = randomEffectList[player.random.nextInt(randomEffectList.length)]
            player.potionEffects.add(selectedEffect.effect, selectedEffect.duration, selectedEffect.amplifier)
        }

        if (actual && actual.type == 'minecraft:wither') {
            if (player.health > 2) player.attack(1)
        } else if (immediate && immediate.type == 'minecraft:ender_dragon') {
            if (!player.potionEffects.isActive('minecraft:blindness')) {
                player.potionEffects.add('minecraft:blindness', 100, 1)
            }
        } else if (immediate && immediate.type == 'minecraft:phantom') {
            if (!player.potionEffects.isActive('minecraft:levitation')) {
                player.potionEffects.add('minecraft:levitation', 100, 1)
            }
            if (!player.potionEffects.isActive('minecraft:weakness')) {
                player.potionEffects.add('minecraft:weakness', 60, 0)
            }
        } else if (immediate && immediate.type == 'minecraft:area_effect_cloud') {
            player.attack(player.maxHealth * 0.02)
        }
    }
}

/** @type {Record<number, (event: import("dev.latvian.mods.kubejs.entity.BeforeLivingEntityHurtKubeEvent").$BeforeLivingEntityHurtKubeEvent) => void>} */
let difficultyAttackHandlers = {
    5: event => {
        if (event.source.player.random.nextFloat() > 0.1) return
        event.setDamage(0)
    }
}

/** 首次受击给怪物按倍率翻血并补齐生命 */
function applyFirstHitHealthMul(event, target, hpMul) {
    event.setDamage(0)
    target.tags.add('attacked')
    target.tags.remove('easy')
    target.setMaxHealth(target.maxHealth * hpMul)
    target.heal(target.maxHealth * 0.9)
    target.attack(target.maxHealth * 0.1)
}

// 3. 玩家攻击: 难度攻击倍率 + 怪物受击难度特殊机制(合并为一个监听减少重复派发)
EntityEvents.beforeHurt(event => {
    const { entity, source, damage } = event
    if (!source || !entity) return
    let player = source.player
    if (!player) return
    if (isAssassination(source)) return

    let difficulty = player.persistentData.getByte(PD_KEY_DIFFICULTY)
    let diffCfg = LIST_DIFFICULTIES[difficulty]
    if (!diffCfg) return

    event.setDamage(damage * diffCfg.attackMul)
    let attackHandler = difficultyAttackHandlers[difficulty]
    if (attackHandler) attackHandler(event)

    if (!entity.living || !entity.monster) return
    /** @type {import("net.minecraft.world.entity.LivingEntity").$LivingEntity} */
    let target = entity

    // 目标身上的指令加护/业修正
    let cpEffect = target.getEffect('kubejs:command_protection')
    if (cpEffect) {
        event.setDamage(event.damage * (1 - 0.02 * (cpEffect.amplifier + 1)))
    }
    let karmaEffect = target.getEffect('kubejs:karma')
    if (karmaEffect) {
        event.setDamage(event.damage * (1 + 0.005 * (karmaEffect.amplifier + 1)))
    }

    let isBoss = LIST_BOSSES.includes(target.type)

    switch (difficulty) {
        case 0: {
            if (isBoss && !target.tags.contains('easy') && !target.tags.contains('attacked')) {
                target.tags.add('easy')
                target.setMaxHealth(target.maxHealth * 0.5)
                let targetAttack = target.getAttribute('minecraft:generic.attack_damage')
                if (targetAttack) {
                    targetAttack.setBaseValue(targetAttack.baseValue * 0.5)
                }
            }
            break
        }
        case 3: {
            if (!target.tags.contains('attacked')) {
                applyFirstHitHealthMul(event, target, 1.5)
            }
            if (!target.tags.contains('banxue') && !isBoss && target.health <= target.maxHealth / 2) {
                if (player.random.nextFloat() <= 0.05) {
                    target.tags.add('banxue')
                    target.potionEffects.add('minecraft:resistance', 20, 4, false, false)
                }
            }
            break
        }
        case 4: {
            // 首次受击: 普通怪 ×2.5 血, Boss ×3.5 血
            if (!target.tags.contains('attacked')) {
                applyFirstHitHealthMul(event, target, isBoss ? 3.5 : 2.5)
            }
            if (!target.tags.contains('banxue') && !isBoss && target.health <= target.maxHealth / 2) {
                if (player.random.nextFloat() <= 0.1) {
                    target.tags.add('banxue')
                    target.potionEffects.add('minecraft:resistance', 60, 4, false, false)
                }
            }
            break
        }
        case 5: {
            let targetArmor = target.getAttribute('minecraft:generic.armor')
            if (!target.tags.contains('attacked')) {
                applyFirstHitHealthMul(event, target, isBoss ? 3.5 : 1.5)
                if (targetArmor) {
                    if (!isBoss) {
                        if (targetArmor.value > 15) {
                            targetArmor.setBaseValue(15 - targetArmor.value + targetArmor.baseValue)
                        } else if (targetArmor.value < 5) {
                            targetArmor.setBaseValue(5 - targetArmor.value + targetArmor.baseValue)
                        }
                    } else if (targetArmor.value < 15) {
                        targetArmor.setBaseValue(15 - targetArmor.value + targetArmor.baseValue)
                    }
                }
            }
            if (!target.tags.contains('banxue') && !isBoss && target.health <= target.maxHealth / 2) {
                if (player.random.nextFloat() <= 0.2) {
                    target.tags.add('banxue')
                    target.potionEffects.add('minecraft:resistance', 100, 4, false, false)
                }
            }
            if (target.type == 'minecraft:enderman') {
                if (!target.potionEffects.isActive('minecraft:invisibility')) {
                    target.potionEffects.add('minecraft:invisibility', 100, 1, false, false)
                }
                if (player.random.nextFloat() <= 0.25) {
                    let randomNum = player.random.nextInt(5) - 2
                    player.teleportTo(target.getX() + randomNum, target.getY(), target.getZ() + randomNum)
                }
            }
            break
        }
    }
})
