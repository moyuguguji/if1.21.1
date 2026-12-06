// SmartKeyPrompts 自定义联动管理:
// 1) 删除 Rewind 模组内置的 SmartKeyPrompts 联动按键提示:
//    Rewind 在 data/smartkeyprompts/key_prompts/test.json 中向分组 'rewind' 注册了 F7/F8 提示,
//    调用 PromptUtils.disablePromptByGroup('rewind') 在 HUD.tick 校验阶段永久过滤该分组。
// 2) 默认显示打开径向菜单(key.ezactions.open)键位,显示名称为「打开通用菜单」。
// 3) 钩爪(Hookshot)发射按键提示:
//    主手、副手或 Curios 饰品栏存在任意钩爪(#hookshot:hookshots)时,显示 key.hookshot.fire(发射钩爪)。
// 4) 滚筒飞行切换提示(Do a Barrel Roll):
//    装备类鞘翅物品(原版鞘翅 / Icarus 翅膀 / ElytraSlot / 灾变鞘翅胸甲等)或处于鞘翅飞行状态时,
//    显示 key.do_a_barrel_roll.toggle_enabled,显示名称为「开/关滚筒飞行模式」。
// 5) 样板终端编码提示(EMI Patternizer):
//    打开样板终端界面(Refined Storage PatternGridScreen / AE2 PatternEncodingTermScreen)时,
//    在 ScreenEvent.Render.Post(LOWEST 优先级,晚于 EMI 渲染)直接调用 SKP$KeyRenderer 绘制
//    key.emi_patternizer.patternize(编码样板),并自动避开 EMI 底部按钮栏/搜索栏,防止被 EMI 遮挡。
// 6) 强力假人设置提示(Powerful Dummy):
//    空手(主手为空且未潜行)准星对着 powerful_dummy 模组生物时,显示鼠标右键 +「打开假人设置」。
// Java 类引用统一定义在 client_scripts/util/import.js

// 1) 禁用 Rewind 模组的 SmartKeyPrompts 联动分组(幂等操作,重载脚本也安全)
SKP$PromptUtils.disablePromptByGroup('rewind')

// 分组 ID(可在 smartkeyprompts-client.toml 的 blacklist 中按组单独关闭)
let SKP_GROUP_EZACTIONS_MENU = 'ezactions_menu'
let SKP_GROUP_HOOKSHOT = 'hookshot'
let SKP_GROUP_BARREL_ROLL = 'do_a_barrel_roll'
let SKP_GROUP_PATTERNIZER = 'emi_patternizer'
let SKP_GROUP_POWERFUL_DUMMY = 'powerful_dummy'

// 键位 desc 与常量
let SKP_DESC_EZACTIONS_OPEN = 'key.ezactions.open'
let SKP_DESC_HOOKSHOT_FIRE = 'key.hookshot.fire'
let SKP_DESC_BARREL_ROLL_TOGGLE = 'key.do_a_barrel_roll.toggle_enabled'
let SKP_DESC_PATTERNIZE = 'key.emi_patternizer.patternize'
let SKP_DESC_USE = 'key.use'
let SKP_KEY_UNKNOWN = 'key.keyboard.unknown'
let SKP_KEY_MOUSE_RIGHT = 'key.mouse.right'

// 物品标签
let SKP_TAG_HOOKSHOTS = 'hookshot:hookshots'
let SKP_TAG_ICARUS_WINGS = 'icarus:wings'
let SKP_TAG_ELYTRASLOT_ELYTRA = 'elytraslot:elytra'
let SKP_TAG_COMMON_ELYTRA = 'c:elytra'

// Curios 扫描节流(每 5 tick = 0.25 秒一次;关闭界面当 tick 立刻重扫)
let SKP_CURIOS_SCAN_INTERVAL = 5

let skpCuriosHasHookshot = false
let skpCuriosHasElytra = false
let skpCustomTick = 0
let skpHadScreen = false

// 获取可用键位(已绑定且未被 SmartKeyPrompts 禁用);不可用返回 null
function skpGetUsableKey(desc) {
    try {
        let key = SKP$KeyUtils.getKeyByDesc(desc)
        if (!key || key === SKP_KEY_UNKNOWN) return null
        if (SKP$KeyUtils.isKeyDisabled(desc)) return null
        return key
    } catch (e) {
        return null
    }
}

// 判断单个物品堆是否为任意钩爪(#hookshot:hookshots 覆盖全部 16 种颜色钩爪)
function skpIsHookshotStack(stack) {
    return !!(stack && !stack.isEmpty() && stack.hasTag(SKP_TAG_HOOKSHOTS))
}

