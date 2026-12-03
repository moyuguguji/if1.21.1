// priority: 100
// 回溯 - 首饰 (Charm) 饰品(使用 KubeJS Curios 附属注册)
// 仅佩戴于饰品栏生效: 受到致命伤害时取消死亡并触发 Rewind 回档到最近的存档节点(不消耗自身)
// 服务端逻辑见 server_scripts/event/rewind_totem.js, 客户端桥接见 client_scripts/event/rewind_totem.js
// 纹理暂用原版不死图腾, 放入 textures/item/rewind_totem.png 后移除 .texture(...) 即可替换

StartupEvents.registry('item', event => {
    event.create('rewind_totem')
        .maxStackSize(1)
        .rarity('epic')
        .texture('minecraft:item/totem_of_undying')
        .tag('curios:charm')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .canEquip((slotContext, stack) => {
                    const player = slotContext.entity()
                    if (!player || !player.isPlayer()) return true
                    try {
                        return !player.isCuriosEquipped('kubejs:rewind_totem')
                    } catch (e) {
                        return true
                    }
                })
                .canEquipFromUse((slotContext, stack) => {
                    const player = slotContext.entity()
                    if (!player || !player.isPlayer()) return true
                    try {
                        return !player.isCuriosEquipped('kubejs:rewind_totem')
                    } catch (e) {
                        return true
                    }
                })
                .canUnequip((slotContext, stack) => true)
        )
})
