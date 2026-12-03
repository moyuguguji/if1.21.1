// 轮盘键位提示(EZ Actions):玩家「穿着/佩戴」某个轮盘对应的装备时,在 HUD 上显示该轮盘的开启键。
// 数据源:config/ezactions/menu.json 里两个 bundle 的 icon + children[].icon
//   - 魂石技能   -> key.ezactions.bundle.____(当前 G)
//   - 饰品与装备 -> key.ezactions.bundle._____(当前 V)
// desc 由 ezactions 的 sanitizeBundleId() 把中文 id 逐字换成下划线得到(已对照 options.txt)。
// 检测范围:护甲槽(getItemBySlot)+ 饰品槽(KubeJSCurios 的 isCuriosEquipped),不查主手/副手/背包。
// 实现:PromptUtils.show(group, desc) 必须每 tick 调用才会持续显示;扫描按 EZ_SCAN_INTERVAL 节流。
// 显示条件(全部满足才提示, 否则当 tick 不调用 show -> 提示消失):
//   1) 身上有该轮盘对应的装备;2) 该键已绑定且未被 SmartKeyPrompts 禁用;
//   3) 当前没有打开任何界面(背包/箱子/聊天/暂停/轮盘界面等 —— SmartKeyPrompts 会连界面一起渲染提示,
//      所以必须自己拦);4) 玩家存活、非旁观、未按 F1 隐藏 HUD。
// 说明:SmartKeyPrompts 1.1.3 没有原生 KubeJS 方法(probe 里只有空壳绑定 SkpUtils),
//       SKP$PromptUtils / SKP$KeyUtils 是 util/import.js 里用 Java.loadClass 拿到的类引用。

// 两个提示的组 id:智能按键提示配置里可按组单独关闭
let EZ_GROUP_SOUL = 'ezactions_soul_wheel'
let EZ_GROUP_GEAR = 'ezactions_gear_wheel'

// 两个轮盘的按键绑定 desc(键位 id)
let EZ_DESC_SOUL = 'key.ezactions.bundle.____'
let EZ_DESC_GEAR = 'key.ezactions.bundle._____'

// 未绑定按键时 KeyUtils 返回的占位符:此时不弹提示,避免无效提示常驻
let EZ_KEY_UNKNOWN = 'key.keyboard.unknown'

// 扫描节流:每 N tick 重扫一次(20 tick = 1 秒)
let EZ_SCAN_INTERVAL = 10

// 魂石技能轮盘涉及的物品(轮盘图标 + 各子项图标):id -> true
let EZ_SOUL_ITEMS = {
    'twilightsoul:twilight_soul': true,
    'twilightsoul:moonlight_soul': true,
    'twilightsoul:minotaur_soul': true,
    'twilightsoul:phantom_knight_soul': true,
    'fargo_soul:gold_soul': true,
    'fargo_soul:vortex_soul': true,
    'fargo_soul:forbidden_soul': true,
    'fargo_soul:stardust_soul': true
}

// 饰品与装备轮盘涉及的物品(饰品/护甲/护目镜):id -> true
let EZ_GEAR_ITEMS = {
    'artifacts:golden_hook': true,
    'cataclysm:ignitium_helmet': true,
    'cataclysm:ignitium_elytra_chestplate': true,
    'cataclysm:ignitium_leggings': true,
    'cataclysm:ignitium_boots': true,
    'artifacts:charm_of_sinking': true,
    'artifacts:night_vision_goggles': true,
    'artifacts:universal_attractor': true,
    'artifacts:charm_of_shrinking': true,
    'artifacts:scarf_of_invisibility': true,
    'artifacts:helium_flamingo': true,
    'twilightforest:travellers_goggles': true
}

// 需要检查的护甲槽(EquipmentSlot 小写名;body 留给鞘翅/背饰类装备)
let EZ_ARMOR_SLOTS = ['head', 'chest', 'legs', 'feet', 'body']

// 缓存:本轮扫描结果(身上是否有对应装备),键位有效性每 tick 现查
let ezSoulWorn = false
let ezGearWorn = false
let ezTick = 0

// 判断玩家是否「穿着/佩戴」set 里任意一件物品:护甲槽 + 饰品槽
function ezIsWearing(player, set) {
    for (let i = 0; i < EZ_ARMOR_SLOTS.length; i++) {
        let stack = player.getItemBySlot(EZ_ARMOR_SLOTS[i])
        if (stack && !stack.isEmpty() && set[stack.id] === true) return true
    }
    for (let id in set) {
        try {
            if (player.isCuriosEquipped(id)) return true
        } catch (e) {
            return false
        }
    }
    return false
}

// 判断某个轮盘的按键是否「有效」:已绑定(不是 unknown 占位) 且 未被 SmartKeyPrompts 禁用
function ezKeyUsable(desc) {
    try {
        let key = SKP$KeyUtils.getKeyByDesc(desc)
        if (!key || key === EZ_KEY_UNKNOWN) return false
        // 其它模组/联动会调用 disableKeyMapping 临时禁用键位, 此时提示无意义
        if (SKP$KeyUtils.isKeyDisabled(desc)) return false
        return true
    } catch (e) {
        return false
    }
}

// 判断「此刻能不能提示」:有界面打开/玩家状态不对时一律不提示。
// 注意 SmartKeyPrompts 自己会通过 ScreenEvent.Render.Post 在界面上也画提示, 所以这里必须拦。
function ezCanPrompt(player) {
    if (!player || !player.isAlive() || player.isSpectator()) return false
    let mc = $MC.getInstance()
    if (!mc || !mc.player) return false
    if (mc.screen != null) return false              // 背包/箱子/聊天/暂停/轮盘界面等
    if (mc.options && mc.options.hideGui) return false   // F1 隐藏 HUD
    return true
}

ClientEvents.tick(event => {
    let player = event.player
    if (!player) return

    if (ezTick % EZ_SCAN_INTERVAL === 0) {
        ezSoulWorn = ezIsWearing(player, EZ_SOUL_ITEMS)
        ezGearWorn = ezIsWearing(player, EZ_GEAR_ITEMS)
    }
    ezTick++

    // 界面/状态一变就立刻停提示(不等下一次扫描):不调用 show, 提示当 tick 即消失
    if (!ezCanPrompt(player)) return

    // 键位有效性每 tick 现查(两次静态调用, 开销可忽略):解绑或被禁用时立即停提示
    // 提示必须每 tick 调一次才会持续显示
    if (ezSoulWorn && ezKeyUsable(EZ_DESC_SOUL)) SKP$PromptUtils.show(EZ_GROUP_SOUL, EZ_DESC_SOUL)
    if (ezGearWorn && ezKeyUsable(EZ_DESC_GEAR)) SKP$PromptUtils.show(EZ_GROUP_GEAR, EZ_DESC_GEAR)
})
