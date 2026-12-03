// 所有物品右键事件统一入口(ItemEvents.rightClicked)
// 按物品 ID 在 itemRightHandlers 中注册处理函数

ItemEvents.rightClicked(event => {
    const { player, item } = event
    if (!player || !item) return
    let handler = itemRightHandlers[item.id]
    if (!handler) return
    handler(event)
    if (event.getHand() == "MAIN_HAND") {
        player.swing()
    }
})

// ======================== 工具函数 ========================

/** 给物品设置使用冷却(原版物品冷却动画) */
function itemCooldown(rawEntity, itemId, ticks) {
    rawEntity.getCooldowns().addCooldown(itemId, ticks)
}

// 清理扫帚白名单: 清理掉落物时保留的贵重物品(可自行增删)
let CLEAN_WHITELIST = []

/** 清理服务器上所有掉落物实体(白名单除外) */
function clearLag(server) {
    let count = 0
    server.getEntities().forEach(e => {
        if (e.type != 'minecraft:item') return
        if (!CLEAN_WHITELIST.includes(e.item.id)) {
            count += e.item.count
            e.kill()
        }
    })
    server.tell(Text.translate('msg.lw.sao_di.clear', count))
}

/** 神器图纸右键解锁对应进度(消耗 1 张图纸, 已解锁不触发) */
function unlockBlueprint(event, advancement, name) {
    const { player, server, item } = event
    let flag = 'kubejs:unlocked_' + item.id.replace('kubejs:', '')
    if (player.persistentData.getBoolean(flag)) return
    player.persistentData.putBoolean(flag, true)
    server.runCommandSilent(`advancement grant ${player.username} only ${advancement}`)
    item.shrink(1)
    player.tell(Text.translate('msg.blueprint.unlock', name).color('gold'))
}

// ======================== 物品右键处理表 ========================

