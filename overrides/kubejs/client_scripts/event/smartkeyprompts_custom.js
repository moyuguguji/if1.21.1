// SmartKeyPrompts 自定义联动管理:
// 1) 删除 Rewind 模组内置的 SmartKeyPrompts 联动按键提示:
//    Rewind 在 data/smartkeyprompts/key_prompts/test.json 中向分组 'rewind' 注册了 F7/F8 提示。
//    调用 SmartKeyPrompts 提供的 PromptUtils.disablePromptByGroup('rewind') 后,
//    HUD.tick 中的 PromptUtils.checkPromptValid(prompt) 会永久过滤掉该分组的全部提示。
// 2) 钩爪(Hookshot)发射按键提示:
//    当玩家主手、副手或 Curios 饰品栏中存在任意钩爪(#hookshot:hookshots)时,
//    每 tick 调用 PromptUtils.show('hookshot', 'key.hookshot.fire') 显示「发射钩爪」键位提示。
// Java 类引用($MC / SKP$PromptUtils / SKP$KeyUtils)统一定义在 client_scripts/util/import.js

// 1) 禁用 Rewind 模组的 SmartKeyPrompts 联动分组(幂等操作,重载脚本也安全)
SKP$PromptUtils.disablePromptByGroup('rewind')

// 2) Hookshot 发射按键提示配置
let HOOKSHOT_PROMPT_GROUP = 'hookshot'
let HOOKSHOT_FIRE_DESC = 'key.hookshot.fire'
let HOOKSHOT_ITEM_TAG = 'hookshot:hookshots'
let HOOKSHOT_KEY_UNKNOWN = 'key.keyboard.unknown'

// 饰品栏扫描节流(每 5 tick = 0.25 秒重扫一次;关闭界面当 tick 会立刻重扫;主副手每 tick 实时检测)
let HOOKSHOT_CURIOS_SCAN_INTERVAL = 5

let hookshotCuriosEquipped = false
let hookshotTick = 0
let hookshotHadScreen = false

// 判断单个物品堆是否为任意钩爪(#hookshot:hookshots 覆盖全部 16 种颜色钩爪)
function isHookshotStack(stack) {
    return !!(stack && !stack.isEmpty() && stack.hasTag(HOOKSHOT_ITEM_TAG))
}

// 检查主手 / 副手是否持有任意钩爪
function hasHookshotInHand(player) {
    return isHookshotStack(player.getMainHandItem()) || isHookshotStack(player.getOffhandItem())
}

// 检查 Curios 饰品栏中是否佩戴任意钩爪
function hasHookshotInCurios(player) {
    try {
        let curios = player.getEquippedCurios()
        if (!curios) return false
        let slots = curios.getSlots()
        for (let i = 0; i < slots; i++) {
            if (isHookshotStack(curios.getStackInSlot(i))) return true
        }
    } catch (e) {
        return false
    }
    return false
}

// 判断发射钩爪键是否已绑定且未被 SmartKeyPrompts 禁用
function isHookshotKeyUsable() {
    try {
        let key = SKP$KeyUtils.getKeyByDesc(HOOKSHOT_FIRE_DESC)
        if (!key || key === HOOKSHOT_KEY_UNKNOWN) return false
        if (SKP$KeyUtils.isKeyDisabled(HOOKSHOT_FIRE_DESC)) return false
        return true
    } catch (e) {
        return false
    }
}

// 判断当前是否允许显示 HUD 按键提示(无打开界面、玩家存活非旁观、未按 F1 隐藏 HUD)
function canShowHookshotPrompt(player, mc) {
    if (!player || !player.isAlive() || player.isSpectator()) return false
    if (!mc || !mc.player) return false
    if (mc.screen != null) return false
    if (mc.options && mc.options.hideGui) return false
    return true
}

ClientEvents.tick(event => {
    let player = event.player
    if (!player) return

    let mc = $MC.getInstance()
    let hasScreen = !!(mc && mc.screen != null)

    // 关闭界面瞬间立刻重扫饰品栏,避免装备/卸下钩爪后存在延迟
    let screenJustClosed = hookshotHadScreen && !hasScreen
    hookshotHadScreen = hasScreen

    if (screenJustClosed || hookshotTick % HOOKSHOT_CURIOS_SCAN_INTERVAL === 0) {
        hookshotCuriosEquipped = hasHookshotInCurios(player)
    }
    hookshotTick++

    if (!canShowHookshotPrompt(player, mc)) return

    if ((hasHookshotInHand(player) || hookshotCuriosEquipped) && isHookshotKeyUsable()) {
        SKP$PromptUtils.show(HOOKSHOT_PROMPT_GROUP, HOOKSHOT_FIRE_DESC)
    }
})
