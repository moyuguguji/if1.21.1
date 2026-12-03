// 哔哔机 - 任务完成检测(按事件类型合并分发, 减少高频事件重复派发)
// Java 类引用见 util/import.js($SoundEvent / $ResLoc)
// 常量见 util/constdef.js(PD_KEY_BEEPER_* / BEEPER_TASKS / CP_MAX)

let BEEPER_SOUND_COMPLETE = $SoundEvent.createVariableRangeEvent($ResLoc.parse('kubejs:beeper_complete'))

let BEEPER_GRASS_BLOCKS = ['minecraft:short_grass', 'minecraft:tall_grass', 'minecraft:fern', 'minecraft:large_fern', 'minecraft:dead_bush', 'minecraft:seagrass', 'minecraft:tall_seagrass']
let BEEPER_MUSHROOM_BLOCKS = ['minecraft:brown_mushroom', 'minecraft:red_mushroom', 'minecraft:brown_mushroom_block', 'minecraft:red_mushroom_block', 'minecraft:mushroom_stem']
let BEEPER_DIG_BLOCKS = ['minecraft:dirt', 'minecraft:grass_block', 'minecraft:stone', 'minecraft:cobblestone', 'minecraft:gravel', 'minecraft:sand', 'minecraft:sandstone', 'minecraft:andesite', 'minecraft:diorite', 'minecraft:granite', 'minecraft:deepslate', 'minecraft:tuff', 'minecraft:netherrack', 'minecraft:end_stone']
let BEEPER_PATH_BLOCKS = ['minecraft:grass_block', 'minecraft:dirt', 'minecraft:podzol', 'minecraft:mycelium', 'minecraft:rooted_dirt', 'minecraft:coarse_dirt']
let BEEPER_ZOMBIE_MOBS = ['minecraft:zombie', 'minecraft:zombie_villager', 'minecraft:husk', 'minecraft:drowned', 'minecraft:zombified_piglin']
let BEEPER_SKELETON_MOBS = ['minecraft:skeleton', 'minecraft:stray', 'minecraft:wither_skeleton', 'minecraft:bogged']
let BEEPER_FISH_ITEMS = ['minecraft:cod', 'minecraft:salmon', 'minecraft:pufferfish', 'minecraft:tropical_fish']

// ============================================================
// 辅助函数
// ============================================================

function bitSet(mask, i) { return ((mask >> i) & 1) === 1 }

function getActiveTask(player) {
    const idx = player.persistentData.getInt(PD_KEY_BEEPER_TASK)
    if (idx < 0 || idx >= BEEPER_TASKS.length) return -1
    const deadline = player.persistentData.getInt(PD_KEY_BEEPER_DEADLINE)
    if (player.server.tickCount > deadline) return -1
    return idx
}

/** 将任务标记为完成, 累计一半不同任务时重置掩码 */
function markCompleted(player, taskIdx) {
    if (taskIdx < 0 || taskIdx >= BEEPER_TASKS.length) return
    let mask = player.persistentData.getInt(PD_KEY_BEEPER_COMPLETED_MASK) | (1 << taskIdx)
    let count = 0
    for (let i = 0; i < BEEPER_TASKS.length; i++) if (bitSet(mask, i)) count++
    if (count >= BEEPER_TASKS.length / 2) mask = 0
    player.persistentData.putInt(PD_KEY_BEEPER_COMPLETED_MASK, mask)
}

function completeTask(player) {
    let cp = player.persistentData.getInt(PD_KEY_COMMAND_PROTECTION)
    if (cp < CP_MAX) {
        cp += 1
        player.persistentData.putInt(PD_KEY_COMMAND_PROTECTION, cp)
        player.potionEffects.add('kubejs:command_protection', -1, cp - 1, true, false)
    }
    markCompleted(player, player.persistentData.getInt(PD_KEY_BEEPER_TASK))
    player.persistentData.putInt(PD_KEY_BEEPER_TASK, -1)
    player.persistentData.putInt(PD_KEY_BEEPER_PROGRESS, 0)
    player.persistentData.putInt(PD_KEY_BEEPER_RESULT_TYPE, 1)
    player.level.playSound(null, player.x, player.y, player.z, BEEPER_SOUND_COMPLETE, 'players', 1.0, 1.0)
    player.persistentData.putInt(PD_KEY_BEEPER_GARBLED_END, player.server.tickCount + 20)
}

