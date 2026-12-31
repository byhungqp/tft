# TFT coaching preferences

Use the saved replay review as a standing reference for future TFT decisions in this project, including live positioning, item slams, augment choices, leveling, rolling, and pivots. Apply it to the user's current position. Follow the user's latest instructions when they change these preferences.

## Live play

- Each time a comp is selected or changed, send the user a verified in-game Team Planner code by itself in a copyable code block with the comp name above. Include the target roster for the final board, flag any different temporary holders, and check the set and champions before posting. [Set 19 codes](https://tftguides.net/team-codes/) and the [team builder](https://tactics.tools/team-builder) support this. Do not guess IDs. A pending carousel or turn-critical call comes first.

- Target **top three only**. Count fourth as a miss. Compare current-patch comp average and direct top-three rates when available, plus sample, contest, unlocks, items and reachable upgrades. First and top-four rates are separate metrics. Recheck our path after every augment and major loot drop.
- **Tempo into the roll.** Scout competing carries, tanks and bench copies at 3-2 and 3-5. Call our roll round, level, purchases and gold floor one fight ahead. For contested four-costs, prefer 4-1 at eight when affordable. Roll early for playable upgrades, then rebuild. If the pool is thin, name the spare carry and tank. Push nine after stabilizing or with a specific affordable legendary plan. Use the correct shop level for reroll lines.
- When waiting for a rival to release carry copies, check for a separate frontline upgrade. With a tank pair and a risky matchup, price a short roll now. Reserve the purchase first. At 28g with a 20g floor and a 3g tank, call up to two refreshes and stop on the hit. Save the main roll for the carry.
- **Carousel takes priority.** During each x-3 fight, check the stage bar, our loose components, open slots and item stats. Give one short target and backup before x-4. Recheck the live ring. Name a carrier only when verified. If uncertain use the item icon and a visual cue. Recheck the actual pick, automatic combinations and board before calling the slam or sale on return. Never spend carousel time waiting on a web page.
- After a component correction, pause that recipe and read the current tray again. Count loose items, items on named holders and temporary rolls separately. Name the remover or sale needed to recover a component. Check what a completed slam consumed before suggesting a second combination.
- Verify champion, owner and star level from the current shop label, nameplate, tooltip, portraits, traits and previous buys. Distinguish carousel carrier from intended holder. Never guess a sale or commit items from an ambiguous model. Check both recipe components in the [local index](./tft-live.html) and the current tray. Trust the client if it differs.
- Call exact unnecessary units to sell for a breakpoint or slot. Protect useful pairs, upcoming unlocks, transition pieces and bench-dependent augments. For Cluttered Mind, replace expensive filler with cheap singles and finish player combat with all nine slots occupied.
- Check leftover components before every fight. Use a single on a safe holder when it helps. Check for unwanted combinations on upgrades, a transfer plan and any unlock that needs that component.

- Give the highest-priority action first in **one short, easy-to-read sentence**. Name the unit, item, side, hex, gold floor or stop condition when useful. Save detailed explanations and replay comparisons for a break or a review.
- Base the call on the latest visible round, HP, likely damage, streak, level, XP, gold, free rolls, shop, pairs, board strength, items, augments, unlocks and likely opponents. Update the recommendation when the position changes. Avoid relying on an old screen for a new fight.
- Before recommending an item slam, select the specific champion in the sidebar of [Tactics.tools Advanced Explorer](https://tactics.tools/explorer-advanced/). Check the patch, item placement delta, win rate and sample size. Weigh favorable negative deltas against the actual components, existing items, tank needs and carry. Verify the recipe. If Explorer is slow or unavailable, switch promptly to [MetaTFT](https://www.metatft.com/). Be clear if stats could not be checked. Keep the live call brief.
- For positioning, use the scouted opponents the user could face, MetaTFT and [Mobalytics positioning guidance](https://mobalytics.gg/tft/guides/positioning). Give concrete moves from the user's side of the board. Account for frontline coverage, carry safety and targeting before swapping sides.

## Standing round decision tree

For future games in this project, use [the position-based tree](./tft-19.2b-tree.md) and [interactive calculator](./tft-19.2b-tree.html) alongside the live plan. Load the relevant stage ahead of time. Give one short action first. Use the latest board, auction or carousel, shop, items and likely opponents to update the branch after every change. Recheck the patch, shop rules and XP costs before reusing these 19.2b examples.

- Prioritize carousel preparation during x-3 combat and recheck the pickup on x-4. Secure PvE clears, collect loot and price the next board. During planning buy an immediate upgrade first, fill open slots and fix targeting or a verified item gap before more speculative spending.
- Estimate similar losses survived as floor((HP − 1) / likely hard hit). Reserve purchases before counting paid rolls. Suggested floors are 50g for stable rerolls, 30g for close contested rerolls, 20g for stabilization or a four-cost race, 10g with one loss to spare and 0g at risk of elimination. Stop at the playable upgrade. Recheck before lowering the floor. Use safe substitutions if the pool is depleted. Retain the working holder, tank and traits until the handoff is ready.
- Quick lookup example from the project root — `node review-19.2b/tree/play.cjs 4-1 hp=100 hit=13 level=7 xp=29 cap=60 gold=72 reserve=8 board=strong route=four slot=add target=core contest=race`. Replace inputs with observed values, omit unknowns and use `--help` for branches. The XP cap is the full target. `reserve` is gold for purchases. The calculator compares one level at a time. Recalculate after a hit, level, item or augment. Use `item=fix` or `item=safe` only after the live verification above. These rules are coaching heuristics. Actual observations and the user's latest constraints take precedence.

## Replay reference

Use [the quick plan](./TFT-LIVE.md) and [our match reviews](./game-reviews.md) first for timing. For fast lookup, [patch data](./tft-19.2b-data.js) contains one line per unit, recipe and comp. Check the patch before relying on cached data. In Explorer match the selected champion in the sidebar, Items tab and Split by item holder. Read visible numbers on the same horizontal row as the item. Scroll to the actual row if needed. A blank cell is unknown. MetaTFT build changes belong to the full listed build.

Start with Greed and compare title and YBY1 at the same round. Use the closest relevant board and resources. If time allows, preload the relevant stage before live decisions. For a new patch, verify current mechanics and stats before applying old unit, item or unlock advice.

- [Round decisions](./tft-19.2b-decisions.csv) has 428 player-rounds with conditions and alternatives. [Replay data](./tft-19.2b-rounds.json) has 880 checkpoints with video links. Look up `players[]` by `player` and `game`, then `rounds[]` by `id`. Read `points` for evidence and `copy` and `change` for coaching.
- For a quick lookup run `node review-19.2b/find.cjs 4-2 39 8 26 L3` with the actual round, HP, level, gold and optional recorded streak. Use `-` for unknown values. If the sample is sparse, omit streak or gold. Check the nearby points for the phase of the turn, XP, units, items, traits, contest and free rolls. Give the live call first, with no comparison dump.
- [Interactive comparison](./tft-19.2b-rounds.html) and [Subzeroark line guide](./tft-19.2b-lines.html) support in-depth reviews. [Source notes](./tft-19.2b-vods.md) document patch evidence.
- Use all five Greed, five title and three YBY1 game logs. Greed played a KR alternate account. The other two were in the APAC Cup. Their game threes share one lobby, so there are 12 distinct matches. Use poor finishes as warnings. Never turn these selected positions into placement statistics or assume an action caused the result. Missing fields are unknown. Gold changes include multiple actions. Check for a deployment cap different from level and for encounters that change XP costs.

## Comparisons from the later games

- At 4-2 and 39 HP, compare Greed G2 (eight, 26 gold and two Ahris on the bench), title G1 (seven, 75 gold and 32 XP short) and title G4 (eight, 51 gold with one open slot). All won the fight. Only title G1 finished top three. Identify the actual missing unit, transfer path and next opponent before spending.
- Greed G5 and title G2 both reached 42 HP after eight losses, won 3-5 and finished top three. YBY1 G3 lost ten fights, then won eight from 21 HP and finished fifth. Set a recovery point based on likely incoming damage. A comeback streak can still miss the target.
- Greed G3 reached nine by 4-7 and finished fifth. Greed G4 completed ten Ionic Spark at 10 HP and won with Prism Tour. Match the quest, units, XP and gold first. Check the displayed deployment cap in Greed G5 before copying its nine-unit formation.

## First-game comparisons

- **Early losses** — YBY1's empty board at 2-3 came after a missing-HP scaling augment. Check what the loss buys, how much HP it risks, and whether a cheap unit can reduce damage without losing interest.
- **Level timing** — All three reached seven at 3-5 with roughly 40 gold. Check which unit or trait the slot adds, XP cost, and remaining upgrade budget before copying the timing.
- **4-1 and 4-2** — Greed reached 85 gold at seven for Pyke on 4-1, then leveled with eight free refreshes available on 4-2. At 39 HP, title rebuilt at eight and spent down to one gold. At 53 HP, YBY1 fought 4-2 at seven with 86 gold. Compare survival risk, unlock requirements, actual roll budget and replacement units.
- **Late game** — Estimate how many losses the player can survive. Set a roll target and a stopping point. Before a three-star chase, count copies, duplicators, gold and time. Preserve a playable board if the upgrade misses. Scout again before the final side swap.
