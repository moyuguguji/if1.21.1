EntityEvents.death(event => {
    const { entity, server } = event
    // 名单命中 或 标签命中(isBossByTag 定义在 event/epiphany.js, 同作用域运行期可用)
    if (entity.type == 'cataclysm:the_watcher') return
    if (LIST_BOSSES.includes(entity.type) || isBossByTag(entity)) {
        server.tell(Text.translate('msg.chat.boss.death', entity.displayName).color('dark_purple'))
    }
})
