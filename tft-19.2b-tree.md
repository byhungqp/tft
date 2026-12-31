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

## Stage 1

| Round | Level | Roll | Items | Pivot | Highest level seen within round |
|---|---|---|---|---|---|
| [1-1](./tft-19.2b-tree.html#1-1) | Read the XP rules before setting a leveling turn. | Save refreshes. Count free units and early unlocks. | List two holders for the first drops. | Keep a physical and a magic route open until loot or pairs favor one. | Lv 1 × 13 |
| [1-2](./tft-19.2b-tree.html#1-2) | Let the starter clear if it can survive. | Buy a cheap tank and a compatible attacker from the free shop. | Inspect the first component and keep it recoverable. | A lone starter is weak evidence for a final line. | Lv 1 × 13 |
| [1-3](./tft-19.2b-tree.html#1-3) | Use natural levels and field the best two bodies. | Keep useful pairs before unrelated singles. Skip paid refreshes. | Check whether one more drop makes an item that suits both paths. | Keep the better frontline even when the damage type is undecided. | Lv 2 × 13 |
| [1-4](./tft-19.2b-tree.html#1-4) | Prepare a fourth unit for 2-1 only if it changes combat. | Make ten by trimming filler, preserving upgrades and unlock pieces. | After the last orb, compare a flexible slam with a specific missing component. | Check the first augment against the actual pairs and traits. | Lv 3 × 13 |

## Stage 2

| Round | Level | Roll | Items | Pivot | Highest level seen within round |
|---|---|---|---|---|---|
| [2-1](./tft-19.2b-tree.html#2-1) | Buy four for a real upgrade or synergy. Stay three for income or one-cost copies. | Use the first shop. Avoid paid rolls unless an immediate hit is unusually valuable. | Slam for a winnable streak with a safe holder. Otherwise preserve options. | Choose the augment that fits the available board and its recovery cost. | Lv 3 × 9 · Lv 4 × 3 · Lv 5 × 1 |
| [2-2](./tft-19.2b-tree.html#2-2) | If the new slot is already open, fill it before paying for XP. | Keep pairs that improve the next fight. Sell a low-value single only for interest. | If a carry dies first, fix cover before adding more damage. | Keep a weak opener only if its income or reward justifies the HP cost. | Lv 3 × 7 · Lv 4 × 5 · Lv 5 × 1 |
| [2-3](./tft-19.2b-tree.html#2-3) | Read the actual fourth slot before preleveling. | Bank toward the next ten. Check for a cheap unit that reduces damage. | During combat name the best completion and one backup for the ring. | Scout competing openers and compare available item holders. | Lv 4 × 11 · Lv 5 × 2 |
| [2-4](./tft-19.2b-tree.html#2-4) | Delay XP until the pickup and automatic combinations are clear. | Check whether the carrier makes a pair before selling it. | Take the missing component for a usable item, then the flexible backup. | Change direction only if the pickup unlocks a better playable pair or holder. | Lv 4 × 11 · Lv 5 × 2 |
| [2-5](./tft-19.2b-tree.html#2-5) | Buy five if it wins relevant matchups or activates a useful trait. Keep four for one-cost reroll. | Use the new shop and save for Krugs unless the board is collapsing. | Recount the tray. Equip the pickup if it makes the planned item. | Add the strongest useful unit before forcing a vertical trait. | Lv 4 × 7 · Lv 5 × 6 |
| [2-6](./tft-19.2b-tree.html#2-6) | Buy a slot for a live streak if the unit is ready. Otherwise check natural XP. | Protect the next ten. Avoid buying a weak speculative bench before loot. | If a single component saves the streak, use a recoverable holder. | Set the recovery turn for a loss line and name the first tank upgrade. | Lv 4 × 6 · Lv 5 × 7 |
| [2-7](./tft-19.2b-tree.html#2-7) | Ensure a safe clear, then compare level six timing with reroll odds. | Keep bench room for drops. Count one-cost copies before natural XP changes odds. | Wait for the last orb and check pairs of components again. | Choose reroll only with real copies, fitting items and a workable pool. | Lv 4 × 3 · Lv 5 × 10 |

## Stage 3

| Round | Level | Roll | Items | Pivot | Highest level seen within round |
|---|---|---|---|---|---|
| [3-1](./tft-19.2b-tree.html#3-1) | Price six for tempo. A close one-cost line can roll at four before buying XP. | At four, take a short roll only if near completion. Otherwise save for five or the augment. | Use a temporary holder if a fight-saving item transfers cleanly. | Keep options compatible with the first augment and upgraded front. | Lv 5 × 11 · Lv 6 × 2 |
| [3-2](./tft-19.2b-tree.html#3-2) | Six is the first check. Seven needs two real additions if starting from five. | Roll at six for two-costs or a weak board. Save flexible free rolls for the right tier. | Compare immediate item value against the actual length of the last fight. | Scout rival tanks, carries and bench copies. Decide on the backup before spending. | Lv 5 × 1 · Lv 6 × 10 · Lv 7 × 2 |
| [3-3](./tft-19.2b-tree.html#3-3) | If ahead, compare an early seven with keeping thirty after purchases. | On a stable reroll board, spend excess over fifty. Check pool and pairs first. | Plan a carousel target for the weakest role and one fallback. | Keep a trait chase only if the next threshold is reachable before danger. | Lv 6 × 8 · Lv 7 × 5 |
| [3-4](./tft-19.2b-tree.html#3-4) | Check the cost of seven after the pickup. Avoid buying XP on the ring. | Inspect opponents’ benches before locking a contested reroll plan. | Take an immediate tank or damage completion if losing heavily. | Use the item to choose between the two strongest compatible carries. | Lv 6 × 8 · Lv 7 × 5 |
| [3-5](./tft-19.2b-tree.html#3-5) | Aim for seven with a useful addition. Stay six for a near two-cost hit. | Roll at seven for three-costs or to stop big hits. Keep a buffer for eight when safe. | Recheck the pick and slam to prevent another heavy loss or protect a streak. | Scout four-cost competition. Name the 4-1 or 4-2 tank, carry and backup. | Lv 6 × 2 · Lv 7 × 11 |
| [3-6](./tft-19.2b-tree.html#3-6) | Price eight from the live XP bar. Do not level out of favorable reroll odds by accident. | Count remaining copies and rival benches. Set the next roll floor now. | Spend loose components that change the fight if waiting costs too much HP. | If the carry pool is drying up, hold a compatible second option through Wolves. | Lv 6 × 1 · Lv 7 × 12 |
| [3-7](./tft-19.2b-tree.html#3-7) | Count XP, required purchases and the next slot after the drops. | If a contested reroll is close, roll at its best level before XP. Otherwise prepare the 4-1 shop. | Collect loot and preassign tank and carry items plus a transfer method. | Write down the primary tank, primary carry and first substitutes. Protect holders. | Lv 7 × 13 |

## Stage 4

| Round | Level | Roll | Items | Pivot | Highest level seen within round |
|---|---|---|---|---|---|
| [4-1](./tft-19.2b-tree.html#4-1) | Buy eight now for available contested four-costs or survival if you can still field the board. Wait if safe and short. | Roll for a usable tank and damage source. Stop on stability or the planned floor. | Equip the strongest working pair before risking another loss. | If contested copies remain, buy before rivals. If scarce, take a compatible substitute. | Lv 7 × 9 · Lv 8 × 4 |
| [4-2](./tft-19.2b-tree.html#4-2) | Reprice eight after the augment. Waiting to 4-5 needs safety and a specific payoff. | Count free rolls and unit purchases separately. Fill every slot before chasing upgrades. | Transfer to the final holders only when the new front and back are playable. | Use current upgrades to decide between the main line and the spare pair. | Lv 7 × 1 · Lv 8 × 12 |
| [4-3](./tft-19.2b-tree.html#4-3) | Stay at eight to fix a failing board. At seven, test the cost of delaying again. | If the win was convincing, rebuild. Otherwise roll for the role that failed. | Before carousel, identify missing damage, protection or resistance reduction. | Keep upgraded anchors through a partial swap. Check enemy upgrades again. | Lv 7 × 1 · Lv 8 × 12 |
| [4-4](./tft-19.2b-tree.html#4-4) | Save the level decision until after the carousel. | Decide whether the carrier is a useful copy before any sale. | Take the piece that fixes the last loss, or the best flexible completion if safe. | Prefer an item both possible carries can use while the final choice is open. | Lv 7 × 1 · Lv 8 × 12 |
| [4-5](./tft-19.2b-tree.html#4-5) | If still seven on a four-cost plan, use eight when affordable and playable. Keep reroll exceptions. | Spend for the missing tank or carry if the first rebuild failed. | Equip the pickup after checking ownership and any automatic combine. | Abandon an unavailable carry while the old holder can still fight. | Lv 8 × 13 |
| [4-6](./tft-19.2b-tree.html#4-6) | Buy XP toward nine only if the next slot will be affordable and the board can hold. | Save if stable. Roll now if waiting for PvE risks elimination. | Use a safe single or reposition before spending to solve a targeting problem. | Do not bench a functioning tank for an incomplete late package. | Lv 8 × 13 |
| [4-7](./tft-19.2b-tree.html#4-7) | Compare a playable nine with upgrading eight after loot. | Count pairs, duplicators and the cash needed for the new unit. | Assign every drop to a holder before buying speculative pieces. | Stage the replacement beside the current holder. Check occupied slots and active traits. | Lv 8 × 12 · Lv 9 × 1 |

## Stage 5

| Round | Level | Roll | Items | Pivot | Highest level seen within round |
|---|---|---|---|---|---|
| [5-1](./tft-19.2b-tree.html#5-1) | Nine is optional. Require a strong core and a named addition or an immediate guaranteed rescue. | If losing hard, prioritize two-star tank and carry over XP. | Check the armory against the last lost fight before selecting. | Field completed swaps before buying another carry. Keep useful utility. | Lv 8 × 11 · Lv 9 × 2 |
| [5-2](./tft-19.2b-tree.html#5-2) | Pay for nine if the unit is ready and its purchase still fits. Otherwise upgrade eight. | Roll for available pairs if one bad fight takes most remaining HP. | Choose defense for first-death problems and damage if the tank survives. | Move one upgraded piece at a time. Preserve linked traits and item coverage. | Lv 8 × 8 · Lv 9 × 5 |
| [5-3](./tft-19.2b-tree.html#5-3) | Spend on a guaranteed slot only if it changes the next matchup. | If one hit can eliminate you, use the bank for reachable upgrades now. | During combat name two finished items and their actual recipients. | If a late addition displaces a key tank, skip it unless it replaces that role. | Lv 8 × 7 · Lv 9 × 6 |
| [5-4](./tft-19.2b-tree.html#5-4) | Check whether the pickup fills an existing slot before buying XP. | Count the carrier and current pairs before selling or refreshing. | Take the most useful complete item with a free slot. Check survival and missing debuffs. | Change the recipient if the preferred holder is full or unsafe. | Lv 8 × 6 · Lv 9 × 6 |
| [5-5](./tft-19.2b-tree.html#5-5) | Check actual capacity. An extra slot can avoid a level purchase. | At low HP, buy immediate fieldable upgrades before pursuing a three-star. | Place the completed item and scout the carry’s first threat. | Move to a substitute only if it improves the fight now. Keep the board full. | Lv 8 × 4 · Lv 9 × 8 |
| [5-6](./tft-19.2b-tree.html#5-6) | Take a new slot only for an immediate answer. Avoid saving for an unreachable level. | If the estimated hit is lethal, spend for the best realistic hit before lock. | Finish items and move exposed holders out of the first spell. | Hold the working formation through a failed chase. Check opponents near elimination. | Lv 8 × 4 · Lv 9 × 7 |
| [5-7](./tft-19.2b-tree.html#5-7) | Price any ninth or tenth unit with the actual XP requirement after loot. | Plan purchases, sales, duplicators and the minimum formation before rolling. | Use the final drops to complete tank and carry slots. Plan any removers. | Check every quest requirement and its final available unit before committing. | Lv 8 × 3 · Lv 9 × 6 |

## Stage 6

| Round | Level | Roll | Items | Pivot | Highest level seen within round |
|---|---|---|---|---|---|
| [6-1](./tft-19.2b-tree.html#6-1) | Ten requires a real breakpoint or quest. At eight or nine, buy a ready addition if it beats rolling. | Use the last bank for a reachable result when a loss would end the game. | Equip first, then scout the likely final opponents and change sides if needed. | Keep the current board unless the full quest or replacement is ready. | Lv 8 × 2 · Lv 9 × 6 · Lv 10 × 1 |
| [6-2](./tft-19.2b-tree.html#6-2) | Avoid XP without a specific unit and time to place it. | Count copies and sale values. Stop early enough to rebuild before lock. | Check the carry’s last safe position and any needed transfer. | Do not sell away the front for a chase that fails on a missed shop. | Lv 8 × 1 · Lv 9 × 4 |
| [6-3](./tft-19.2b-tree.html#6-3) | Only buy a level with an immediately playable counter. | Inspect the opposing board before acting on a tempting duplicate shop. | Name two finished-item targets during combat if the next symbol is a carousel. | Keep the best upgraded front and change the threatened angle first. | Lv 9 × 3 |
| [6-4](./tft-19.2b-tree.html#6-4) | Wait until the pickup is known. | Keep space for the carrier if it completes an upgrade. | If the tank dies first, take effective defense. If the carry is dived, cover that unit. | Move the item to a free slot without breaking the main synergy. | Lv 9 × 1 |
| [6-5](./tft-19.2b-tree.html#6-5) | Buy XP only for an affordable, fieldable unit. | Preserve bench room and count exact copies and duplicators. Keep a fallback board. | Line up the remover, final recipient and replacement front. | Abort if the upgrade cannot be finished and deployed before lock. | Lv 9 × 1 |
| [6-6](./tft-19.2b-tree.html#6-6) | An extra level matters only if it changes this fight. | Finish a guaranteed upgrade first. Use spare gold while leaving time to position. | Recover items, complete the upgrade, then re-equip and cover the carry. | If the chase fails, field the strongest complete board and make the last side swap. | Lv 9 × 1 |

## Replay evidence by round

G means Greed, T means title and Y means YBY1. The number is the game in that recording. Links open the first checkpoint of the round. Expand a player on the interactive page for the rest.

- **1-1** · 13 views from 12 matches · [Y2](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=2934s) — Janna lowered XP requirements. [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=6454s) — Akali changed the first augment.

- **1-2** · 13 views from 12 matches · [T3](https://www.twitch.tv/videos/2962920128?t=1h49m27s) — Rod appeared with two reserves. [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=5296s) — Opened with one K/DA unit.

- **1-3** · 13 views from 12 matches · [G2](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=3006s) — Matching melee units played together. [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=396s) — Kept caster options open.

- **1-4** · 13 views from 12 matches · [T2](https://www.twitch.tv/videos/2962920128?t=0h56m47s) — Had the K/DA emblem and ten gold. [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=5376s) — Held eight reserves at zero.

- **2-1** · 13 views from 12 matches · [T5](https://www.twitch.tv/videos/2962920128?t=3h26m7s) — Went from three to five with Heartsteel. [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=470s) — Took missing-HP scaling.

- **2-2** · 13 views from 12 matches · [G2](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=3141s) — Recovered to ten. [T1](https://www.twitch.tv/videos/2962920128?t=0h17m39s) — Held twenty at three.

- **2-3** · 13 views from 12 matches · [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=640s) — Reached thirty with an empty board and a scaling augment. [T1](https://www.twitch.tv/videos/2962920128?t=0h19m39s) — Fielded four at 27.

- **2-4** · 13 views from 12 matches · [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=695s) — Checked Bow, Tear and Rod. [G4](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=7566s) — Inspected Jax without a confirmed pickup.

- **2-5** · 13 views from 12 matches · [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=5696s) — Reached five with three Hyperpop. [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=6849s) — Held 32 with three of four fielded.

- **2-6** · 13 views from 12 matches · [T3](https://www.twitch.tv/videos/2962920128?t=1h56m47s) — Added another frontliner at five. [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=805s) — Reached fifty on a loss streak.

- **2-7** · 13 views from 12 matches · [G5](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=9991s) — Had 45 gold at five. [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=7014s) — Cleared at four with three Rock.

- **3-1** · 13 views from 12 matches · [G4](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=7806s) — Already had six at fifty. [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=5881s) — Won at five before jumping to seven.

- **3-2** · 13 views from 12 matches · [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=5946s) — Jumped from five to seven. [T4](https://www.twitch.tv/videos/2962920128?t=2h51m37s) — Stayed five with 81 after Investment Strategy+.

- **3-3** · 13 views from 12 matches · [G4](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=7951s) — Reached seven Ionic Spark. [G5](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=10190s) — Bought XP while trimming reserves.

- **3-4** · 13 views from 12 matches · [G5](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=10265s) and [T2](https://www.twitch.tv/videos/2962920128?t=1h11m37s) — Entered at 42 HP after eight losses. [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=7294s) — Had 40.

- **3-5** · 13 views from 12 matches · [G5](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=10305s) and [T2](https://www.twitch.tv/videos/2962920128?t=1h12m27s) — Won from 42 HP. [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=7334s) — Stayed six and lost again.

- **3-6** · 13 views from 12 matches · [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=7424s) — Fell to 21 HP on a tenth loss. [G4](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=8131s) — Lost its first fight after nine wins.

- **3-7** · 13 views from 12 matches · [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=7504s) — Reached 85 at 21 HP. [G2](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=3901s) — Invested XP while keeping over fifty.

- **4-1** · 13 views from 12 matches · [T2](https://www.twitch.tv/videos/2962920128?t=1h15m27s) — Rebuilt at eight with 33 HP. [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=1239s) — Stayed seven for the 85-gold unlock.

- **4-2** · 13 views from 12 matches · [G2](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=4001s) and [T4](https://www.twitch.tv/videos/2962920128?t=2h58m57s) — Were eight at 39 HP. [T1](https://www.twitch.tv/videos/2962920128?t=0h32m49s) — Still needed 32 XP at the same HP.

- **4-3** · 13 views from 12 matches · [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=1429s) — Lost twelve after the rebuild. [T1](https://www.twitch.tv/videos/2962920128?t=0h34m9s) — Won without another large spend.

- **4-4** · 13 views from 12 matches · [Y2](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=4169s) — One unit led damage by a wide margin. [T4](https://www.twitch.tv/videos/2962920128?t=3h1m37s) — Scouted four Bodyguard.

- **4-5** · 13 views from 12 matches · [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=1606s) — Reached eight and one gold yet lost fourteen. [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=6616s) — Put XP toward nine.

- **4-6** · 13 views from 12 matches · [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=6701s) — Held 50 gold while two XP short of level nine and lost 13 HP. [T2](https://www.twitch.tv/videos/2962920128?t=1h21m47s) — Won with 22.

- **4-7** · 13 views from 12 matches · [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=6766s) — Reached nine with a full bench. [T2](https://www.twitch.tv/videos/2962920128?t=1h22m37s) — Showed the K/DA emblem on Yuumi.

- **5-1** · 13 views from 12 matches · [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=6796s) — Lost fifteen during a transition at nine. [T2](https://www.twitch.tv/videos/2962920128?t=1h23m27s) — Reached nine on a streak.

- **5-2** · 13 views from 12 matches · [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=1814s) — Had 63 gold, 48 XP to buy and three free rolls. [Y2](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=4479s) — Lost sixteen from nineteen HP.

- **5-3** · 13 views from 12 matches · [Y2](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=4529s) — Fought with three HP and seven gold before finishing eighth. [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=6961s) — Lost a sixth straight fight.

- **5-4** · 12 views from 11 matches · [T2](https://www.twitch.tv/videos/2962920128?t=1h26m27s) — Reached the ring on six HP. [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=2004s) — Compared damage sources.

- **5-5** · 12 views from 11 matches · [G5](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=11235s) — Fielded nine at level eight. [G3](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=7061s) — Could not afford two Jhins and finished fifth.

- **5-6** · 11 views from 10 matches · [T3](https://www.twitch.tv/videos/2962920128?t=2h19m27s) and [Y3](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=8274s) — Exited in the same lobby. [T2](https://www.twitch.tv/videos/2962920128?t=1h28m27s) — Survived at six HP.

- **5-7** · 9 views from 9 matches · [G4](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=9046s) — Moved from seven to nine Ionic Spark at ten HP. [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=2156s) — Considered nine at five.

- **6-1** · 9 views from 9 matches · [G4](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=9086s) — Won at ten Ionic Spark. [T5](https://www.twitch.tv/videos/2962920128?t=3h55m57s) — Finished third at eight. [T4](https://www.twitch.tv/videos/2962920128?t=3h12m17s) — Went out fourth at nine.

- **6-2** · 5 views from 5 matches · [G5](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=11515s) — Fell to three deployed. [Y1](https://www.youtube.com/watch?v=iO5i7Mjlo54&t=2261s) — Repositioned at five HP.

- **6-3** · 3 views from 3 matches · [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=2407s) — Lost fifteen after the prior thirteen. [T2](https://www.twitch.tv/videos/2962920128?t=1h32m37s) — Went out third.

- **6-4** · 1 view from 1 match · [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=2472s) — Entered at 28 HP after two losses. Only this view reached the ring.

- **6-5** · 1 view from 1 match · [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=2497s) — Lost sixteen and had twelve HP remaining.

- **6-6** · 1 view from 1 match · [G1](https://www.youtube.com/watch?v=HEXm5VQT2sA&t=2567s) — Completed Yorick three-star and won at twelve HP.
