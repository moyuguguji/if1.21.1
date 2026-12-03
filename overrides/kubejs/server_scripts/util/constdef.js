// priority: 900
// server_scripts 共享业务常量(顶层统一用 let, 避免 Rhino 跨文件 const 冲突)

let PD_KEY_FIRST_LOGIN = 'first_login'
let PD_KEY_DIFFICULTY = 'difficulty'
let PD_KEY_present = 'present'

/**
 * 难度配置表(0=旅途 1=经典 2=专家 3=大师 4=死亡 5=永恒)
 * @type {Record<number, {name: string, color: number, attackMul: number, hurtMul: number}>}
 */
let LIST_DIFFICULTIES = [
    { name: 'journey', color: 0x55FF55, attackMul: 1, hurtMul: 1 },
    { name: 'classic', color: 0xFFFFFF, attackMul: 0.9, hurtMul: 1.1 },
    { name: 'expert', color: 0xAC59FF, attackMul: 0.8, hurtMul: 1.2 },
    { name: 'master', color: 0xFF4040, attackMul: 0.6, hurtMul: 1.5 },
    { name: 'death', color: 0x990000, attackMul: 0.4, hurtMul: 2 },
    { name: 'eternity', color: 0x00BFFF, attackMul: 0.6, hurtMul: 1.5 },
]

/**
 * 显式 Boss 名单(额外补充实体标签 c:bosses 等)
 * @type {string[]}
 */
let LIST_BOSSES = [
    'minecraft:ender_dragon',
    'minecraft:wither',
    // 暮色森林
    'twilightforest:naga',
    'twilightforest:lich',
    'twilightforest:minoshroom',
    'twilightforest:hydra',
    'twilightforest:knight_phantom',
    'twilightforest:alpha_yeti',
    'twilightforest:snow_queen',
    // 灾厄
    'cataclysm:ignis',
    'cataclysm:the_leviathan',
    'cataclysm:the_harbinger',
    'cataclysm:the_watcher',
    'cataclysm:ancient_remnant',
    'cataclysm:ender_golem',
    'cataclysm:netherite_monstrosity',
]
// ========== 预知眼 ==========
let PD_KEY_PRECOG_CHARGES   = 'kubejs:precog_charges'
let PD_KEY_OVERHEAT_END     = 'kubejs:overheat_end_time'
let PD_KEY_IS_OVERHEAT      = 'kubejs:is_overheat'
let PRECOG_DODGE_COST       = 5
let PRECOG_DEFAULT_CHARGES  = 30
let PRECOG_MAX_CHARGES      = 30
let PRECOG_OVERHEAT_CHARGES = 30
let PRECOG_OVERHEAT_TICKS   = 1200

// ========== 幸运 7 ==========
let PD_KEY_LUCKY_HITS = 'kubejs:lucky_seven_hits'

// ========== 哔哔机 ==========
let PD_KEY_BEEPER_NEXT = 'kubejs:beeper_next'
let PD_KEY_BEEPER_GARBLED_END = 'kubejs:beeper_garbled_end'
let PD_KEY_BEEPER_TASK = 'kubejs:beeper_task'
let PD_KEY_BEEPER_DEADLINE = 'kubejs:beeper_deadline'
let PD_KEY_BEEPER_PROGRESS = 'kubejs:beeper_progress'
let PD_KEY_BEEPER_RESULT_TYPE = 'kubejs:beeper_result_type'
let PD_KEY_BEEPER_COMPLETED_MASK = 'kubejs:beeper_completed_mask'
let PD_KEY_COMMAND_PROTECTION = 'kubejs:command_protection'
let PD_KEY_KARMA = 'kubejs:karma'
let CP_MAX = 9
let TICKS_1MIN = 1200  // 1 分钟

/** @type {string[]} */
let BEEPER_TASKS = [
    'msg.beeper.task.destroy_grass',
    'msg.beeper.task.kill_zombie',
    'msg.beeper.task.collect_flower',
    'msg.beeper.task.eat_bread',
    'msg.beeper.task.chop_tree',
    'msg.beeper.task.catch_fish',
    'msg.beeper.task.dig_gravel',
    'msg.beeper.task.craft_table',
    'msg.beeper.task.shear_sheep',
    'msg.beeper.task.kill_skeleton',
    'msg.beeper.task.mine_coal',
    'msg.beeper.task.plant_sapling',
    'msg.beeper.task.drink_water',
    'msg.beeper.task.trade_villager',
    'msg.beeper.task.kill_creeper',
    'msg.beeper.task.collect_mushroom',
    'msg.beeper.task.build_path',
    'msg.beeper.task.milk_cow',
    'msg.beeper.task.craft_chest',
    'msg.beeper.task.dig_hole',
]

// ========== 回声腰带 & 原版敌对生物回声 ==========
let ECHO_BELT_ID = 'kubejs:echo'
let ECHO_DROP_CHANCE = 0.01
let ECHO_HOSTILE_MOB_IDS = [
    'blaze',
    'bogged',
    'breeze',
    'cave_spider',
    'creeper',
    'drowned',
    'elder_guardian',
    'ender_dragon',
    'enderman',
    'endermite',
    'evoker',
    'ghast',
    'guardian',
    'hoglin',
    'husk',
    'magma_cube',
    'phantom',
    'piglin',
    'piglin_brute',
    'pillager',
    'ravager',
    'shulker',
    'silverfish',
    'skeleton',
    'slime',
    'spider',
    'stray',
    'vex',
    'vindicator',
    'warden',
    'witch',
    'wither',
    'wither_skeleton',
    'zoglin',
    'zombie',
    'zombie_villager',
    'zombified_piglin',
]
