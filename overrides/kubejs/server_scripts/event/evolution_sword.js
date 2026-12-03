// 进化之剑 - 服务端逻辑
// 手持时按已击杀 BOSS 数给玩家攻击伤害属性加动态 modifier(面板可见): 每击杀一个 BOSS +5。
// 击杀记录完全来自玩家 persistentData 的 epiphany:boss_killed_* 键(由 epiphany.js 统一写入)。
// 优化:
//   - 属性加成仅在「当前应得 bonus 发生变化」时才调用 addOrReplacePermanentModifier;
//   - 客户端 tooltip 数据只在登录、首杀新 Boss(epiphany.js 调用 syncEvolutionSword)或击杀数变化时发包,
//     不再每秒遍历整个背包与重复发全量列表包。
// ⚠️ Rhino 坑: AttributeInstance.removeModifier 有重载歧义不可用;
//    改 addOrReplacePermanentModifier(单参无歧义), 非手持时值为 0 即无加成
// Java 类引用见 util/import.js($AttributeModifier / $ResLoc)

let SWORD_ID = 'kubejs:evolution_sword'
let BOSS_PD_PREFIX = 'epiphany:boss_killed_'
let BONUS_PER_BOSS = 5
let BONUS_MODIFIER_ID = 'kubejs:evolution_sword_bonus'
let SWORD_CHANNEL = 'evo_sword_info'

// 每玩家状态缓存(uuid -> { bonus: number, killCount: number }), 脚本 reload 自动清空
let EVO_PLAYER_CACHE = Object.create(null)

// Boss 中文名映射(仅已安装模组; 灾变取自 MC百科) - 服务端直接按 id 查好名字发包
let BOSS_NAME_MAP = {
    "cataclysm:ancient_remnant": "远古遗魂",
    "cataclysm:ender_golem": "末影傀儡",
    "cataclysm:ender_guardian": "末影守卫",
    "cataclysm:ignis": "焰魔",
    "cataclysm:maledictus": "咒翼灵骸",
    "cataclysm:netherite_monstrosity": "下界合金巨兽",
    "cataclysm:scylla": "斯库拉",
    "cataclysm:the_harbinger": "先驱者",
    "cataclysm:the_leviathan": "利维坦",
    "cataclysm:the_watcher": "观测者",
    "dungeonnowloading:chaos_spawner": "混沌刷怪笼",
    "dungeonnowloading:fairkeeper_boros": "公正衔环 波罗斯",
    "dungeonnowloading:fairkeeper_ouros": "公正衔环 乌洛斯",
    "graveyard:lich": "Corrupted Champion",
    "kaleidoscope_twilight:umbral_sunflower": "向日葵",
    "minecraft:ender_dragon": "末影龙",
    "minecraft:wither": "凋灵",
    "mowziesmobs:ferrous_wroughtnaut": "钢铁守护者",
    "mowziesmobs:frostmaw": "霜冻巨兽",
    "mowziesmobs:sculptor": "雕刻家·通臂大师",
    "mowziesmobs:umvuthi": "太阳鸟·乌姆武提",
    "spectrum:monstrosity": "§kMonstrosity",
    "twilightforest:alpha_yeti": "雪怪首领",
    "twilightforest:hydra": "九头蛇",
    "twilightforest:knight_phantom": "幻影骑士",
    "twilightforest:lich": "巫妖",
    "twilightforest:minoshroom": "米诺菇",
    "twilightforest:naga": "娜迦",
    "twilightforest:snow_queen": "冰雪女王",
    "twilightforest:ur_ghast": "暮初恶魂",
}

/** 统计玩家 persistentData 中已击杀的 boss 数量(epiphany:boss_killed_* 键) */
function countBossKills(player) {
    let keys = player.persistentData.getAllKeys().toArray()
    let count = 0
    for (let i = 0; i < keys.length; i++) {
        if (String(keys[i]).startsWith(BOSS_PD_PREFIX)) count++
    }
    return count
}

/** 收集玩家 persistentData 中全部已击杀 boss 的中文名(id 查映射, 无映射用原始 id) */
function getBossKillNames(player) {
    let keys = player.persistentData.getAllKeys().toArray()
    let names = []
    for (let i = 0; i < keys.length; i++) {
        let k = String(keys[i])
        if (k.startsWith(BOSS_PD_PREFIX)) {
            let id = k.substring(BOSS_PD_PREFIX.length)
            names.push(BOSS_NAME_MAP[id] ? BOSS_NAME_MAP[id] : id)
        }
    }
    return names
}

/** 立即推送已击杀 Boss 列表给客户端(登录 / 首杀 Boss / 击杀数变化时调用) */
function syncEvolutionSword(player) {
    if (!player || player.level.isClientSide()) return
    let names = getBossKillNames(player)
    player.sendData(SWORD_CHANNEL, { boss_names: names })
    let uid = String(player.uuid)
    if (!EVO_PLAYER_CACHE[uid]) EVO_PLAYER_CACHE[uid] = { bonus: -1, killCount: -1 }
    EVO_PLAYER_CACHE[uid].killCount = names.length
}

/** 按需刷新手持攻击伤害加成 modifier(仅当加成数值变化时写入属性) */
function applyDamageBonus(player, count, cache) {
    let hand = player.getMainHandItem()
    let bonus = (hand && !hand.isEmpty() && hand.id === SWORD_ID && count > 0) ? BONUS_PER_BOSS * count : 0
    if (cache.bonus === bonus) return

    let attr = player.getAttribute('minecraft:generic.attack_damage')
    if (!attr) return
    attr.addOrReplacePermanentModifier(new $AttributeModifier(
        $ResLoc.parse(BONUS_MODIFIER_ID),
        bonus,
        'add_value'
    ))
    cache.bonus = bonus
}

// 登录时同步一次 Boss 记录并重置缓存
PlayerEvents.loggedIn(event => {
    const { player } = event
    if (!player || player.level.isClientSide()) return
    let uid = String(player.uuid)
    EVO_PLAYER_CACHE[uid] = { bonus: -1, killCount: -1 }
    syncEvolutionSword(player)
})

// 退出清理缓存
PlayerEvents.loggedOut(event => {
    const { player } = event
    if (!player) return
    delete EVO_PLAYER_CACHE[String(player.uuid)]
})

// 每 20 tick(1 秒)仅检查手持状态与击杀数变化, 无变化不写属性不发包
PlayerEvents.tick(event => {
    const { player } = event
    if (!player || player.level.isClientSide()) return
    if (player.server.tickCount % 20 !== 0) return

    let uid = String(player.uuid)
    let cache = EVO_PLAYER_CACHE[uid]
    if (!cache) {
        cache = { bonus: -1, killCount: -1 }
        EVO_PLAYER_CACHE[uid] = cache
    }

    let count = countBossKills(player)
    applyDamageBonus(player, count, cache)
    if (cache.killCount !== count) {
        syncEvolutionSword(player)
    }
})