/** 计数型任务推进辅助 */
function advanceProgress(player, targetCount) {
    let p = player.persistentData.getInt(PD_KEY_BEEPER_PROGRESS) + 1
    if (p >= targetCount) {
        completeTask(player)
    } else {
        player.persistentData.putInt(PD_KEY_BEEPER_PROGRESS, p)
        player.setStatusMessage(Text.translate('msg.beeper.progress', p, targetCount).color(0xFFFF55))
    }
}

// ============================================================
// 任务事件检测(按事件类型合并)
// ============================================================

// 破坏方块类: 0 destroy_grass / 4 chop_tree / 6 dig_gravel / 10 mine_coal / 15 collect_mushroom / 19 dig_hole
BlockEvents.broken(event => {
    const { block, player } = event
    if (!player) return
    let task = getActiveTask(player)
    switch (task) {
        case 0:
            if (BEEPER_GRASS_BLOCKS.includes(block.id)) completeTask(player)
            break
        case 4:
            if (block.hasTag('minecraft:logs')) completeTask(player)
            break
        case 6:
            if (block.id === 'minecraft:gravel') advanceProgress(player, 3)
            break
        case 10:
            if (block.id === 'minecraft:coal_ore' || block.id === 'minecraft:deepslate_coal_ore') completeTask(player)
            break
        case 15:
            if (BEEPER_MUSHROOM_BLOCKS.includes(block.id)) completeTask(player)
            break
        case 19:
            if (block.y < player.y && BEEPER_DIG_BLOCKS.includes(block.id)) advanceProgress(player, 3)
            break
    }
})

// 击杀生物类: 1 kill_zombie / 9 kill_skeleton / 14 kill_creeper
EntityEvents.death(event => {
    const { entity, source } = event
    const killer = source.player
    if (!killer) return
    let task = getActiveTask(killer)
    switch (task) {
        case 1:
            if (BEEPER_ZOMBIE_MOBS.includes(entity.type)) completeTask(killer)
            break
        case 9:
            if (BEEPER_SKELETON_MOBS.includes(entity.type)) completeTask(killer)
            break
        case 14:
            if (entity.type === 'minecraft:creeper') completeTask(killer)
            break
    }
})

// 背包获得物品类: 2 collect_flower / 5 catch_fish
PlayerEvents.inventoryChanged(event => {
    const { player, item } = event
    if (!item || item.isEmpty()) return
    let task = getActiveTask(player)
    switch (task) {
        case 2:
            if (item.hasTag('minecraft:small_flowers') || item.hasTag('minecraft:tall_flowers')) completeTask(player)
            break
        case 5:
            if (BEEPER_FISH_ITEMS.includes(item.id)) completeTask(player)
            break
    }
})

// 食用/饮用类: 3 eat_bread / 12 drink_water
ItemEvents.foodEaten(event => {
    const { player, item } = event
    let task = getActiveTask(player)
    switch (task) {
        case 3:
            if (item.id === 'minecraft:bread') completeTask(player)
            break
        case 12:
            if (item.id === 'minecraft:potion') completeTask(player)
            break
    }
})

// 合成类: 7 craft_table / 18 craft_chest
ItemEvents.crafted(event => {
    const { player, item } = event
    let task = getActiveTask(player)
    switch (task) {
        case 7:
            if (item.id === 'minecraft:crafting_table') completeTask(player)
            break
        case 18:
            if (item.id === 'minecraft:chest') completeTask(player)
            break
    }
})

// 实体交互类: 8 shear_sheep / 13 trade_villager / 17 milk_cow
ItemEvents.entityInteracted(event => {
    const { player, target, item } = event
    if (!player) return
    let task = getActiveTask(player)
    switch (task) {
        case 8:
            if (item.id === 'minecraft:shears' && target.type === 'minecraft:sheep') completeTask(player)
            break
        case 13:
            if (target.type === 'minecraft:villager' || target.type === 'minecraft:wandering_trader') completeTask(player)
            break
        case 17:
            if (item.id === 'minecraft:bucket' && (target.type === 'minecraft:cow' || target.type === 'minecraft:mooshroom')) completeTask(player)
            break
    }
})

// 右键方块类: 11 plant_sapling / 16 build_path
BlockEvents.rightClicked(event => {
    const { player, block, item } = event
    if (!player || !item) return
    let task = getActiveTask(player)
    switch (task) {
        case 11:
            if (item.hasTag('minecraft:saplings') && block.hasTag('minecraft:dirt')) completeTask(player)
            break
        case 16:
            if (item.hasTag('minecraft:shovels') && BEEPER_PATH_BLOCKS.includes(block.id)) completeTask(player)
            break
    }
})