// 判断单个物品堆是否为类鞘翅物品(原版/模组鞘翅、Icarus 翅膀、支持 canElytraFly 的胸甲/饰品等)
function skpIsElytraLikeStack(stack, player) {
    if (!stack || stack.isEmpty()) return false
    try {
        if (stack.canElytraFly(player)) return true
    } catch (e) { }
    if (stack.item instanceof $ElytraItem) return true
    return stack.hasTag(SKP_TAG_ICARUS_WINGS)
        || stack.hasTag(SKP_TAG_ELYTRASLOT_ELYTRA)
        || stack.hasTag(SKP_TAG_COMMON_ELYTRA)
}

// 单次遍历 Curios 栏位,同时更新钩爪与类鞘翅物品状态
function skpScanCurios(player) {
    let foundHookshot = false
    let foundElytra = false
    try {
        let curios = player.getEquippedCurios()
        if (curios) {
            let slots = curios.getSlots()
            for (let i = 0; i < slots; i++) {
                let stack = curios.getStackInSlot(i)
                if (!stack || stack.isEmpty()) continue
                if (!foundHookshot && skpIsHookshotStack(stack)) foundHookshot = true
                if (!foundElytra && skpIsElytraLikeStack(stack, player)) foundElytra = true
                if (foundHookshot && foundElytra) break
            }
        }
    } catch (e) { }
    skpCuriosHasHookshot = foundHookshot
    skpCuriosHasElytra = foundElytra
}

// 判断玩家是否持有/佩戴任意钩爪(主手 / 副手 / Curios)
function skpHasHookshot(player) {
    return skpIsHookshotStack(player.getMainHandItem())
        || skpIsHookshotStack(player.getOffhandItem())
        || skpCuriosHasHookshot
}

// 判断玩家是否装备类鞘翅物品或处于鞘翅飞行状态
function skpHasElytraOrFlying(player) {
    if (player.isFallFlying()) return true
    try {
        if ($CaelusApi.getInstance().canFallFly(player, false)) return true
    } catch (e) { }
    if (skpIsElytraLikeStack(player.getItemBySlot('chest'), player)) return true
    return skpCuriosHasElytra
}

// 判断当前界面是否为样板编码终端界面(兼容 Refined Storage / AE2)
function skpIsPatternTerminalScreen(screen) {
    if (!screen) return false
    try {
        return !!$EmiPatternizerApi.isValidEncodingScreen(screen)
    } catch (e) {
        return false
    }
}

// 判断玩家是否空手(主手为空且未潜行)且准星正对 powerful_dummy 模组生物
function skpIsTargetingPowerfulDummyEmptyHand(player, mc) {
    if (player.isCrouching()) return false
    let mainHand = player.getMainHandItem()
    if (mainHand && !mainHand.isEmpty()) return false
    let target = mc.crosshairPickEntity
    if (!target) return false
    return String(target.type || '').startsWith('powerful_dummy:')
}

// 基础 HUD 显示前提(玩家存活、非旁观、未按 F1 隐藏 HUD)
function skpCanRenderBase(player, mc) {
    if (!player || !player.isAlive() || player.isSpectator()) return false
    if (!mc || !mc.player) return false
    if (mc.options && mc.options.hideGui) return false
    return true
}

ClientEvents.tick(event => {
    let player = event.player
    if (!player) return

    let mc = $MC.getInstance()
    if (!skpCanRenderBase(player, mc)) return

    let hasScreen = mc.screen != null

    // 关闭界面瞬间立刻重扫 Curios,避免穿戴/卸下物品后有延迟
    let screenJustClosed = skpHadScreen && !hasScreen
    skpHadScreen = hasScreen

    // 打开任意界面时停掉世界内提示(样板终端提示改由下方 LOWEST 优先级渲染事件独立绘制)
    if (hasScreen) return

    if (screenJustClosed || skpCustomTick % SKP_CURIOS_SCAN_INTERVAL === 0) {
        skpScanCurios(player)
    }
    skpCustomTick++

    // 2) 默认显示打开径向菜单键位 -> 「打开通用菜单」
    let menuKey = skpGetUsableKey(SKP_DESC_EZACTIONS_OPEN)
    if (menuKey) {
        SKP$PromptUtils.custom(SKP_GROUP_EZACTIONS_MENU, menuKey, '打开通用菜单')
    }

    // 3) 手上或饰品栏有任意钩爪 -> 显示发射钩爪键位
    if (skpHasHookshot(player) && skpGetUsableKey(SKP_DESC_HOOKSHOT_FIRE)) {
        SKP$PromptUtils.show(SKP_GROUP_HOOKSHOT, SKP_DESC_HOOKSHOT_FIRE)
    }

    // 4) 装备类鞘翅物品或处于鞘翅飞行状态 -> 显示 Do a Barrel Roll 切换启用键位
    if (skpHasElytraOrFlying(player)) {
        let barrelRollKey = skpGetUsableKey(SKP_DESC_BARREL_ROLL_TOGGLE)
        if (barrelRollKey) {
            SKP$PromptUtils.custom(SKP_GROUP_BARREL_ROLL, barrelRollKey, '开/关滚筒飞行模式')
        }
    }

    // 6) 空手对着 powerful_dummy 生物 -> 显示鼠标右键 + 「打开假人设置」
    if (skpIsTargetingPowerfulDummyEmptyHand(player, mc)) {
        let useKey = skpGetUsableKey(SKP_DESC_USE) || SKP_KEY_MOUSE_RIGHT
        SKP$PromptUtils.custom(SKP_GROUP_POWERFUL_DUMMY, useKey, '打开假人设置')
    }
})

