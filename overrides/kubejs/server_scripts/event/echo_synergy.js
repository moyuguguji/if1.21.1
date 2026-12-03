// ============================================================
// 回声腰带共鸣系统（预留可扩展额外效果框架）
// 当玩家同时佩戴腰带饰品「回声」(kubejs:echo) 与对应生物的「回声-<生物>」(kubejs:echo_<mob>) 时，
// 自动激活 ECHO_SYNERGY_EFFECTS[mobId] 中定义的额外效果。
//
// 扩展方式：在下方 ECHO_SYNERGY_EFFECTS 表中按生物 ID 添加条目即可，支持四类声明式钩子：
//   1. attributes:     [{ id, attribute, amount, operation }]  — 动态属性加成（摘下任一饰品自动失效）
//   2. onBeforeHurt:   (event, player) => void                 — 玩家受击前回调（如减伤/免疫）
//   3. onBeforeAttack: (event, player, target) => void         — 玩家攻击前回调（如增伤/附加效果）
//   4. onTick:         (player) => void                        — 周期回调（每 20 tick 触发一次）
//
// Java 类引用见 util/import.js ($AttributeModifier / $ResLoc / $DamageTypeTags)
// 共享常量见 util/constdef.js (ECHO_BELT_ID)
// 生效: /kubejs reload server_scripts
// ============================================================

/** 判断伤害源是否为爆炸伤害（兼容原版与模组 #minecraft:is_explosion 标签） */
function isExplosionDamage(source) {
    if (!source) return false
    try {
        if (source.is($DamageTypeTags.IS_EXPLOSION)) return true
    } catch (e) { }
    try {
        let msgId = String(source.type().msgId || '')
        if (msgId.indexOf('explosion') !== -1) return true
    } catch (e) { }
    return false
}

/**
 * 各生物「回声」与腰带「回声」的共鸣额外效果配置表
 * Key 为原版生物 ID（对应饰品 kubejs:echo_<key>）
 */
let ECHO_SYNERGY_EFFECTS = {
    // 示例（已启用）：佩戴腰带「回声」+「回声-苦力怕」时
    //   - 声音系数 -10% (stealth_and_alert:sound)
    //   - 受到的爆炸伤害 -20%
    creeper: {
        attributes: [
            {
                id: 'kubejs:echo_synergy_creeper_sound',
                attribute: 'stealth_and_alert:sound',
                amount: -0.1,
                operation: 'add_multiplied_base'
            }
        ],
        onBeforeHurt: (event, player) => {
            if (isExplosionDamage(event.source)) {
                event.setDamage(event.damage * 0.8)
            }
        }
    }

    // ---- 后续可直接按下方模板为其他生物追加共鸣效果 ----
    // blaze: {
    //     attributes: [
    //         { id: 'kubejs:echo_synergy_blaze_armor', attribute: 'minecraft:generic.armor', amount: 2, operation: 'add_value' }
    //     ],
    //     onBeforeHurt: (event, player) => { ... },
    //     onBeforeAttack: (event, player, target) => { ... },
    //     onTick: (player) => { ... }
    // },
}

let ECHO_SYNERGY_KEYS = Object.keys(ECHO_SYNERGY_EFFECTS)
let HAS_ECHO_SYNERGY_TICK = ECHO_SYNERGY_KEYS.some(k => typeof ECHO_SYNERGY_EFFECTS[k].onTick === 'function')

/** 安全检查玩家是否佩戴指定 Curios 饰品 */
function hasCurioEquipped(player, itemId) {
    if (!player || !player.isPlayer()) return false
    try {
        return player.isCuriosEquipped(itemId)
    } catch (e) {
        return false
    }
}

/** 检查玩家是否同时佩戴腰带「回声」与指定生物的「回声-<mob>」 */
function isEchoSynergyActive(player, mobId) {
    return hasCurioEquipped(player, ECHO_BELT_ID) && hasCurioEquipped(player, `kubejs:echo_${mobId}`)
}

/**
 * 同步玩家身上所有已配置共鸣效果的动态属性修饰器
 * 使用单参 addOrUpdateTransientModifier（避免 Rhino removeModifier 重载歧义且不污染存档 NBT）
 */
