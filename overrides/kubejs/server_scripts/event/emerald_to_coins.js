// 统一将所有绕过 Numismatic Overhaul 的绿宝石村民/流浪商人交易转换为钱币
// 覆盖范围:
//   1. WanderingTrader 未被 Numismatic Overhaul 包装的模组交易 (Ecologics / DarkUtils / Nyctography / Pigpen / Runelic 等)
//   2. 任意未包装的模组村民职业交易表 (含 /reload 后的兜底)
//   3. 结构 NBT / mcfunction 硬编码 Offers 的村民与流浪商人 (Dungeons and Taverns 酒馆商人/任务制图师/僵尸马牧场, Juztsy 流浪商人营地, DNL 虞美人商贩/Cleric Z/幻象之厅堂 等)
//   4. 旧存档中已生成但仍使用绿宝石的村民与流浪商人
// 换算汇率与 Numismatic Overhaul RemappingTradeWrapper 一致: 1 绿宝石 = 125 铜币, 1 绿宝石块 = 1125 铜币
// 生效: /kubejs reload server_scripts 或重启游戏

const EMERALD_BRONZE_RATE = 125

/** 判断是否为货币大修钱币物品 */
function isNumismaticCurrencyItem(item) {
    return item != null && item instanceof $CurrencyItem
}

function isCurrencyCost(itemCost) {
    return itemCost != null && isNumismaticCurrencyItem(itemCost.item().value())
}

function isCurrencyStack(stack) {
    return stack != null && !stack.isEmpty() && isNumismaticCurrencyItem(stack.getItem())
}

function isEmeraldItem(item) {
    return item == $Items.EMERALD || item == $Items.EMERALD_BLOCK
}

function isEmeraldCost(itemCost) {
    return itemCost != null && isEmeraldItem(itemCost.item().value())
}

function isEmeraldStack(stack) {
    return stack != null && !stack.isEmpty() && isEmeraldItem(stack.getItem())
}

function emeraldValueInBronze(item, count) {
    let multiplier = (item == $Items.EMERALD_BLOCK) ? 9 : 1
    return Math.max(1, count) * multiplier * EMERALD_BRONZE_RATE
}

function remapEmeraldCost(itemCost) {
    let item = itemCost.item().value()
    if (!isEmeraldItem(item)) return itemCost
    return $CurrencyHelper.getClosestItemCost(emeraldValueInBronze(item, itemCost.count()))
}

function remapEmeraldStack(stack) {
    if (!stack || stack.isEmpty()) return stack
    let item = stack.getItem()
    if (!isEmeraldItem(item)) return stack
    return $CurrencyHelper.getClosest(emeraldValueInBronze(item, stack.getCount()))
}

/** 包装单个 ItemListing[] 中所有未包装的交易项 (跳过已包装及 NumO 原生 JSON 交易) */
function wrapListingsArray(listings) {
    if (!listings || listings.length == 0) return null
    let needsWrap = false
    for (let i = 0; i < listings.length; i++) {
        let l = listings[i]
        if (l != null && !(l instanceof $RemappingTradeWrapper) && !(l instanceof $NumOTrade)) {
            needsWrap = true
            break
        }
    }
    if (!needsWrap) return null

    let wrapped = $JavaArray.newInstance($ItemListing, listings.length)
    for (let i = 0; i < listings.length; i++) {
        let l = listings[i]
        if (l != null && !(l instanceof $RemappingTradeWrapper) && !(l instanceof $NumOTrade)) {
            wrapped[i] = $RemappingTradeWrapper.wrap(l)
        } else {
            wrapped[i] = l
        }
    }
    return wrapped
}

