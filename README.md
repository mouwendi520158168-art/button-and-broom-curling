![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/mouwendi520158168-art/button-and-broom-curling/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/mouwendi520158168-art/button-and-broom-curling/reward.svg)
[Bounty page](https://make.fun/bounty/best-curling-game-20261228-2125)

# Button & Broom — Curling Championship

An original, complete curling game in a single static HTML file
(`game/index.html`). No libraries, no network requests, no external
assets — every stone, sweeper, sound and sheet of pebbled ice is drawn
and synthesized in code. Open `game/index.html` in a desktop browser
(or serve the folder) and play offline.

## The match

You are **Crimson**; the AI plays **Teal**. A match is **8 ends**
(tied after 8? an extra end decides it). Each end both sides deliver
**8 stones**, alternating, with the **hammer** (last stone) going to
the team that did not score in the previous end — a blank end keeps
the hammer where it is. The HUD always shows the end, the hammer,
the score and how many stones each side has left.

## How to play

- **Aim** with the mouse; `←` / `→` fine-tune the line. The dotted
  line previews the predicted path, including the curl.
- **Curl**: `Z` / `X` choose counter-clockwise, straight, or clockwise
  rotation. A spinning stone bends more as it slows down.
- **Deliver**: hold the mouse button or `SPACE` to charge the power
  meter (guard / draw / takeout weight zones are marked), release to
  throw.
- **Sweep**: while your stone slides, hold `S` or the mouse to brush.
  Sweeping polishes a visible **brush trail** into the ice, carries
  the stone farther and straightens its curl. Two sweepers work the
  brooms in front of the stone.
- `1`–`3` on the title screen pick the AI difficulty (Club /
  Championship / World), `M` mutes, `R` restarts the match.

## Rules implemented

- Closest stone to the button scores; one point per counting stone
  (every stone closer than the opponent's best), counting stones are
  ringed in gold at the end of the end.
- Hammer passes to the non-scoring team; blank ends keep it.
- Stones that stop short of the **hog line** are removed; stones past
  the **back line** or touching a sideline are out of play.
- **Free-guard zone**: for the first five stones of an end, an
  opponent's guard in front of the house cannot be removed — violate
  it and the stones are restored and your stone is taken off.
- Physics: ice friction, spin-driven curl that grows as the stone
  slows, elastic stone-on-stone collisions with spin transfer, and
  sweeping that cuts friction and curl.
- The Teal AI reads the house each turn and calls a **draw**, a
  **guard** to protect its shot stone, or a **takeout** at hit
  weight, with human error scaled by difficulty. It sweeps its own
  stones when they need carrying.
- Synthesized WebAudio sound: stone rumble, sweeping, collision
  clicks and scoring chimes. No audio files.

## Demo states

`game/index.html?demo` (or `?shot=cover|aim|house|final`) opens
staged mid-match scenes — a swept draw with its brush trail, an
aiming view with the predicted line, an end-scoring summary and the
match result — used for the entry screenshots.

## Entry layout

- `game/` — the static game (just `index.html`).
- `screenshots/` — four real renders; the first is the cover and
  shows the sheet, house, both teams' stones, the brush trail, and
  the end / hammer / score HUD.
- `main.ts` — Node 22, standard library only; copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`
  with the vendored make.fun library.
- `vendor/makefun-game.ts` — **not included yet**: it must be taken
  verbatim from the official bounty kit before submission.
  `main.ts` refuses to run without it rather than pretending.
