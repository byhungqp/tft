'use strict'
// Each numbered line is one player-round. The last two fields can override
// either half of a shared coaching prompt when the position needs a specific call.
const patterns={
 start:['Use the encounter and first drops to shortlist two playable openings.', 'Discard a plan if its required component, unlock or unit never appears.'],
 hold:['Keep the pair if completing it would change the next board or unlock a unit.', 'Sell an unrelated single first if you can reach the next ten.'],
 item:['Check whether the holder can use the item for several fights and how it will move to the final carry.', 'Keep the component loose if it blocks a required recipe or unlock.'],
 scan:['Compare likely opponents’ strongest side, equipped units and active traits before moving.', 'A board you cannot face is useful for checking contest, but should not determine your side.'],
 bank:['Keep the interest breakpoint if losing one more fight is affordable and upgrades are distant.', 'Break interest for a playable upgrade that changes the expected fight. Protect key pairs.'],
 loss:['Estimate the next loss and the cost of the eventual rebuild before extending the streak.', 'If a bad pairing leaves no second chance, add a cheap unit that can kill an enemy now.'],
 win:['Protect a live streak when a cheap addition improves the matchup against another strong board.', 'If the best opponent still wins easily, keep the next interest breakpoint.'],
 level:['Name the unit for the new slot and price the XP plus any required shop purchases.', 'Wait for natural XP if the slot adds only a weak unit and your current board can hold.'],
 xp:['Check the actual XP bar, passive gains and next shop before preleveling.', 'Stop if buying XP strands a useful pair or costs a needed interest breakpoint.'],
 comp:['Rank the two components that finish an immediately usable item and assign each a holder.', 'If both go early, take a flexible component or a unit that completes a pair.'],
 full:['Pick the item that fixes the last lost fight and identify a holder before moving.', 'If your best holder is full, check a second carry or a tank that can use the effect.'],
 neutral:['Collect the drops, count open bench slots and price the next level before buying speculative units.', 'Keep enough strength to clear the camp and enough room for loot. Recheck recipes after the last drop.'],
 aug:['Compare what each offer changes by the next fight, including the gold needed to use it.', 'Take immediate strength when a scaling reward would arrive after your likely elimination.'],
 quest:['Count actual progress, remaining unique pieces and the time before your next dangerous fight.', 'Play the strongest partial board if the reward is still several steps away.'],
 pivot:['Keep the old holder until the replacement, its protection and an item transfer are ready.', 'If the new carry misses, field the upgraded bridge and buy compatible units first.'],
 roll:['Prioritize a functioning tank, damage dealer and full formation. Stop once you can beat likely opponents.', 'If the board still loses heavily, spend below the planned floor on playable upgrades.'],
 side:['Move the main tank onto the expected pressure and put the carry where it gets the longest safe attack window.', 'Reverse the move if scouting changes. Leave a bait unit for threats to the far corner.'],
 spread:['Separate valuable targets when one spell or dive can reach both. Give each side a blocker.', 'Group around protection or a buff if the enemy has little area damage.'],
 rebuild:['Rebuild interest after a convincing win when the next opponent poses similar pressure.', 'A narrow win or a large enemy upgrade calls for another check before saving.'],
 pair:['Count owned copies, available bench spaces, contest and the gold needed to buy the upgrade.', 'Release an expensive second copy if the upgrade is remote and it delays an immediate improvement.'],
 danger:['Compare current HP with recent damage. Spend on the strongest reachable upgrade before the next fight can eliminate you.', 'Skip long chases. Leave time to fill the board, place loose items and scout the final side.'],
 final:['Check the last likely enemy, assign every usable item and make the last swap before lock.', 'Keep a complete formation if the final roll misses. Preserve a top-three finish over a speculative chase.']
}
const rounds={
greed2:`
11 start Keep Yorick in the planner
12 quest Check Sona and Ezreal requirements
13 hold Two matching melee starters
14 hold Two Bodyguard and five reserves
21 aug Take the XP offer over Birthday Present|Value the extra XP only if it advances a useful level and leaves money to fill it.
22 bank Restore a full combat board at ten
23 bank Clear the bench for twenty
24 comp Cloak or Belt in reach
25 level Add a fifth slot and check the Swain pair
26 win Push toward thirty without losing the streak
27 neutral Sword and Belt with forty gold
31 bank Fight at five with 48|Keep the next interest point if the two active frontline traits can limit damage.|A ten-HP loss here makes the next level worth repricing immediately.
32 aug Weigh survival against damage at six
33 item Check K’Sante’s defenses
34 comp Reassess the three right-side shooters
35 level Four Bodyguards and three Swiftstrikers at seven
36 scan Price another loss into the 313/350 board
37 xp Invest XP while staying above fifty
41 pivot Keep Ahri through the next XP purchase|Hold Ahri when she has compatible items and a place on the level-eight board.|At 50 HP an eleven-point loss still hurts. Stop preleveling if you cannot afford the next transition.
42 roll Rebuild at 39 HP around Ahri and Yuumi|Keep the Ahri pair, restore all eight slots and equip the tank and damage dealers before spending the last six gold.|If three K/DA costs too many upgraded units, keep the stronger frontline while looking for replacements.
43 rebuild Check whether the first win is repeatable
44 comp Check whether Tear finishes a carry item
45 side Protect both carries behind five frontliners
46 side Move the damage pair left after losing eight
47 neutral Clear bench space with no bank
51 item Check the component choice against Leona’s needs
52 rebuild Protect twenty with the carries right
53 scan Inspect the nearly complete Hyperpop tracker
54 full Replace the lost fight’s missing defense or damage
55 level Reach nine with no gold left|Only spend the last gold on nine if the ninth unit is already available and immediately useful.|At 18 HP a repeat of the previous 13 damage leaves five. Roll at eight if a critical pair matters more.
56 danger Set Ahri’s corner at five HP
57 pair Recount Yuumi copies after loot
61 final Check the right-side stack at five HP|Leave the right cluster together only if it can survive first contact and the opening spell.|Three rivals remained. A fourth-place finish misses the target even after surviving 5-6.
`,
greed3:`
11 start Scout the opening encounter
12 start Keep the lone K/DA opener flexible
13 hold Price both early pairs
14 hold Sort eight reserves before the first augment
21 win Convert the bench into a two-star and level four
22 quest Watch the first Hyperpop threshold
23 bank Protect ten on three wins
24 comp Prepare a fallback for late pick priority
25 level Add a third Hyperpop at five
26 quest Check 45/50 before dropping a trait unit
27 scan Inspect the two right-side shooters
31 win Preserve the left damage group at five
32 level Jump from five to seven during the streak|Use a windfall to field three Beach Pop and four Protector if both slots have immediate value.|Here the bank moved from 63 to 25. If only one slot is useful, stop at six.
33 pivot Complete five Beach Pop before teleport
34 scan Compare split corners at full HP
35 bank Test the five Beach Pop board at 51
36 hold Check the Syndra pickup against fifty
37 side Mirror the instrument group
41 quest Check the Cheat Code sequence at 75–85 gold|Plan the order of buys, XP and sales around the visible objective while the board is winning.|Do not sell the current tank for a counter if the next matchup is dangerous.
42 aug Convert Money Monsoon into eight slots|Price the extra income against immediate combat strength while entering at 91 HP.|Use the gold to complete a real upgrade if the new level alone fails to stabilize.
43 pivot Compare Jazz with the Nasus and K’Sante plan
44 comp Tear or Rod after the first stage-four loss
45 xp Move within reach of nine while protecting fifty
46 bank Wait two XP short of nine|Waiting works when the next fight is cheap enough and natural XP saves a purchase.|This fight cost 13 HP. Spend earlier if the extra unit would prevent comparable damage.
47 neutral Sort a full bench at nine
51 pivot Hold the damage group during the Mel transition
52 pivot Rebuild around Heartsteel and Manager|Swap only when the new tanks buy enough time for the itemized units to cast.|Falling from 42 to 25 HP leaves little time to test another incomplete board.
53 danger Check the augment panel after six losses
54 full Protect the main tank at eleven HP
55 final Two Jhins outside the current budget|With only three gold, count safe bench sales before considering either copy.|Six preceding losses and fifth place make this a warning about delayed upgrades, even after a perfect opener.
`,
greed4:`
11 start Compare Nasus and Kayle paths
12 quest List the available trait enablers
13 hold Keep the matching pair on the left
14 bank Keep ten with Belt and Vest
21 quest Commit to the Ionic Spark Prism Tour|Check the early three-piece start, two Protectors and available quest holders before committing.|If unique signatures are unlikely, take the offer with a stronger immediate board.
22 win Retain the spread after the first win
23 level Add a second shooter at five
24 comp Inspect Jax and the available components
25 item Use Belt on the central front
26 quest Check quest progress at thirty
27 neutral Keep the matching ranged pair through Krugs
31 pivot Trade K’Sante for a fourth Ionic unit
32 aug Combine the resistance offer with an early seven
33 quest Check the jump from four to seven Ionic
34 comp Preserve the left group’s next recipe
35 win Protect seven Ionic with spaced tanks
36 side Center the tank before the streak breaks
37 scan Check True Damage after nine wins
41 xp Price XP while holding two pairs
42 level Add Bodyguard and Protector at eight
43 roll Rebuild cash after reaching five gold
44 comp Track the Tear option
45 pair Compare the two reserve pairs with another refresh
46 pair Check Jinx against the left bench pair
47 item Place the loose item after loot
51 aug Recheck quest progress after losing eighteen
52 bank Hold 52 at eight through another fight|Bank only if a reachable quest or level payoff is worth the likely loss.|The next fight cost 16. Reduce exposure if the following fight could already be lethal.
53 xp Buy sixteen XP after two losses
54 full Use the carousel to cover the next two fights
55 level Add the ninth slot with seven Ionic
56 quest Nine signatures still leave work to do|Read both quest conditions and identify the last unique piece before committing further gold.|At 10 HP after this fight, do not assume a partial quest will pay out in time.
57 quest Deploy nine Ionic before leaving PvE|Count the last unit, XP, bench sales and reward before spending. The bank reached 54 here.|If the tenth unit is missing, preserve a combat-ready nine and spend for survival.
61 final Complete ten Ionic at ten HP|Take ten when the full trait can actually be fielded before lock and the carry still has cover.|This first required the Prism Tour setup. Without it, spending toward ten after five losses is especially risky.
`,
greed5:`
11 start Plan around Nunu’s late prismatic
12 hold Check the lone reserve
13 scan Count the opposing pair on the blue arena
14 hold Start from two Heartsteel
21 aug Weigh the itemless option against free units
22 loss Keep three while picking up cheap holds
23 bank Reach twenty at four
24 comp Prepare the first useful component pairing
25 scan Check the compact enemy corner
26 bank Price the sixth reserve near forty
27 neutral Split the board for Krugs
31 hold Clear space on a full bench at 55
32 level Add a sixth unit and preserve fifty
33 xp Convert reserves into twenty XP
34 comp Choose for an immediate recovery after eight losses
35 pivot Break the streak at seven and check Mel
36 spread Separate the two loaded units
37 pair Hold the Alistar upgrade through PvE
41 loss Weigh 93 gold against 42 HP|Price the next prismatic and the cost of eight while three Heartsteel remain active.|Losing another nine put Greed at 33. Stabilize sooner if a similar hit would leave only one fight.
42 roll Complete the Alistar transition at eight|Protect the Alistar pair, field a real backline and spend for the tank upgrade while the board is weak.|Once the carry can fire safely, stop paying for speculative replacements. The 93-to-three change spans several actions.
43 rebuild Check the two-star, three-item Alistar
44 comp Check the Sword option for a real holder
45 item Check Aurora’s spell before changing her support
46 side Shift Alistar after losing nine
47 neutral Check Mel and collect the orb
51 roll Compare the empty bench with the next upgrade
52 scan Inspect Renekton’s Radiant Hand of Justice
53 rebuild Preserve twenty after four wins
54 full Check the central trio’s weakest matchup
55 level Use the extra deployment slot at eight|Read the cap before buying XP. Here nine units fit at level eight and Alistar could anchor the left.|Without an extra slot, compare the cost of nine with rolling for upgrades at eight.
56 side Protect Mel while shifting the other shooters
57 pair Count the Bard pair and extra Alistar
61 pair Compare the matching carries with the full board
62 final Six deployed, then three near lock|Only sell down when the final upgrade, item handoff and replacement formation fit the remaining time.|The board was down to three at one second. A two-star animation did not prevent elimination.
`,
title2:`
11 start Identify the free emblem
12 quest Check K/DA templates and Tear
13 hold Keep the melee starters together
14 bank Preserve ten with the emblem available
21 bank Field three after reaching twenty|Hold the threshold when the third body is already affordable. The pause adds no combat rounds.
22 loss Count health traded for three K/DA
23 bank Put the emblem on Qiyana and reach thirty|Check the transfer plan before making Qiyana the temporary emblem holder.
24 scan Check the two LILBEATS shooters
25 quest Combine True Damage and K/DA
26 quest Recheck the 26/30 tracker with 43 gold
27 neutral Enter Krugs on fifty
31 scan Check the green arena’s bench
32 aug Compare combat power with the income option
33 level Field five K/DA and two Jazz at seven
34 comp Recover after eight losses
35 side Shift the loaded units left at 42 HP
36 bank Recheck the first win against both corners
37 pivot Keep Jazz while moving damage right
41 roll Finish eight at 33 HP with Ahri online|Protect a three-item Ahri and get enough frontliners before chasing more Jazz or K/DA.|The transition left only two gold at one check. Keep the old damage dealer if Ahri is missing.
42 aug Compare Forge and Glass Cannon against this frontline
43 side Move both geared units left at zero
44 comp Check the Tear and Rod options
45 scan Check seven Ionic before the next side swap
46 side Mirror both carries together
47 item Verify the K/DA emblem on Yuumi|Use the emblem on a final unit when it preserves the trait and frees the old holder’s slot.|A transfer from Qiyana is inferred from two checks. Verify a legal way to move the emblem in your game.
51 level Add a ninth unit to the K/DA and Jazz core
52 side Reassess the corner after six wins|Check if the front survives long enough before attributing a 16-HP loss to the carry side.
53 danger Reprice survival after losing sixteen
54 full Choose for one remaining fight at six HP
55 danger Check Manager Emblem and the two reserves
56 scan Review the seven Beach Pop formation
57 neutral Convert the last PvE drops into immediate strength
61 danger Improve the front before moving Ahri
62 side Keep the pair clear of the central effect
63 final Protect the shielded corners at six HP
`,
title3:`
11 start Reset the plan after the aborted start
12 item Identify a Rod holder
13 hold Sort two pairs alongside Rod and Tear
14 bank Preserve ten with an empty bench
21 item Refill three slots around a two-item shooter
22 scan Compare YBY1’s thin left side before swapping
23 bank Trim six reserves to one for twenty
24 comp Identify an item for the solo front
25 side Keep three shooters behind the single tank
26 level Buy a second frontliner for the fifth slot
27 neutral Recheck the three-win board
31 quest Price a Rock emblem holder
32 pivot Add the winged frontliner at six
33 bank Assess losses while holding fifty
34 scan Check Kawaii’s two-front formation
35 level Add a seventh unit after three losses|Here seven needed 24 more XP at the first check. Identify which unit fixes the fight before committing.|An upgrade to the existing tank may help more if the sixth unit is already dying before a cast.
36 spread Separate the three rear threats
37 scan Check the direction of the Beach Pop instruments
41 item Inspect Kayn’s Bow before committing
42 roll Finish four Rock and four Jazz at eight|Budget for Galio and the last empty slot before rolling for a higher cap.|Keep an upgraded frontliner if the trait swap would leave a weak first row.
43 side Plan the next angle against a loaded tank
44 comp Reassess frontline items after ten damage
45 item Inspect Yorick’s emblem and Bard’s protection
46 side Give Bard a safe angle after losing eleven
47 item Check the Rock emblem on two-star Galio
51 pair Price the Bard copy at four gold
52 danger Equip Bard before the next fight at fourteen
53 pair Recount Bard copies with no bank
54 full Finish a second holder at fourteen HP
55 spread Separate three-item Bard from the main carry
56 final Move the loaded pair before lock at one HP|The pair moved from left to right. Use the latest scout to decide whether that corner is still safe.|YBY1 also went out here. Use the shared lobby to compare incoming damage and the remaining opponents.
`,
title4:`
11 start Check the new lobby and opponents
12 quest Read Sona’s 0/20 requirement
13 hold Sort the matching starters and bench pair
14 hold Protect the useful pairs on a crowded bench
21 aug Compare the five artifacts and their holders
22 side Move the loaded carrier left
23 win Preserve fifteen with a central front
24 scan Check the upper-right K/DA group
25 level Add three Beach Pop at five
26 quest Arrange five around the instrument
27 hold Make room for Krugs loot with eight held
31 win Test the right instrument with five
32 aug Weigh Investment Strategy+ against a sixth slot|Check whether waiting at five still leaves enough HP to use the accumulated gold.|The next five player fights cost 56 HP. Reassess the bank after every large loss.
33 level Add a sixth unit outside the instrument
34 comp Choose for the left cluster after losing ten
35 bank Reconsider the 88-gold bank at six
36 xp Invest twelve XP and check the right preview
37 neutral Prepare the four Beach Pop board for a pivot
41 loss Assess the 88-gold bank at 53 HP|Compare likely damage against the benefit of waiting one turn at seven.|A fourteen-point hit left 39. Bring the transition forward if fewer fights remain.
42 roll Go from 51 gold to one at eight|Finish four Bodyguard and assign tank and carry items before chasing the last pair.|Once the main tank and two damage sources work, save enough to recover. Fourth here still missed the goal.
43 side Shift the right flank without breaking the instrument
44 scan Inspect four Bodyguard across the lobby
45 rebuild Hold the right-side carry with 28
46 spread Cover both corners with a central instrument
47 side Move the winged unit before the next fight
51 item Compare the armory with the Reforger
52 level Spend down to nine at 17 HP|Only buy nine if the ninth unit is ready and the existing core is upgraded.|With no gold left, a single weak tank can matter more than an extra trait.
53 side Keep the left cluster and advance the right
54 full Choose an immediately usable defensive effect
55 danger Check the eleven-gold drag before selling
56 danger Check the right flank at four gold
57 item Check Hand of Justice at two HP
61 final Move the shooter right for the last fight
`,
title5:`
11 start Check the lobby for familiar opponents
12 start Inspect the solo opener
13 hold Pair a frontline K’Sante with a shooter
14 item Compare Vest, Sword and Tear
21 level Reach five with three Heartsteel|Before matching this jump, name all five units and the items that let them beat level-four boards.|With no spare gold or reserves, a weak fifth unit makes the jump costly.
22 side Move the shooter between corners
23 win Hold ten against a level-four opponent
24 comp Check K’Sante’s Vest and the next recipe
25 bank Protect twenty while moving shooters left
26 side Recheck the pulled-back K’Sante
27 hold Cut the bench to reach thirty
31 level Add two Bodyguard at six
32 bank Fill the empty slot and recover to fifty
33 win Push seven for the eighth win
34 comp Prepare a late-pick fallback at full HP
35 scan Check YBY1 after the first loss
36 side Switch back left after losing twelve
37 xp Buy toward eight while holding fifty
41 roll Rebuild early at 80 HP|Spend at high health if level eight changes the next fights and you have a plan for the new slots.|After two losses, a smaller upgrade may be enough. Stop if the board is already competitive.
42 aug Compare Spoils of War II with immediate defense
43 side Check the loaded right cluster at one gold
44 comp Choose for Ahri or the front after losing thirteen
45 roll Recheck the central tank with no bank
46 side Protect the right-side beam across the board
47 neutral Check the two Yoricks without sacrificing the board
51 spread Separate the two highlighted rear tiles
52 scan Check whether six Bodyguard delays the first kill
53 pair Evaluate both Leonas at four gold
54 scan Identify the strongest remaining enemy
55 item Check Sterak’s Gage on Yone
56 side Check central tank coverage against the green arena
57 neutral Reprice upgrades after eighteen damage
61 final Stay at eight and convert the bench into strength|Nine is far away at 24/68 XP with five gold. Spend on the best reachable eight and place the final items.|Third was already secure. An early eight-win streak did not guarantee enough gold for nine.
`,
yby12:`
11 start Apply Janna’s two-XP discount|Use the displayed XP targets before comparing this game with other leveling examples.
12 scan Check Yeso’s isolated right unit
13 hold Keep the matched bench pair
14 bank Check income at thirteen with two deployed
21 loss Hold ten and put an item on Amumu
22 level Use the cheaper fourth slot|At 0/8 with fifteen gold, evaluate the cost of filling the fourth position before accepting another hit.
23 item Inspect Steadfast Heart on Amumu
24 comp Decide what complements the equipped tank
25 level Add two Marksman at five
26 bank Reassess the fourth and fifth slots at thirty
27 neutral Check the two Gragas copies against forty
31 pivot Use Amumu to bridge the damage transition
32 aug Compare 21 gold with Double Trouble and Ascension|With a cheap level curve and three losses, compare the strength bought by gold with what a combat augment provides.|Avoid Double Trouble without suitable pairs or Ascension if the tank dies too soon.
33 level Add the seventh unit with 41 gold
34 pivot Plan the Lucian, Annie and Braum core
35 pivot Introduce Ionic Spark and Jazz
36 spread Check the mixer and split the loaded shooter
37 xp Track the 32/58 bar and Heartsteel
41 roll Replace the five-unit transition at 40 HP|With three vacancies and eight reserves, prioritize deployment and the main tank before more refreshes.|The bank reached three. Do not clear a functional holder until a replacement is on the field.
42 item Compare four components for the new backline
43 spread Place a protector ahead of each corner
44 comp Check whether the damage leader needs more time
45 rebuild Hold ten after the two-star flash
46 side Check the exposed rear row on four wins
47 neutral Reverse the rear order before stage five
51 pair Assess the pair against a level-nine opponent
52 danger Spend or hold nineteen at nineteen HP|At this HP a repeat of the previous loss leaves six or less. Count immediate hits in the shop and on the bench.|The board lost sixteen while nineteen gold was visible. Use that as a warning about the cost of waiting.
53 final Check the Boy Band addition at three HP|Use the final seven gold on a playable upgrade before combat when one is reachable.|The unchanged shop and eighth-place finish give no evidence that banking was safe.
`,
yby13:`
11 start Plan around a prismatic first augment
12 start Check the center fighter and first orb
13 hold Weigh two Ziggs at zero gold
14 hold Keep the left group and matching reserves
21 aug Compare missing-HP scaling with the other prismatics|If taking the scaling offer, set a health floor and a recovery round before accepting losses.|A bonus from lost health does not prevent elimination. Leave room for a missed shop.
22 loss Compare the two surviving units with ten interest
23 bank Lock the five-unit shop while holding 24|Lock if the saved shop has a near-term upgrade worth the lost natural refresh.|An empty bench gives fewer options. Recheck the lock before every round change.
24 comp Check the Bow option for an actual carry
25 loss Weigh the open fourth slot at 32 gold
26 bank Unlock the shop after preserving the same five
27 neutral Use three Rock to clear Krugs
31 quest Track the first True Damage threshold
32 aug Compare the random prismatic with scaling damage|Check the bonus icon, Shojin components and actual XP cost before spending from seventy.|The sixth slot still left 52 gold. If the new items save a large hit, equip them before chasing another threshold.
33 quest Check 56/60 before taking another hit
34 comp Pick for recovery at forty HP
35 loss Price a ninth loss at 90/100|Compare the remaining counter progress with the health cost and how quickly the payout can be spent.|Waiting left thirty HP. Field an upgrade earlier if another loss would leave no room to miss.
36 loss Reassess the 71-gold bank after nine losses|Use the next fight’s likely damage and exact XP gap to decide whether waiting for PvE is affordable.|A tenth loss left 21 HP. The later eight wins still fell short of top three.
37 neutral Plan the level-eight rebuild with 85 gold
41 roll Rebuild at 21 HP after ten losses|Set the carry, Alistar and other frontline slots before using the last rolls. Check the in-shop upgrade indicator.|Three gold was visible mid-transition. Preserve any playable tank until you can buy and place its replacement.
42 aug Price rear-row health against Belt items and gold|Count the allies that actually start in the back two rows before valuing the team health offer.|If only two start behind, compare the immediate value of two Belt items. Check whether the Graves purchase completes a pair.
43 side Mirror the frontline and move the second carry inward
44 scan Check Kawaii’s six-unit line after carousel
45 side Protect the right shooter against the pink arena
46 pair Weigh the Yuumi pair against 22 gold
47 rebuild Rebuild to 41 after five straight wins
51 side Group both damage units on the left
52 level Add a ninth unit on six wins|Pay for nine only when the center rear addition is ready. The new board here had zero gold.|At 21 HP an unfinished core may need rolls at eight even on a streak.
53 side Recheck the corners after the early swap
54 full Choose an item for a top-three push
55 side Move the red shooter twice before combat|Follow the final opponent read and leave time to return the other ranged unit to safety.|This fight cost thirteen HP. If the enemy can reach either corner, use a blocker or a bait unit.
56 final Fight for top three at eight HP|At five players left, target the most dangerous board you can face and use any affordable upgrades before lock.|The eight-win recovery ended in fifth. The result panel confirms Pyke’s items, but it cannot establish every transfer.
`
}
module.exports=name=>rounds[name].trim().split('\n').map(row=>{
 const [head,when,otherwise]=row.split('|')
 const [id,pattern,...words]=head.split(' ')
 if(!patterns[pattern])throw Error(name+' '+row)
 const [copy,change]=patterns[pattern]
 return [id,words.join(' '),when||copy,otherwise||change]
})
