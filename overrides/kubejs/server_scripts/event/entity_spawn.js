// Boss 苏醒提示(实体生成时发全服播报并附加发光)
// 排除在区块加载时自动生成的常驻型 Boss(混沌刷怪笼、Mowzie's Mobs 全部 Boss), 避免探索刷屏

let BOSS_SPAWN_EXCLUDE_IDS = ['dungeonnowloading:chaos_spawner','cataclysm:the_watcher','minecraft:elder_guardian']
let BOSS_SPAWN_EXCLUDE_MODS = ['mowziesmobs:']

function isExcludedBossSpawn(typeId) {
    if (!typeId) return false
    if (BOSS_SPAWN_EXCLUDE_IDS.includes(typeId)) return true
    for (let i = 0; i < BOSS_SPAWN_EXCLUDE_MODS.length; i++) {
        if (typeId.startsWith(BOSS_SPAWN_EXCLUDE_MODS[i])) return true
    }
    return false
}

EntityEvents.spawned(event => {
    const { entity, server } = event
    if (!entity || !server) return
    if (isExcludedBossSpawn(entity.type)) return
    if (LIST_BOSSES.includes(entity.type) || isBossByTag(entity)) {
        if (entity.tags.contains('spawned')) return
        entity.potionEffects.add('minecraft:glowing', -1, 0)
        entity.tags.add('spawned')
        server.tell(Text.translate('msg.chat.boss.spawn', entity.displayName).color('dark_purple'))
    }
})
