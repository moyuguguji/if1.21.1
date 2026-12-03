// ============================================================
// 回声战利品掉落（LootJS 3.7）
// 佩戴腰带饰品「回声」(kubejs:echo) 时，击杀对应的原版敌对生物有 1% 概率掉落对应「回声-<生物>」
// 共享常量见 util/constdef.js (ECHO_BELT_ID / ECHO_DROP_CHANCE / ECHO_HOSTILE_MOB_IDS)
// 生效: /kubejs reload server_scripts
// ============================================================

/** 判断玩家是否佩戴腰带饰品「回声」 */
function isWearingEchoBelt(player) {
    if (!player) return false
    try {
        return player.isCuriosEquipped(ECHO_BELT_ID)
    } catch (e) {
        return false
    }
}

LootJS.modifiers(event => {
    ECHO_HOSTILE_MOB_IDS.forEach(mobId => {
        event.addEntityModifier(`minecraft:${mobId}`)
            .randomChance(ECHO_DROP_CHANCE)
            .matchPlayerCustom(player => isWearingEchoBelt(player))
            .addLoot(`kubejs:echo_${mobId}`)
    })
})
