# Game Brief: Fizz Rush

## In your words
"let's try 1. And Actually it's an authorized event initiated by Coco-cola and A SNS platform, they shared some materials to me. But let's build the game first."

Idea 1, as picked: "Fizz Rush is a one-thumb endless climber. You're a bubble rising through an ice-cold can. Tap to dodge sugar cubes (zero sugar is the whole point), grab ice and lime for boosts, and pop out of the top for a big "fizz" finale."

**Pitch:** You're one bubble rising through an ice-cold can of zero-sugar cola: thumb past the sugar, grab ice and lime, and burst out the top in a fizz finale.

**Genre:** one-thumb vertical endless climber, score attack *(inferred (strong))*

**Controls:** slide your thumb anywhere on screen to steer the bubble left and right (relative drag, so the thumb never hides the bubble). Tap to start and continue. Desktop: arrow keys or A/D, P pause, M mute. *(provisional: "tap to dodge" built as a thumb slide; see Guessed)*

**Question:** Is steering a rising bubble past sugar cubes with one thumb fun for a two-minute run?

**Hooks:** your bubble keeps swelling as it rises: bigger is faster and scores more, but it is a bigger target. Sugar trims you down, and if you shrink too far you pop. *(guessed)*

**Intent:** event game for a brand campaign on a social platform: short sessions, shareable score *(you said: the event)*

## Look and references
- Look: inside a can of dark zero-sugar cola, seen side-on. Deep brown-black liquid that warms to amber near the surface, slanted light shafts, hundreds of tiny fizz bubbles rising behind; brushed-silver can walls with ridges at the sides. The player is a glossy, see-through bubble with two small eyes. Sugar cubes are chunky white crystal cubes; syrup is a glossy amber drop; ice is a translucent blue cube; lime is a bright green wedge. Placeholder brand "ZERO FIZZ" in black and red, with white for highlights *(you said: "black and red, with white as highlight color")*; the liquid is near-black cola with a deep red glow toward the surface. Every brand word, colour and logo lives in `theme.js`. The official Coca-Cola Zero Sugar can and PET bottle images (supplied for the event) appear on the title screen, in the finale and on the can-cleared card *(you said)*. *(guessed)*
- References: none given.
- View: 2D · Camera: side-on, follows the bubble upward; portrait phone first.

## First minute
Tap to start: the bubble sits low in the can and starts rising. The first few rows are a single sugar cube with tiny fizz bubbles to collect, which teaches steering by doing ("slide to steer" hint). Within 15 seconds an ice cube appears in the path: grabbing it shields the bubble and boosts it through a cluster of sugar, smashing cubes for points. A lime wedge soon after swells the bubble and doubles the score for a few seconds. About 35 seconds in, the liquid lightens, the surface appears, and the bubble bursts out of the can in the fizz finale.

## Challenge
Sugar starts sparse and gets denser and faster as you climb each can; from the second can, spinning sugar clusters and sinking syrup drops join in. A sugar hit shrinks the bubble; shrinking below the pop size ends the run. Because the bubble grows on its own as it rises, staying big means you need to steer cleaner. Each new can is taller and starts harder.

## Core loop
- Steer up through the can, collecting fizz and dodging sugar.
- Grab ice (shield and speed) and lime (grow and double score) to push further.
- Burst out the top for the fizz finale, then dive into the next, harder can.

## Goal & fail state
- Endless: score as high as you can across as many cans as you can clear. One Can: reach the top of a single can for the clear bonus. The best score per mode is saved on the device, and every run ends on a final score with a shareable image.
- A run ends when the bubble shrinks too small and pops, or, in One Can mode, when the can is cleared.

## Features
- [x] Bubble that rises on its own, steered by thumb slide or arrow keys
- [x] Bubble size as health: grows as it rises, sugar shrinks it, pops below a minimum
- [x] Hazards: sugar cube, spinning sugar cluster, sinking syrup drop (slows you)
- [x] Pickups: fizz bubbles, ice cube (shield and boost), lime wedge (grow and x2 score)
- [x] Close-shave bonus for passing sugar without touching it
- [x] Fizz finale out of the top of each can, then a taller, harder can
- [x] Title, pause, mute, game over and can-cleared screens; best score saved
- [x] Two modes on the title screen: Endless (cans until you pop) and One Can, a single quick can (was 8; `level_count` in config.js) *(you said)*
- [x] Final score screen at the end of either mode, with best score per mode *(you said)*
- [x] Shareable score image (1080 x 1350 PNG) with Share, Save and long-press save, brand images when present *(you said)*
- [x] Brand theme file (`theme.js`) with placeholder original branding, ready to swap

## Keep
-

## Avoid
- Altering the supplied Coca-Cola product images or logos: they are drawn as supplied, only scaled *(you said: use the materials shared by Coca-Cola)*

## Out of scope
- Leaderboards, accounts, analytics for the SNS platform (the share card is in)
- Music track

## Build order
1. The full slice: rise, steer, sugar, pickups, pop, finale, next can, screens.
2. Swap in official brand materials.
3. Platform hooks (share card, leaderboard) once the SNS platform's requirements are known.

---
**Kill condition:** if steering past sugar still feels like luck rather than skill after two tuning rounds.

**Who it's for / what they feel:** people scrolling a social feed during the campaign; a 1-2 minute "one more go" burst of fizz.

**Games you love / don't:** not given.

**Guessed:** "Tap to dodge" became a relative thumb slide, because taps would make the bubble jump in steps and a slide gives finer, one-thumb control. The swelling-bubble hook, the three hazards, all numbers, and the placeholder brand are guesses.
