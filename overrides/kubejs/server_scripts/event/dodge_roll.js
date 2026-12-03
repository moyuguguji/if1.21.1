/**
 * 极限闪避 — 服务端
 * Java 类引用见 util/import.js($LivingIncomingDamageEvent / $ProjectileImpactEvent)
 * 共享常量见 util/constdef.js(PD_KEY_PRECOG_CHARGES / PD_KEY_IS_OVERHEAT 等)
 */

let DODGE_BYPASS_LIST = [
    'minecraft:out_of_world', 'minecraft:generic_kill', 'minecraft:starve',
    'minecraft:in_wall', 'minecraft:cramming', 'minecraft:outside_border',
    'minecraft:on_fire', 'minecraft:in_fire', 'minecraft:lava',
    'minecraft:hot_floor', 'minecraft:campfire', 'minecraft:drown',
    'minecraft:dry_out', 'minecraft:wither', 'minecraft:magic',
    'minecraft:indirect_magic',
]

// ==================== 闪避条件检查 ====================

function canDodge(player) {
    if (player.persistentData.getBoolean(PD_KEY_IS_OVERHEAT)) return false
    return Math.min(player.persistentData.getInt(PD_KEY_PRECOG_CHARGES), PRECOG_MAX_CHARGES) >= PRECOG_DODGE_COST
}

function consumeDodgeCharges(player) {
    let charges = Math.min(player.persistentData.getInt(PD_KEY_PRECOG_CHARGES), PRECOG_MAX_CHARGES)
    charges -= PRECOG_DODGE_COST
    player.persistentData.putInt(PD_KEY_PRECOG_CHARGES, charges)

    // 先清除再重施加(原版 addEffect 只在 amplifier 更高时才更新)
    player.removeEffect('kubejs:precognition_eye')
    if (charges <= 0) {
        // 进入过热
        player.persistentData.putBoolean(PD_KEY_IS_OVERHEAT, true)
        player.persistentData.putLong(PD_KEY_OVERHEAT_END, player.server.tickCount + PRECOG_OVERHEAT_TICKS)
        player.potionEffects.add('kubejs:overheat', PRECOG_OVERHEAT_TICKS, PRECOG_OVERHEAT_CHARGES - 1, true, false)
    } else {
        player.potionEffects.add('kubejs:precognition_eye', -1, charges - 1, true, false)
    }
}

// ==================== 路径 1: 弹射物命中前拦截 ====================

NativeEvents.onEvent($ProjectileImpactEvent, event => {
    const projectile = event.projectile
    if (!projectile || projectile.level.isClientSide()) return

    const hitResult = event.rayTraceResult
    if (!hitResult || String(hitResult.type) !== 'ENTITY') return

    const target = hitResult.entity
    if (!target || !target.isPlayer()) return

    // 跳过玩家自身射出的弹射物(防止起手误触发)
    let owner = null
    try {
        owner = projectile.getOwner()
    } catch (e) { }
    if (owner === target) return

    let player = target
    if (!player.isAlive() || player.isPassenger() || player.isSleeping()) return
    if (!canDodge(player)) return

    consumeDodgeCharges(player)
    event.setCanceled(true)
    player.sendData('dodge_roll', {})
})

// ==================== 路径 2: 通用实体伤害 ====================

NativeEvents.onEvent($LivingIncomingDamageEvent, event => {
    const { entity, source } = event
    if (!entity || !entity.isPlayer() || !source) return
    /** @type {Internal.LivingEntity} */
    let player = entity
    if (!player.isAlive() || player.isPassenger() || player.isSleeping()) return
    if (isUndodgeableSource(source)) return
    // 仅闪避来自实体的伤害(仙人掌、陷阱、环境等跳过)
    if (!source.getImmediate() && !source.getActual()) return
    if (!canDodge(player)) return

    consumeDodgeCharges(player)
    event.setCanceled(true)
    player.sendData('dodge_roll', {})
})

// ==================== 辅助 ====================

function isUndodgeableSource(source) {
    let type = source.getType()
    for (let i = 0; i < DODGE_BYPASS_LIST.length; i++) {
        if (type === DODGE_BYPASS_LIST[i]) return true
    }
    return false
}
