// priority: 1000
// client_scripts 统一 Java.loadClass 引用
// 优先加载(priority: 1000), 各客户端脚本可直接使用

const $I18n = Java.loadClass("net.minecraft.client.resources.language.I18n")

// 客户端实例(Minecraft.getInstance()):给 HUD 类提示判断「有没有界面打开 / 是否按了 F1」
const $MC = Java.loadClass("net.minecraft.client.Minecraft")

// MovesLikeMafuyu 翻滚事件类: 用于极限闪避客户端触发翻滚
const RollEvent = Java.loadClass('com.mafuyu404.moveslikemafuyu.event.RollEvent')

// Rewind 模组 API: 用于「回溯」饰品在客户端渲染线程发起回档(带过渡特效)
const $RewindApi = Java.loadClass('cc.sighs.rewind.api.RewindApi')

// 原版粒子类型: 用于「回溯」饰品触发原版不死图腾粒子特效
const $ParticleTypes = Java.loadClass('net.minecraft.core.particles.ParticleTypes')

// SmartKeyPrompts 按键提示:走 Java API(静态方法),因为本版本没有原生 KubeJS 方法。
// probe 依据(.probe/@special):
//   @side-only/client/bindings/index.d.ts -> let SkpUtils: typeof $SkpUtils   (只这一个绑定)
//   @package/com/mafuyu404/smartkeyprompts/util/index.d.ts -> class $SkpUtils { constructor(); }  (空壳,无任何字段方法)
//   全 .probe 搜不到 SKP$PromptUtils / SKP$KeyUtils,连 PromptUtils / KeyUtils 本身都未被 dump
// 字节码依据:SmartKeyPromptsJSPlugin#registerBindings 只做一次
//   BindingRegistry.add("SkpUtils", class com.mafuyu404.smartkeyprompts.util.SkpUtils)
// 所以这里直接用 API;方法均为 static(已解析 PromptUtils.class / KeyUtils.class 方法表):
//   PromptUtils: show(group, desc) / custom(group, key, desc) / alias(group, desc, alias) / addDesc(desc)
//                disablePromptByGroup(group) / enablePromptByGroup(group)
//                disablePromptByDesc(desc) / enablePromptByDesc(desc)
//                disablePrompt(group, desc) / enablePrompt(group, desc)
//   KeyUtils:    getKeyByDesc(desc) / isKeyPressedOfDesc(desc) / isKeyDisabled(desc)
const SKP$PromptUtils = Java.loadClass("com.mafuyu404.smartkeyprompts.util.PromptUtils")
const SKP$KeyUtils = Java.loadClass("com.mafuyu404.smartkeyprompts.util.KeyUtils")
const SKP$KeyRenderer = Java.loadClass("com.mafuyu404.smartkeyprompts.init.KeyRenderer")
const SKP$Config = Java.loadClass("com.mafuyu404.smartkeyprompts.Config")

// 鞘翅飞行能力判定(兼容原版鞘翅 / ElytraSlot / Icarus 翅膀 / 灾变炎魔鞘翅胸甲等)
const $CaelusApi = Java.loadClass("com.illusivesoulworks.caelus.api.CaelusApi")
const $ElytraItem = Java.loadClass("net.minecraft.world.item.ElytraItem")

// EMI Patternizer 样板编码界面判定与顶层渲染事件(避免被 EMI 按钮栏遮挡)
const $EmiPatternizerApi = Java.loadClass("io.github.linkfgfgui.emi_patternizer.intergrated.Api")
const $ScreenRenderPost = Java.loadClass("net.neoforged.neoforge.client.event.ScreenEvent$Render$Post")
const $EventPriority = Java.loadClass("net.neoforged.bus.api.EventPriority")