function syncEchoSynergyAttributes(player) {
    if (!player || !player.isPlayer() || player.level.isClientSide()) return
    let hasBelt = hasCurioEquipped(player, ECHO_BELT_ID)

    for (let i = 0; i < ECHO_SYNERGY_KEYS.length; i++) {
        let mobId = ECHO_SYNERGY_KEYS[i]
        let cfg = ECHO_SYNERGY_EFFECTS[mobId]
        if (!cfg || !cfg.attributes || cfg.attributes.length === 0) continue

        let active = hasBelt && hasCurioEquipped(player, `kubejs:echo_${mobId}`)
        for (let j = 0; j < cfg.attributes.length; j++) {
            let entry = cfg.attributes[j]
            let attr = player.getAttribute(entry.attribute)
            if (!attr) continue
            let value = active ? entry.amount : 0
            attr.addOrUpdateTransientModifier(new $AttributeModifier(
                $ResLoc.parse(entry.id),
                value,
                entry.operation
            ))
        }
    }
}

// 1. 饰品栏变更时立即同步属性（并在 1 tick 后二次校验以防事件触发早于槽位写入）
CuriosJSEvents.change(event => {
    let entity = event.entity
    if (!entity || !entity.isPlayer() || entity.level.isClientSide()) return
    let slot = String(event.slotType || '')
    if (slot !== 'belt' && slot !== 'echo') return
    syncEchoSynergyAttributes(entity)
    if (entity.server) {
        entity.server.scheduleInTicks(1, () => {
            if (entity.isAlive()) syncEchoSynergyAttributes(entity)
        })
    }
})

// 2. 登录 / 重生时同步一次属性
PlayerEvents.loggedIn(event => {
    let player = event.player
    if (!player || player.level.isClientSide()) return
    if (player.server) {
        player.server.scheduleInTicks(1, () => syncEchoSynergyAttributes(player))
    } else {
        syncEchoSynergyAttributes(player)
    }
})

PlayerEvents.respawned(event => {
    let player = event.player
    if (!player || player.level.isClientSide()) return
    if (player.server) {
        player.server.scheduleInTicks(1, () => syncEchoSynergyAttributes(player))
    } else {
        syncEchoSynergyAttributes(player)
    }
})

// 3. 玩家受击前钩子（onBeforeHurt）
EntityEvents.beforeHurt(event => {
    const { entity, source } = event
    if (!entity || !entity.isPlayer() || entity.level.isClientSide() || !source) return
    if (!hasCurioEquipped(entity, ECHO_BELT_ID)) return

    for (let i = 0; i < ECHO_SYNERGY_KEYS.length; i++) {
        let mobId = ECHO_SYNERGY_KEYS[i]
        let cfg = ECHO_SYNERGY_EFFECTS[mobId]
        if (!cfg || typeof cfg.onBeforeHurt !== 'function') continue
        if (hasCurioEquipped(entity, `kubejs:echo_${mobId}`)) {
            cfg.onBeforeHurt(event, entity)
        }
    }
})

// 4. 玩家攻击前钩子（onBeforeAttack）
EntityEvents.beforeHurt(event => {
    const { entity, source } = event
    if (!entity || !source || entity.level.isClientSide()) return
    let player = source.player
    if (!player || !hasCurioEquipped(player, ECHO_BELT_ID)) return

    for (let i = 0; i < ECHO_SYNERGY_KEYS.length; i++) {
        let mobId = ECHO_SYNERGY_KEYS[i]
        let cfg = ECHO_SYNERGY_EFFECTS[mobId]
        if (!cfg || typeof cfg.onBeforeAttack !== 'function') continue
        if (hasCurioEquipped(player, `kubejs:echo_${mobId}`)) {
            cfg.onBeforeAttack(event, player, entity)
        }
    }
})

// 5. 周期钩子（onTick，仅在存在 onTick 配置时每秒执行一次）
if (HAS_ECHO_SYNERGY_TICK) {
    PlayerEvents.tick(event => {
        let player = event.player
        if (!player || player.level.isClientSide()) return
        if (player.tickCount % 20 !== 0) return
        if (!hasCurioEquipped(player, ECHO_BELT_ID)) return

        for (let i = 0; i < ECHO_SYNERGY_KEYS.length; i++) {
            let mobId = ECHO_SYNERGY_KEYS[i]
            let cfg = ECHO_SYNERGY_EFFECTS[mobId]
            if (!cfg || typeof cfg.onTick !== 'function') continue
            if (hasCurioEquipped(player, `kubejs:echo_${mobId}`)) {
                cfg.onTick(player)
            }
        }
    })
}
