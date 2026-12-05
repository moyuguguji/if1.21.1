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

// 村民交易 & Numismatic Overhaul 货币转换
const $JavaArray = Java.loadClass('java.lang.reflect.Array')
const $Optional = Java.loadClass('java.util.Optional')
const $Items = Java.loadClass('net.minecraft.world.item.Items')
const $AbstractVillager = Java.loadClass('net.minecraft.world.entity.npc.AbstractVillager')
const $Villager = Java.loadClass('net.minecraft.world.entity.npc.Villager')
const $VillagerProfession = Java.loadClass('net.minecraft.world.entity.npc.VillagerProfession')
const $VillagerTrades = Java.loadClass('net.minecraft.world.entity.npc.VillagerTrades')
const $ItemListing = Java.loadClass('net.minecraft.world.entity.npc.VillagerTrades$ItemListing')
const $MerchantOffer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
const $CurrencyHelper = Java.loadClass('notsosig.numismaticoverhaul.currency.CurrencyHelper')
const $CurrencyItem = Java.loadClass('notsosig.numismaticoverhaul.item.CurrencyItem')
const $RemappingTradeWrapper = Java.loadClass('notsosig.numismaticoverhaul.villagers.data.RemappingTradeWrapper')
const $NumOTrade = Java.loadClass('notsosig.numismaticoverhaul.villagers.json.adapters.NumOTrade')
