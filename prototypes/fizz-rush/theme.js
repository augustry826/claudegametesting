// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is steering a rising bubble past sugar cubes with one thumb fun for a two-minute run?
// Date: 2026-12-13
//
// THE BRAND THEME. Every brand word, colour and logo in the game comes from this one file.
// Everything here is a PLACEHOLDER, original to this prototype ("ZERO FIZZ"). To drop in the
// event's official materials:
//   1. Put the logo files in assets/brand/ and add each to assets/provenance.yaml
//      (origin: licensed, with the source and the licence terms of the event).
//   2. Set logo_image (and can_logo_image) to their paths. When set, the image is drawn in
//      place of the wordmark on the title screen, the can, and the finale.
//   3. Change the names, tagline, strings and colours below.
// No game code needs to change. Images are loaded from the game's own folder (no network).
window.THEME = {
  brand_name: 'ZERO FIZZ',            // placeholder wordmark
  product_line: 'ZERO SUGAR COLA',    // small line under the wordmark
  tagline: 'Zero sugar. All fizz.',
  logo_image: null,                   // e.g. 'assets/brand/logo.png': title screen and finale
  can_logo_image: null,               // e.g. 'assets/brand/can_label.png': the can on the title screen
  font: '"Trebuchet MS", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif',

  colors: {
    can_body: '#14161b',      // the can on the title screen
    can_accent: '#2de2e6',    // wordmark, highlights, HUD accent
    can_metal: '#c9d0d8',     // can walls, rim
    liquid_deep: '#160805',   // bottom of the can
    liquid_mid: '#3d160a',
    liquid_top: '#9a4a1c',    // near the surface
    text: '#ffffff',
    text_soft: '#d9e6ea',
    danger: '#ff5a5f',        // pop, sugar hit
    gold: '#ffd166',          // score pops, x2
  },

  strings: {
    start: 'TAP TO START',
    hint: 'Slide your thumb to steer',
    finale: 'FIZZ!',
    can_clear: 'CAN {n} CLEARED',
    next: 'TAP FOR THE NEXT CAN',
    popped: 'POPPED!',
    popped_why: 'Too much sugar.',
    again: 'TAP TO TRY AGAIN',
    best: 'BEST',
  },
};
