# TFT coaching

Prepare for a round, compare replay decisions, and review ranked games with a top-three target. The saved examples cover Set 19, patch 19.2b. Check the current patch before applying them in a new game.

## Start with Claude Code

Open the repository root in Claude Code. [CLAUDE.md](./CLAUDE.md) imports the [shared coaching preferences](./AGENTS.md). Keep updates to those preferences in one place.

Try this replay prompt.

> Compare Greed G2 and title G1 at 4-2. Both had 39 HP. What could each player afford, and which facts would change the roll decision?

## Reference files

| Task | Open |
| --- | --- |
| Plan the next round | [Quick plan](./TFT-LIVE.md) or [round card](./tft-19.2b-round-card.html) |
| Look up units and item recipes | [Offline index](./tft-live.html) |
| Evaluate a position | [Decision calculator](./tft-19.2b-tree.html) or [written guide](./tft-19.2b-tree.md) |
| Compare recorded positions | [Replay viewer](./tft-19.2b-rounds.html) and [source notes](./tft-19.2b-vods.md) |
| Review personal games | [Match notebook](./game-reviews.md) |

Open the HTML files in a browser from a local checkout. The replay data covers 13 player perspectives across 12 matches.

## Command line

Run these commands from the repository root with Node.js. The scripts use built-in modules.

```sh
# Find a replay by round, HP, level, gold, and optional streak.
node review-19.2b/find.cjs 4-2 39 8 26 L3

# See the position calculator's inputs.
node review-19.2b/tree/play.cjs --help

# Check the replay viewer and decision calculator.
node review-19.2b/test.cjs
```

After changing the [review sources](./review-19.2b/), run `node review-19.2b/build.cjs` to regenerate the replay exports and decision tree, then rerun the tests.