/** @type {Record<string, (event: import("dev.latvian.mods.kubejs.item.ItemClickedKubeEvent").$ItemClickedKubeEvent) => void>} */
let itemRightHandlers = {
    // 新月怀表
    "kubejs:moon_clock": event => {
        const { level, item } = event
        let phase = level.getMoonPhase()
        if (phase === 4) return
        let daysToAdd = (4 - phase + 8) % 8
        level.setDayTime(level.getDayTime() + daysToAdd * 24000)
        item.shrink(1)
    },
    // 月相怀表
    "spectrum:crescent_clock": event => {
        const { level, player } = event
        player.setStatusMessage(Text.translate('msg.action.phase', Text.translate(`msg.action.phase.${level.getMoonPhase()}`)))
    },
    // 永恒之星
    "kubejs:yong_hen_star": event => {
        const { player } = event
        let difficulty = player.persistentData.getByte(PD_KEY_DIFFICULTY)
        let sound

        if (difficulty === 5) {
            difficulty = 0
            sound = 'minecraft:entity.ender_dragon.ambient'
        } else {
            difficulty = 5
            sound = 'minecraft:entity.ender_dragon.growl'
            if (!player.persistentData.getBoolean(PD_KEY_present)) {
                player.persistentData.putBoolean(PD_KEY_present, true)
                let yonghen = [
                    'twilightforest:travellers_goggles[twilightforest:auto_repair_probability=0.001f]',
                    'twilightforest:travellers_vest[twilightforest:auto_repair_probability=0.001f]',
                    'twilightforest:travellers_wings[twilightforest:auto_repair_probability=0.001f]',
                    'twilightforest:travellers_boots[twilightforest:unrestrained={},twilightforest:auto_repair_probability=0.001f]',
                    'backpacked:backpack[backpacked:unlockable_slots={maxSlots:45,slots:[I;0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44]},backpacked:unlockable_augment_bays={maxSlots:3,slots:[I;0,1,2]},container=[{item:{components:{"minecraft:block_entity_data":{id:"refinedstorage:controller",stored:1000L}},count:1,id:"refinedstorage:creative_controller"},slot:0},{item:{count:1,id:"refinedstorage:crafting_grid"},slot:1},{item:{count:1,id:"refinedstorage:disk_drive"},slot:2},{item:{count:1,id:"refinedstorage:256b_fluid_storage_disk"},slot:3},{item:{count:1,id:"refinedstorage:4k_storage_disk"},slot:4},{item:{count:1,id:"exposure:camera"},slot:5},{item:{count:16,id:"exposure:color_film"},slot:6},{item:{count:1,id:"waystones:warp_stone"},slot:7},{item:{count:4,id:"waystones:waystone"},slot:8},{item:{count:16,id:"kaleidoscope_cookery:baozi"},slot:9},{item:{count:1,id:"hookshot:white_hookshot"},slot:10},{item:{count:1,id:"bew76:wrench"},slot:11},{item:{count:1,id:"naturescompass:naturescompass"},slot:12},{item:{count:1,id:"minecraft:spyglass"},slot:13},{item:{count:1,id:"minecraft:lantern"},slot:14},{item:{count:1,id:"collectorsalbum:album"},slot:15}]]',
                    'fargo_soul:wood_soul'
                ]
                for (let index = 0; index < yonghen.length; index++) {
                    player.give(yonghen[index])
                }
            }
        }
        player.persistentData.putByte(PD_KEY_DIFFICULTY, difficulty)
        player.playNotifySound(sound, 'players', 1.0, 1.0)
        player.setStatusMessage(Text.translate(
            'msg.action.difficulty.current',
            Text.translate(`msg.action.difficulty.name.${LIST_DIFFICULTIES[difficulty].name}`)
        ).color(LIST_DIFFICULTIES[difficulty].color).bold(true))
    },
    // 难度切换器
    "kubejs:difficulty_changer": event => {
        const { player } = event
        let difficulty = player.persistentData.getByte(PD_KEY_DIFFICULTY)

        difficulty = (difficulty >= 4) ? 0 : ++difficulty
        player.persistentData.putByte(PD_KEY_DIFFICULTY, difficulty)
        player.playNotifySound('minecraft:entity.arrow.hit_player', 'players', 1.0, 1.0)
        player.setStatusMessage(Text.translate(
            'msg.action.difficulty.current',
            Text.translate(`msg.action.difficulty.name.${LIST_DIFFICULTIES[difficulty].name}`)
        ).color(LIST_DIFFICULTIES[difficulty].color).bold(true))
    },
    // 神器图纸: 七星剑
    "kubejs:blueprint_qixing_sword": event => {
        unlockBlueprint(event, 'kubejs:blueprint/qixing_sword', '七星剑')
    },
    // 神器图纸: 上善若水
    "kubejs:blueprint_ruoshui_sword": event => {
        unlockBlueprint(event, 'kubejs:blueprint/ruoshui_sword', '上善若水')
    },
    // 神器图纸: 野草
    "kubejs:blueprint_yecao_sword": event => {
        unlockBlueprint(event, 'kubejs:blueprint/yecao_sword', '野草')
    },
    // 上善若水: 潜行=泉之治愈(半血, 15s冷却) / 非潜行=汽之呼吸(水下呼吸15s, 20s冷却)
    "kubejs:ruoshui_sword": event => {
        const { player, item } = event
        if (player.isCrouching()) {
            let healed = Math.round(player.getMaxHealth() / 2)
            player.heal(player.getMaxHealth() / 2)
            itemCooldown(event.getEntity(), item.id, 300)
            player.setStatusMessage(Text.translate('msg.lw.ruoshui.heal', healed).color('light_purple'))
        } else {
            player.potionEffects.add('minecraft:water_breathing', 300, 0, false, false)
            itemCooldown(event.getEntity(), item.id, 400)
            player.setStatusMessage(Text.translate('msg.lw.ruoshui.breath').color('aqua'))
        }
    },
    // 野草: 春风(5秒生命回复5 + 2秒抗性5, 10秒冷却)
    "kubejs:yecao_sword": event => {
        const { player, item } = event
        player.potionEffects.add('minecraft:regeneration', 100, 4, false, false)
        player.potionEffects.add('minecraft:resistance', 40, 4, false, false)
        itemCooldown(event.getEntity(), item.id, 200)
        player.setStatusMessage(Text.translate('msg.lw.yecao.spring').color('green'))
    },
    // 清理扫帚: 清理掉落物(需作弊权限)
    "kubejs:sao_di": event => {
        const { player, server, item } = event
        if (player.hasPermissions(2)) {
            clearLag(server)
            itemCooldown(event.getEntity(), item.id, 100)
        } else {
            player.tell(Text.translate('msg.lw.sao_di.no_permission'))
        }
    }
}