// 5) 样板终端界面中显示编码样板键位:
//    SmartKeyPrompts 原生 onRenderScreenOverlay 使用 EventPriority.HIGHEST(先于 EMI 渲染),
//    在 position=7(左下角) 会被 EMI 底部按钮栏 [EMI]/[配方树] 完全遮挡。
//    这里改用 LOWEST 优先级 + 避开 EMI 底部栏位高度 + Z=350(高于 EMI 界面元素、低于悬停 Tooltip)绘制。
NativeEvents.onEvent($EventPriority.LOWEST, $ScreenRenderPost, event => {
    let mc = $MC.getInstance()
    let player = mc ? mc.player : null
    if (!skpCanRenderBase(player, mc)) return

    let screen = event.getScreen()
    if (!skpIsPatternTerminalScreen(screen)) return

    let key = skpGetUsableKey(SKP_DESC_PATTERNIZE)
    if (!key) return

    let cfg = SKP$Config.get()
    if (cfg.blacklist() && cfg.blacklist().contains(SKP_GROUP_PATTERNIZER)) return

    let pos = cfg.position()
    if (pos === 2 || pos === 6) return
    let scale = Number(cfg.scale())
    if (!scale || scale <= 0) return

    let font = mc.font
    if (!font) return

    let win = mc.getWindow()
    let width = win.getGuiScaledWidth()
    let height = win.getGuiScaledHeight()

    let keyText = SKP$KeyUtils.translateKey(key)
    let descText = $I18n.get(SKP_DESC_PATTERNIZE)
    let pressed = false
    try {
        pressed = SKP$KeyUtils.isPhysicalKeyPressed(key) || SKP$KeyUtils.isKeyPressedOfDesc(SKP_DESC_PATTERNIZE)
    } catch (e) { }

    // 避开 EMI 底部按钮栏([EMI]/[配方树] 与搜索框约占底部 22px)与右上角翻页栏(约 22px)
    let promptH = Math.ceil(16 * scale)
    let y
    if (pos === 7 || pos === 5) {
        y = height - 26 - promptH
    } else if (pos === 3) {
        y = 26
    } else if (pos === 1) {
        y = 5
    } else {
        y = Math.floor(height / 2) - Math.floor(promptH / 2)
    }

    let guiGraphics = event.getGuiGraphics()
    let pose = guiGraphics.pose()
    guiGraphics.flush()
    pose.pushPose()
    pose.translate(0, 0, 350)

    if (pos === 1 || pos === 7 || pos === 8) {
        let x = 5
        pose.translate(x, y, 0)
        pose.scale(scale, scale, 1)
        pose.translate(-x, -y, 0)
        SKP$KeyRenderer.drawKeyBoardKey(guiGraphics, x, y, keyText, pressed)
        SKP$KeyRenderer.drawText(guiGraphics, x + font.width(keyText) + 12, y + 3, descText)
    } else {
        let x = width - 8
        let keyW = font.width(keyText)
        let descW = font.width(descText)
        let keyX = x - keyW - 11
        pose.translate(x, y, 0)
        pose.scale(scale, scale, 1)
        pose.translate(-x, -y, 0)
        SKP$KeyRenderer.drawText(guiGraphics, keyX - descW - 4, y + 3, descText)
        SKP$KeyRenderer.drawKeyBoardKey(guiGraphics, keyX, y, keyText, pressed)
    }

    guiGraphics.flush()
    pose.popPose()
})
