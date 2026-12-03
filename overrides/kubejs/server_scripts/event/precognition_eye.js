/**
 * 不完善的预知眼 — 服务端事件(攻击时施加瞬间的预知)
 * Java 类引用见 util/import.js($LivingIncomingDamageEvent)
 */

NativeEvents.onEvent($LivingIncomingDamageEvent, event => {
    const source = event.source
    if (!source) return

    // 仅处理玩家造成的伤害
    const attacker = source.player
    if (!attacker || !attacker.isPlayer() || attacker === event.entity) return

    // 装备了预知眼且未过热
    if (!attacker.potionEffects.isActive('kubejs:precognition_eye')) return
    if (attacker.persistentData.getBoolean(PD_KEY_IS_OVERHEAT)) return

    let currentStacks = 0
    let active = attacker.potionEffects.getActive('kubejs:momentary_precognition')
    if (active) currentStacks = active.amplifier + 1

    if (currentStacks >= 2) {
        attacker.potionEffects.add('kubejs:momentary_precognition', 100, 1, true, false)
    } else {
        attacker.potionEffects.add('kubejs:momentary_precognition', 100, currentStacks, true, false)
    }
})
