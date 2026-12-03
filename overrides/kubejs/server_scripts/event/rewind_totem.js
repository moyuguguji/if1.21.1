// 回溯饰品(kubejs:rewind_totem) — 服务端逻辑
// 仅佩戴于 Curios 饰品栏生效(KubeJS Curios 附属 isCuriosEquipped):
//   受到致命伤害(非虚空/非/kill)时取消死亡, 播放原版不死图腾特效(期间取消一切伤害事件), 随后触发 Rewind 回档到最近的存档节点
// Java 类引用见 util/import.js($LivingDeathEvent / $LivingIncomingDamageEvent / $RewindApi)

let REWIND_TOTEM_ID = 'kubejs:rewind_totem'
let REWIND_TOTEM_FX_CHANNEL = 'rewind_totem_fx'
let REWIND_TOTEM_CHANNEL = 'rewind_totem'
let REWIND_TOTEM_DELAY_TICKS = 40  // 与原版不死图腾弹出动画时长(40 ticks = 2 秒)对齐
let REWIND_BYPASS_TYPES = ['minecraft:out_of_world', 'minecraft:generic_kill']

// 防回档过渡的几 tick 内连续受到致命伤害重复触发(uuid -> 到期 server.tickCount)
let REWIND_TRIGGER_LOCK = Object.create(null)

/** 判断伤害来源是否绕过不死图腾(虚空 / /kill) */
function isRewindUndodgeableDeath(source) {
    if (!source) return false
    let t = source.getType()
    for (let i = 0; i < REWIND_BYPASS_TYPES.length; i++) {
        if (t === REWIND_BYPASS_TYPES[i]) return true
    }
    return false
}

/**
 * 查找 Rewind 最近的可用存档槽位
 * 优先取时间线头 currentSlot(与 Rewind 原生死亡回溯一致); 为空时按 savedAtMillis 取最新完整节点
 */
function findLatestRewindSlot(server) {
    try {
        let worldRoot = $RewindApi.worldRoot(server)
        if (!worldRoot) return ''

        let head = String($RewindApi.currentSlot(worldRoot) || '')
        if (head.length > 0 && $RewindApi.hasCheckpoint(worldRoot, head)) {
            return head
        }

        let list = $RewindApi.listCheckpoints(worldRoot)
        if (!list) return ''
        let bestSlot = ''
        let bestTime = -1
        for (let i = 0; i < list.size(); i++) {
            let meta = list.get(i)
            if (!meta || !meta.isComplete()) continue
            let slotName = String(meta.slot || '')
            if (slotName.length === 0) continue
            if (meta.savedAtMillis > bestTime && $RewindApi.hasCheckpoint(worldRoot, slotName)) {
                bestTime = meta.savedAtMillis
                bestSlot = slotName
            }
        }
        return bestSlot
    } catch (e) {
        console.error(`[rewind_totem] 查询最近存档失败: ${e}`)
        return ''
    }
}

// ==================== 致命伤拦截与触发回溯 ====================

NativeEvents.onEvent($LivingDeathEvent, event => {
    const { entity, source } = event
    if (!entity || !entity.isPlayer() || entity.level.isClientSide()) return
    if (isRewindUndodgeableDeath(source)) return

    let player = entity
    let server = player.server
    // 独立服务器中不生效(.probe: MinecraftServer.isDedicated(), 非 isDedicatedServer())
    if (!server || server.isDedicated()) return

    // 仅佩戴在 Curios 饰品栏时生效(使用 KubeJS Curios 附属注入方法)
    let equipped = false
    try {
        equipped = player.isCuriosEquipped(REWIND_TOTEM_ID)
    } catch (e) {
        equipped = false
    }
    if (!equipped) return

    let uid = String(player.uuid)
    let now = server.tickCount

    // 正在等待回档完成期间直接保命, 防止过渡几 tick 内二次死亡或重复发包
    let lockUntil = REWIND_TRIGGER_LOCK[uid] || 0
    if (now < lockUntil || $RewindApi.isBusy()) {
        event.setCanceled(true)
        player.setHealth(1.0)
        return
    }

    // 检查 Rewind 读档冷却
    let worldRoot = null
    try {
        worldRoot = $RewindApi.worldRoot(server)
    } catch (e) { }
    if (!worldRoot) return

    let cdMs = 0
    try {
        cdMs = Number($RewindApi.rollbackCooldownRemainingMillis(worldRoot))
    } catch (e) { }
    if (cdMs > 0) {
        let sec = Math.ceil(cdMs / 1000)
        player.tell(Text.translate('msg.rewind_totem.cooldown', sec).color('red'))
        return
    }

    // 查找最近的可用存档
    let targetSlot = findLatestRewindSlot(server)
    if (!targetSlot) {
        player.tell(Text.translate('msg.rewind_totem.no_checkpoint').color('red'))
        return
    }

    // 取消死亡并临时保命(清状态, 动画播放与回档过渡期间由下方 LivingIncomingDamageEvent 取消所有伤害; 不消耗饰品)
    event.setCanceled(true)
    player.setHealth(1.0)
    player.removeAllEffects()
    player.clearFire()

    REWIND_TRIGGER_LOCK[uid] = now + 140

    // 1. 立即播放原版不死图腾音效、粒子与屏幕弹出动画
    player.playNotifySound('minecraft:item.totem.use', 'players', 1.0, 1.0)
    player.setStatusMessage(Text.translate('msg.rewind_totem.trigger').color(0x55FFFF).bold(true))
    player.sendData(REWIND_TOTEM_FX_CHANNEL, {})

    // 2. 等待原版不死图腾动画播完(40 ticks)后再触发 Rewind 回档
    server.scheduleInTicks(REWIND_TOTEM_DELAY_TICKS, () => {
        if (!player || !player.isAlive()) return
        player.sendData(REWIND_TOTEM_CHANNEL, { slot: targetSlot })
    })
})

// 回溯动画与回档过渡期间取消全部伤害事件(替代抗性5, 无状态栏图标且免疫穿透伤害)
NativeEvents.onEvent($LivingIncomingDamageEvent, event => {
    const { entity } = event
    if (!entity || !entity.isPlayer() || entity.level.isClientSide()) return
    let server = entity.server
    if (!server) return
    let lockUntil = REWIND_TRIGGER_LOCK[String(entity.uuid)] || 0
    if (server.tickCount < lockUntil) {
        event.setCanceled(true)
    }
})

PlayerEvents.loggedOut(event => {
    const { player } = event
    if (!player) return
    delete REWIND_TRIGGER_LOCK[String(player.uuid)]
})