/** 扫描并包装 VillagerTrades.TRADES 与 WANDERING_TRADER_TRADES 中全部遗漏的绿宝石交易 */
function wrapAllVillagerTradeRegistries() {
    let wrappedCount = 0

    // 1. 流浪商人 (修复 Numismatic Overhaul onWanderingTrades 未包装 WandererTradesEvent 的问题)
    let wtMap = $VillagerTrades.WANDERING_TRADER_TRADES
    if (wtMap != null) {
        let wtIter = wtMap.int2ObjectEntrySet().iterator()
        while (wtIter.hasNext()) {
            let entry = wtIter.next()
            let orig = entry.getValue()
            let updated = wrapListingsArray(orig)
            if (updated != null) {
                try {
                    entry.setValue(updated)
                } catch (e) {
                    for (let i = 0; i < orig.length; i++) orig[i] = updated[i]
                }
                wrappedCount++
            }
        }
    }

    // 2. 所有村民职业 (兜底模组职业与重载场景)
    let profMap = $VillagerTrades.TRADES
    if (profMap != null) {
        let profIter = profMap.entrySet().iterator()
        while (profIter.hasNext()) {
            let profEntry = profIter.next()
            let levelMap = profEntry.getValue()
            if (!levelMap) continue
            let lvlIter = levelMap.int2ObjectEntrySet().iterator()
            while (lvlIter.hasNext()) {
                let lvlEntry = lvlIter.next()
                let orig = lvlEntry.getValue()
                let updated = wrapListingsArray(orig)
                if (updated != null) {
                    try {
                        lvlEntry.setValue(updated)
                    } catch (e) {
                        for (let i = 0; i < orig.length; i++) orig[i] = updated[i]
                    }
                    wrappedCount++
                }
            }
        }
    }

    return wrappedCount
}

/** 将实体身上已生成的绿宝石交易项就地转换为钱币 (保留已含钱币的原生绿宝石商品交易) */
function convertEntityEmeraldOffers(entity) {
    if (!entity || !(entity instanceof $AbstractVillager)) return false
    if (entity.type == 'graveyard:nameless_hanged') return false
    if (entity instanceof $Villager && entity.getVillagerData().getProfession() == $VillagerProfession.NONE) {
        return false
    }

    let offers = entity.getOffers()
    if (!offers || offers.isEmpty()) return false

    let changed = false
    for (let i = 0; i < offers.size(); i++) {
        let offer = offers.get(i)
        if (!offer) continue

        let costA = offer.getItemCostA()
        let optCostB = offer.getItemCostB()
        let result = offer.getResult()

        // 已使用钱币的交易不改写 (如 Numismatic Overhaul 原生: 工具匠用银币收购绿宝石、流浪商人用银币+绿宝石换钻石)
        if (isCurrencyCost(costA) || (optCostB.isPresent() && isCurrencyCost(optCostB.get())) || isCurrencyStack(result)) {
            continue
        }

        let hasEmerald = isEmeraldCost(costA)
            || (optCostB.isPresent() && isEmeraldCost(optCostB.get()))
            || isEmeraldStack(result)
        if (!hasEmerald) continue

        let newCostA = remapEmeraldCost(costA)
        let newCostB = optCostB.isPresent() ? $Optional.of(remapEmeraldCost(optCostB.get())) : $Optional.empty()
        let newResult = remapEmeraldStack(result)

        let newOffer = new $MerchantOffer(
            newCostA,
            newCostB,
            newResult,
            offer.getUses(),
            offer.getMaxUses(),
            offer.getXp(),
            offer.getPriceMultiplier(),
            offer.getDemand()
        )
        offers.set(i, newOffer)
        changed = true
    }
    return changed
}

// 服务端启动与重载完成后立即包装全局交易注册表
ServerEvents.loaded(event => {
    wrapAllVillagerTradeRegistries()
    // 延迟 1 tick 再检查一次，防止有模组在 ServerStartedEvent 末尾修改交易表
    event.server.scheduleInTicks(1, () => {
        wrapAllVillagerTradeRegistries()
    })
})

// 流浪商人生成时（含结构 NBT 流浪商人营地）立即转换，避免影响 Backpacked 扒窃战利品
// 普通村民不在生成时提前调用 getOffers()，避免区块生成阶段触发制图师结构定位
EntityEvents.spawned(event => {
    let entity = event.entity
    if (!entity || entity.type != 'minecraft:wandering_trader') return
    wrapAllVillagerTradeRegistries()
    convertEntityEmeraldOffers(entity)
})

// 玩家与任意村民 / 流浪商人交互打开交易界面前转换（覆盖全部结构 NBT/mcfunction 村民、僵尸村民治愈及旧存档已有村民）
ItemEvents.entityInteracted(event => {
    let target = event.target
    if (!target || !(target instanceof $AbstractVillager)) return
    if (event.getHand() != 'MAIN_HAND') return
    wrapAllVillagerTradeRegistries()
    convertEntityEmeraldOffers(target)
})
