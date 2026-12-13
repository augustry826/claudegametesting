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
    can_body: '#0b0b0c',      // the can on the title screen
    can_accent: '#e3132c',    // wordmark, highlights, HUD accent, finale light
    can_metal: '#3b3d42',     // can walls (mid tone) and title-can trim
    wall_dark: '#111113',     // can wall shadow edge
    wall_light: '#9a9ca2',    // can wall sheen
    wall_ridge: 'rgba(227,19,44,0.45)', // ridges on the walls
    liquid_deep: '#060202',   // bottom of the can
    liquid_mid: '#1e0605',
    liquid_top: '#5c120d',    // near the surface
    headspace_light: '#ffffff', // the light pouring in above the surface
    headspace_dark: '#140304',  // the headspace just above the surface; finale tagline
    panel: 'rgba(8,4,5,0.88)',  // end-of-can and game-over cards
    highlight: '#ffffff',     // close-shave text, bubble size meter
    text: '#ffffff',
    text_soft: '#e6dede',
    danger: '#ff4d5e',        // pop, sugar hit
    gold: '#ffffff',          // score pops, x2, best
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
