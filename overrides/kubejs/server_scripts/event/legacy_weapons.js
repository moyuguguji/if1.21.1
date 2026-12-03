// 移植自 Infinity Reborn v3.4(1.18.2 Fabric + KubeJS 5.5)→ 本包 1.21.1 + KubeJS 7.2
// 第一代 Infinity 整合包武器特效(优化版): 七星剑 / 上善若水 / 野草
// 注册见 startup_scripts/register/legacy_weapons.js
// 右键技能已统一移至 server_scripts/event/item_right.js
// 生效: /kubejs reload server_scripts

// ======================== 手持被动(每 1 秒刷新) ========================

PlayerEvents.tick(event => {
    let player = event.player
    // ⚠ KubeJS 7 EntityJS 无 age 属性(1.18 有), 限频用 server.tickCount(本包标准, 见 evolution_sword.js)
    if (!player || player.server.tickCount % 20 != 0) return
    let id = player.getItemInHand('main_hand').id
    // 七星剑: 速度加成 + 坚韧(抗性)
    if (id == 'kubejs:qixing_sword') {
        player.potionEffects.add('minecraft:speed', 30, 2, false, false)
        player.potionEffects.add('minecraft:resistance', 30, 1, false, false)
        return
    }
    // 野草: 抗火 + 草方块上速度4 + 潜行饱食
    if (id == 'kubejs:yecao_sword') {
        player.potionEffects.add('minecraft:fire_resistance', 30, 0, false, false)
        if (player.block.down.id == 'minecraft:grass_block') {
            player.potionEffects.add('minecraft:speed', 30, 3, false, false)
        }
        if (player.isCrouching()) {
            player.potionEffects.add('minecraft:saturation', 30, 3, false, false)
        }
        return
    }
    // 上善若水(tick 部分): 潜行抗性 + 灭火
    //   战斗效果(冻结攻击者/战斗速度)在 EntityEvents.beforeHurt 事件驱动实现(见下)
    if (id == 'kubejs:ruoshui_sword') {
        if (player.isCrouching()) {
            player.potionEffects.add('minecraft:resistance', 30, 1, false, false)
        }
        player.clearFire()
    }
})

// ======================== 上善若水战斗效果(事件驱动) ========================

EntityEvents.beforeHurt(event => {
    const { entity, source } = event
    if (!source || !entity) return
    // 河之湍急: 手持若水剑攻击命中 → 战斗速度
    let attackerPlayer = source.player
    if (attackerPlayer && attackerPlayer.isPlayer() && attackerPlayer.getItemInHand('main_hand').id == 'kubejs:ruoshui_sword') {
        attackerPlayer.potionEffects.add('minecraft:speed', 30, 1, false, false)
    }
    // 冰之霜寒: 玩家手持若水剑被攻击 → 冻结攻击者(3秒 缓慢10)
    if (entity.isPlayer()) {
        // ⚠ KubeJS 7 中 entity.player 是 isPlayer() 的布尔 getter, 不是玩家对象; 直接用 entity
        let holder = entity
        if (holder && holder.getItemInHand('main_hand').id == 'kubejs:ruoshui_sword') {
            let attacker = source.getActual()
            if (attacker != null && attacker.isLiving() && attacker.isAlive()) {
                attacker.potionEffects.add('minecraft:slowness', 60, 9, false, false)
            }
        }
    }
})

// ======================== 七星剑: 天玑●禄存(复用 Spectrum 宝藏猎手) ========================
// 不给剑写入附魔, 仅在 Spectrum 精准查询 spectrum:treasure_hunter 等级时(击杀生物/玩家结算):
//   以 50% 概率动态提供虚拟等级 100(覆盖全部 133 种生物头颅最低 0.02/级 与玩家头颅 0.2/级 → 统一 50% 斩首率)
//   并原生享受 Spectrum 全部头颅表、玩家完整皮肤头颅与头颅收集进度。
// ⚠ 必须判 target != null(仅响应单附魔精准查询, 不影响 getAllEnchantments / tooltip 显示)
// ⚠ 用 target.getRegisteredName() 替代 event.isTargetting()(后者有重载, Rhino 下可能歧义)
// Java 类引用见 util/import.js($GetEnchantmentLevelEvent)

let QIXING_BEHEAD_CHANCE = 0.5
let QIXING_VIRTUAL_TH_LEVEL = 100

NativeEvents.onEvent($GetEnchantmentLevelEvent, event => {
    const target = event.targetEnchant
    if (!target) return
    const stack = event.stack
    if (!stack || stack.isEmpty() || stack.id !== 'kubejs:qixing_sword') return
    if (target.getRegisteredName() !== 'spectrum:treasure_hunter') return

    if (Math.random() < QIXING_BEHEAD_CHANCE) {
        event.enchantments.upgrade(target, QIXING_VIRTUAL_TH_LEVEL)
    }
})

// ======================== 七星剑击杀 ========================

EntityEvents.death(event => {
    const { source } = event
    let player = source.player
    if (!player || !player.isPlayer()) return
    if (player.getItemInHand('main_hand').id != 'kubejs:qixing_sword') return

    // 天枢●贪狼: 击杀获得伤害吸收4
    player.potionEffects.add('minecraft:absorption', 200, 3, false, false)
})
