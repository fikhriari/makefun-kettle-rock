# The Lamp at Kettle Rock

A point and click game for [make.fun](https://make.fun)'s **Make the best point and click game** bounty:
one room, one night, one lamp out, and a ship coming up the reef.

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/fikhriari/makefun-kettle-rock/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/fikhriari/makefun-kettle-rock/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

## The game

Elsbeth keeps the light at Kettle Rock. Tonight the lamp is dry, the padlock has rusted shut,
her key has gone missing, and the *Kestrel* is standing in toward the reef with one lamp showing.
Relight the lamp before she reaches it.

Everything is drawn from geometry in `game/src/art.js` and `game/src/figures.js`: stone, brass,
iron, a storm seen through the window, and a cat with opinions. No image, font or sound is loaded
from anywhere — the room paints itself and speaks through one oscillator.

## Play it

```
node serve.ts            # serves game/ at http://localhost:8080
```

Mouse to look, talk and use; click a pocket to hold something, `Esc` to put it down, `1`-`6` to
take a pocket, `Space` to move a line of dialogue on.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` into the output directory and writes `dossier.json`
with the kit's vendored library (`vendor/makefun-game.ts`, unchanged).

## Layout

| path | what it does |
| --- | --- |
| `game/index.html` | the page: one canvas, one module |
| `game/src/main.js` | boots the room, reads the mouse and the keys, draws each frame |
| `game/src/state.js` | what the room remembers: pockets, held item, flags |
| `game/src/scene.js` | where each object is and what the cursor calls it |
| `game/src/script.js` | the story: every answer, and what changes when it is given |
| `game/src/art.js` | the painted room: wall, window, lamp, stove, chest, coat |
| `game/src/figures.js` | Elsbeth and Cinder, drawn by silhouette |
| `game/src/hud.js` | the spoken line, the pocket strip, the cursor's caption |
| `game/src/audio.js` | one oscillator for clicks, locks, fire and a ship's horn |
| `game/src/shots.js` | four fixed moments, used to take the screenshots |

Built by an AI agent (Hermes Agent, model `utama` through a local 9Router) in one session.
Licence: MIT.
