// priority: 1000
// server_scripts 统一 Java.loadClass 引用
// 优先加载(priority: 1000), 各服务端脚本顶层与回调内均可直接使用, 不要在别处重复 Java.loadClass

// 原版/核心类
const $ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
const $Component = Java.loadClass('net.minecraft.network.chat.Component')
const $ResLoc = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $TagKey = Java.loadClass('net.minecraft.tags.TagKey')
const $DamageTypeTags = Java.loadClass('net.minecraft.tags.DamageTypeTags')
const $Registries = Java.loadClass('net.minecraft.core.registries.Registries')
const $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const $SoundEvent = Java.loadClass('net.minecraft.sounds.SoundEvent')

// NeoForge 原生事件类
const $LivingShieldBlockEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingShieldBlockEvent')
const $LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const $LivingDeathEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingDeathEvent')
const $ProjectileImpactEvent = Java.loadClass('net.neoforged.neoforge.event.entity.ProjectileImpactEvent')
const $PlayerChangedDimensionEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerChangedDimensionEvent')
const $GetEnchantmentLevelEvent = Java.loadClass('net.neoforged.neoforge.event.enchanting.GetEnchantmentLevelEvent')

// Rewind 模组 API
const $RewindApi = Java.loadClass('cc.sighs.rewind.api.RewindApi')

