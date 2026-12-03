/**
 * 极限闪避 — 客户端
 *
 * 服务端取消伤害并发送网络包: player.sendData('dodge_roll', {})
 * 客户端接收后触发翻滚: RollEvent.startRoll(player)
 * Java 类引用(RollEvent)统一定义在 client_scripts/util/import.js
 *
 * @see server_scripts/event/dodge_roll.js
 */

NetworkEvents.dataReceived('dodge_roll', event => {
    const player = event.player
    if (!player || !player.isAlive()) return
    if (player.isCreative() || player.isSpectator()) return
    if (RollEvent.isRolling(player)) return

    RollEvent.startRoll(player)
})
