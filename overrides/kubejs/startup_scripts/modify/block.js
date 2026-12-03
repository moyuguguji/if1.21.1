// yigd 墓碑硬度改为与基岩相同(destroySpeed = -1 → 不可破坏)
// ⚠ STARTUP 事件: 改动后必须【完全重启游戏】
BlockEvents.modification(event => {
    event.modify('yigd:grave', block => {
        block.destroySpeed = -1
        console.log('[grave] yigd:grave destroySpeed set to -1')
    })
})
