# TFT 19.2b • Round decision tree

[Interactive calls](./tft-19.2b-tree.html) · [Full round evidence](./tft-19.2b-rounds.html) · [Live guide and XP rules](./TFT-LIVE.md) · [Our match reviews](./game-reviews.md)

**Goal — finish first, second or third.** Give one short action first. Name the unit, item, spending limit or condition that ends the action. Read the current shop, XP, items and opponent before using an example. Use this tree again after buying, leveling, picking an augment, receiving loot or seeing a new opponent.

## Choose a branch in order

1. **Is the timer live?** During x-3 combat prepare one carousel choice and a backup. On x-4 check the ring and take the best usable option. Check the actual pickup, holder and combinations before calling a sale. In PvE, secure the clear, collect drops and plan purchases. In other combats scout for the next turn. Use the remaining steps in planning.
2. **How many losses fit?** Estimate a hard plausible hit from recent damage and upcoming opponents. Similar losses survived = floor((HP − 1) / hit). Zero means the next comparable hit is lethal. One means stabilize this turn if the matchup is dangerous. With two or more, keep a streak or a reachable reward only if the board can limit damage. Never infer safety from a win streak alone.
3. **Can we improve without rolling?** Buy a known upgrade in the shop. Fill open deployment slots, fix carry exposure and complete a verified fight-changing item. If a stronger replacement is ready, field it and check trait links and the item transfer before selling the old holder. Recalculate after each move.
4. **Are copies available?** Count own copies, rivals’ boards and benches, unlocks and duplicators. If the pool cannot reasonably supply the hit, stop that chase. Buy an item-compatible substitute and a replacement tank. Keep the working board until the new one can fight. If contested copies still exist, consider rolling first at the right level.
5. **Does XP buy more power than the next shop?** Use the actual cap and XP bar. Gold cost = 4 × ceil((target − current XP) / 4). Subtract it and reserve the cost of units before counting refreshes. If the slot is already open, fill it. If the next slot is weak and no odds breakpoint is useful, wait. Only spend for a quest if the unit and all requirements are ready.
6. **Which shop?** For one-cost reroll, consider a short roll at four on 3-1 if close, usually finish at five. For two-costs use six and for three-costs seven. Buy XP after the hit or a deliberate exit. For a four-cost core aim for eight around 4-1 if contested or pressured, otherwise check 4-2. Delay to 4-5 only for a concrete payoff with enough HP. Prefer nine for legendaries when stable. If dying, take immediate upgrades at the current level when leveling would leave no board.
7. **When to stop?** Stop on the target upgrade, a functioning frontline and carry, or the floor, whichever arrives first. Reassess whether the next loss is lethal before lowering the floor. Maximum paid rolls = max(0, floor((gold − planned XP cost − reserved purchases − floor) / 2)). Use applicable free rolls first when rolling. Buy visible upgrades before refreshing. If free rolls are missing, the calculator counts none.
8. **After the fight** update HP, opponent strength, first death, casts, available copies and current shop. If the carry died early, change its protection. If the tank died before a cast, prioritize defense. If the tank survived without kills, check mana, damage, Sunder or Shred and Wound. Recheck the route after every major change.

### Suggested spending limits

These are adjustable coaching defaults from the live guide and our match reviews. The VODs do not establish optimal thresholds. The floor is for gold remaining **after** planned unit purchases. If already below it, skip paid refreshes until the situation changes or deliberately lower the limit.

| Position | Working floor | Change the call when |
|---|---:|---|
| Stable, rolling for a target at good odds | 50g | Stop on the upgrade. Save if the current board already wins. |
| Contested reroll, close to finishing and safe | 30g | Recount the pool after each purchase. Exit if the copies disappear. |
| Missing four-cost core at eight, losing heavily, or racing competitors | 20g | Stop when the board works. If the next fight is dangerous, reassess the floor. |
| One similar loss to spare | 10g | Take the hit you can buy. Lower the floor if the scouted hit is lethal. |
| Next similar loss eliminates us | 0g | Buy immediate strength. Leave time to deploy, transfer and position. |

### Item gate

Check the exact recipient, free slot, components, cost of taking them off a holder, forced combinations on upgrades and any unlock or itemless condition. Verify the recipe in the client and [local index](./tft-live.html). Check the selected holder’s current patch, placement delta, win rate and sample in [Advanced Explorer](https://tactics.tools/explorer-advanced/) or [MetaTFT](https://www.metatft.com/). State if unavailable. A flexible slam is valuable when it protects a streak or saves HP. If it changes no fight, wait for the next drop. Equip a single only on a safe, recoverable holder. The offline tool cannot see a live tray or verify current stats.

### Position checks to remember

- **4-1, level seven, 72g, 29/60 XP.** Eight costs 32g. Reserving 8g to buy units and protecting 20g permits six paid refreshes. Race a contested, available four-cost pair. If the pool is exhausted, fund the backup first. This example comes from our ranked notebook.
- **4-2, 39 HP.** Greed G2 and title G4 were eight with 26g and 51g. title G1 still needed 32g for XP from 75g. Each won the round. Only title G1 finished top three. Compare their actual purchase budgets before copying the spend.
- **5-2.** Greed G1 could pay 48g from 63g and still had three free refreshes. YBY1 G2 fought at eight with 19 HP and 19g and fell to three HP. Check a reachable upgrade before banking for nine.
- **6-1.** Greed G4 completed ten Ionic Spark at ten HP. title G5 stayed eight and placed third. A verified quest and ready unit justify a different level decision.

## Reading the evidence

All 13 player views cover 12 distinct matches, 428 player-rounds and 880 selected checks. title G3 and YBY1 G3 share a lobby. A level count uses the highest visible level for each player in that round. It cannot show exactly when XP was purchased. The conditional calls combine these observations with our [live coaching rules](./TFT-LIVE.md) and personal reviews. They are not win probabilities. The last three rounds each have just Greed G1. After 6-6 use the survival, item and opponent checks with the actual stage bar. Recheck the patch before carrying mechanics forward.
