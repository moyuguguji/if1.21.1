// 回溯饰品(kubejs:rewind_totem) — 客户端特效与回档桥接
// 1) 'rewind_totem_fx': 立即播放原版不死图腾屏幕弹出动画(40 ticks) + 不死图腾粒子爆发(30 ticks)
// 2) 'rewind_totem':    特效播放完毕后在客户端渲染线程调用 RewindApi.requestRollback 触发回档
// Java 类引用($MC / $RewindApi / $ParticleTypes)统一定义在 client_scripts/util/import.js

NetworkEvents.dataReceived('rewind_totem_fx', event => {
    try {
        let mc = $MC.getInstance()
        if (!mc || !mc.player) return
        // 原版不死图腾粒子爆发(30 ticks, 与 ClientPacketListener.handleEntityEvent(35) 一致)
        if (mc.particleEngine) {
            mc.particleEngine.createTrackingEmitter(mc.player, $ParticleTypes.TOTEM_OF_UNDYING, 30)
        }
        // 原版不死图腾屏幕中央弹出旋转动画(40 ticks, 显示「回溯」饰品图标)
        if (mc.gameRenderer) {
            mc.gameRenderer.displayItemActivation(Item.of('kubejs:rewind_totem'))
        }
    } catch (e) {
        console.error(`[rewind_totem] 播放不死图腾特效失败: ${e}`)
    }
})

NetworkEvents.dataReceived('rewind_totem', event => {
    const data = event.data
    if (!data) return
    let slot = ''
    try {
        slot = data.getString ? String(data.getString('slot')) : String(data['slot'] || '')
    } catch (e) { }
    if (!slot) return

    try {
        $RewindApi.requestRollback(slot, 'death')
    } catch (e) {
        console.error(`[rewind_totem] 客户端触发 RewindApi.requestRollback(${slot}) 失败: ${e}`)
    }
})
