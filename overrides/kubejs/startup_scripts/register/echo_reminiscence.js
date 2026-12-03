// priority: 100
// 原版敌对生物「回声」与「追忆」饰品注册（使用 KubeJS Curios 附属）
// - 栏位定义: data/kubejs/curios/slots/echo.json & reminiscence.json（默认各 2 槽位）
// - 实体绑定: data/kubejs/curios/entities/echo_reminiscence.json
// - 回声 (kubejs:echo_<mob>): 佩戴时每秒（每 20 tick）有 1% 概率发出对应生物声音
// - 追忆 (kubejs:reminiscence_<mob>): 效果暂为空，预留 Curios 能力挂载点
// - 贴图: textures/item/echo_scroll.png (16x16) & textures/item/reminiscence.png (16x16)
// - 名称与 Tooltip 走 assets/kubejs/lang/zh_cn.json + client_scripts/event/item_tooltips.js

const ECHO_SOUND_INTERVAL_TICKS = 20
const ECHO_SOUND_CHANCE = 0.01

/**
 * MC 1.21.1 原版敌对生物列表（共 37 种，不含未自然生成的巨人与幻术师）
 * sound 均已对照 MC 1.21.1 SoundEvent 注册表校验
 */
const VANILLA_HOSTILE_MOBS = [
    { id: 'blaze',            sound: 'minecraft:entity.blaze.ambient',            volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'bogged',           sound: 'minecraft:entity.bogged.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'breeze',           sound: 'minecraft:entity.breeze.idle_ground',       volume: 1.0, pitch: 1.0,  rarity: 'rare'     },
    { id: 'cave_spider',      sound: 'minecraft:entity.spider.ambient',           volume: 1.0, pitch: 1.25, rarity: 'uncommon' },
    { id: 'creeper',          sound: 'minecraft:entity.creeper.primed',           volume: 1.0, pitch: 0.5,  rarity: 'uncommon' },
    { id: 'drowned',          sound: 'minecraft:entity.drowned.ambient',          volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'elder_guardian',   sound: 'minecraft:entity.elder_guardian.ambient',   volume: 1.0, pitch: 1.0,  rarity: 'rare'     },
    { id: 'ender_dragon',     sound: 'minecraft:entity.ender_dragon.ambient',     volume: 0.8, pitch: 1.0,  rarity: 'epic'     },
    { id: 'enderman',         sound: 'minecraft:entity.enderman.ambient',         volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'endermite',        sound: 'minecraft:entity.endermite.ambient',        volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'evoker',           sound: 'minecraft:entity.evoker.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'rare'     },
    { id: 'ghast',            sound: 'minecraft:entity.ghast.ambient',            volume: 0.8, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'guardian',         sound: 'minecraft:entity.guardian.ambient',         volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'hoglin',           sound: 'minecraft:entity.hoglin.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'husk',             sound: 'minecraft:entity.husk.ambient',             volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'magma_cube',       sound: 'minecraft:entity.magma_cube.squish',        volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'phantom',          sound: 'minecraft:entity.phantom.ambient',          volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'piglin',           sound: 'minecraft:entity.piglin.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'piglin_brute',     sound: 'minecraft:entity.piglin_brute.ambient',     volume: 1.0, pitch: 1.0,  rarity: 'rare'     },
    { id: 'pillager',         sound: 'minecraft:entity.pillager.ambient',         volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'ravager',          sound: 'minecraft:entity.ravager.ambient',          volume: 1.0, pitch: 1.0,  rarity: 'rare'     },
    { id: 'shulker',          sound: 'minecraft:entity.shulker.ambient',          volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'silverfish',       sound: 'minecraft:entity.silverfish.ambient',       volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'skeleton',         sound: 'minecraft:entity.skeleton.ambient',         volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'slime',            sound: 'minecraft:entity.slime.squish',             volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'spider',           sound: 'minecraft:entity.spider.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'stray',            sound: 'minecraft:entity.stray.ambient',            volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'vex',              sound: 'minecraft:entity.vex.ambient',              volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'vindicator',       sound: 'minecraft:entity.vindicator.ambient',       volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'warden',           sound: 'minecraft:entity.warden.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'epic'     },
    { id: 'witch',            sound: 'minecraft:entity.witch.ambient',            volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'wither',           sound: 'minecraft:entity.wither.ambient',           volume: 0.8, pitch: 1.0,  rarity: 'epic'     },
    { id: 'wither_skeleton',  sound: 'minecraft:entity.wither_skeleton.ambient',  volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'zoglin',           sound: 'minecraft:entity.zoglin.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'zombie',           sound: 'minecraft:entity.zombie.ambient',           volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'zombie_villager',  sound: 'minecraft:entity.zombie_villager.ambient',  volume: 1.0, pitch: 1.0,  rarity: 'uncommon' },
    { id: 'zombified_piglin', sound: 'minecraft:entity.zombified_piglin.ambient', volume: 1.0, pitch: 1.0,  rarity: 'uncommon' }
]

/**
 * 防止同一件饰品在同类型双槽位中重复佩戴（不同生物的饰品可同时佩戴）
 * @param {string} fullItemId
 */
function canEquipUniqueCurio(fullItemId) {
    return (slotContext, stack) => {
        const entity = slotContext.entity()
        if (!entity || !entity.isPlayer()) return true
        try {
            return !entity.isCuriosEquipped(fullItemId)
        } catch (e) {
            return true
        }
    }
}

StartupEvents.registry('item', event => {
    // ============ 0. 核心腰带饰品: 回声（留声机，栏位: belt） ============
    // - 佩戴时额外 +3 回声(echo)饰品栏位（通过 Curios 原生 SlotModifier 实现，自动显示在提示中）
    // - 击杀对应生物 1% 掉落回声见 server_scripts/loot/echo_drops.js
    // - 与对应生物回声饰品共鸣触发额外效果见 server_scripts/event/echo_synergy.js
    const echoBeltEquipCheck = canEquipUniqueCurio('kubejs:echo')
    event.create('echo')
        .maxStackSize(1)
        .rarity('rare')
        .tag('curios:belt')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .modifyAttribute(ctx => {
                    $CuriosApi.addSlotModifier(
                        ctx.modifiers,
                        'echo',
                        ctx.identifier,
                        3,
                        $AttributeModifierOperation.ADD_VALUE
                    )
                })
                .canEquip(echoBeltEquipCheck)
                .canEquipFromUse(echoBeltEquipCheck)
                .canUnequip((slotContext, stack) => true)
        )

    VANILLA_HOSTILE_MOBS.forEach(mob => {
        const echoName = `echo_${mob.id}`
        const echoFullId = `kubejs:${echoName}`
        const echoSound = $SoundEvent.createVariableRangeEvent($ResourceLocation.parse(mob.sound))
        const echoEquipCheck = canEquipUniqueCurio(echoFullId)

        // ============ 1. 回声饰品（栏位: echo） ============
        event.create(echoName)
            .maxStackSize(1)
            .rarity(mob.rarity)
            .texture('kubejs:item/echo_scroll')
            .tag('curios:echo')
            .tag('kubejs:echo_curios')
            .attachCuriosCapability(
                CuriosJSCapabilityBuilder.create()
                    .curioTick((slotContext, stack) => {
                        const entity = slotContext.entity()
                        if (!entity || !entity.isPlayer() || entity.level.isClientSide()) return
                        if (entity.tickCount % ECHO_SOUND_INTERVAL_TICKS !== 0) return
                        if (entity.random.nextFloat() < ECHO_SOUND_CHANCE) {
                            const pitchJitter = (entity.random.nextFloat() - entity.random.nextFloat()) * 0.1
                            const pitch = Math.max(0.4, mob.pitch + pitchJitter)
                            entity.level.playSound(
                                null,
                                entity.x,
                                entity.y,
                                entity.z,
                                echoSound,
                                'players',
                                mob.volume,
                                pitch
                            )
                        }
                    })
                    .canEquip(echoEquipCheck)
                    .canEquipFromUse(echoEquipCheck)
                    .canUnequip((slotContext, stack) => true)
            )

        // ============ 2. 追忆饰品（栏位: reminiscence，效果暂空） ============
        const remName = `reminiscence_${mob.id}`
        const remFullId = `kubejs:${remName}`
        const remEquipCheck = canEquipUniqueCurio(remFullId)

        event.create(remName)
            .maxStackSize(1)
            .rarity(mob.rarity)
            .texture('kubejs:item/reminiscence')
            .tag('curios:reminiscence')
            .tag('kubejs:reminiscence_curios')
            .attachCuriosCapability(
                CuriosJSCapabilityBuilder.create()
                    .canEquip(remEquipCheck)
                    .canEquipFromUse(remEquipCheck)
                    .canUnequip((slotContext, stack) => true)
            )
    })
})
