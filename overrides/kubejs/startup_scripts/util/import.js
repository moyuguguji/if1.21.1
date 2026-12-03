// priority: 1000
// startup_scripts 统一 Java.loadClass 引用
// 优先加载(priority: 1000), 各脚本顶层与回调内均可直接使用

const $SoundEvent = Java.loadClass('net.minecraft.sounds.SoundEvent')
const $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const $AttributeModifierOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
