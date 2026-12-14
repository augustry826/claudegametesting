// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is steering a rising bubble past sugar cubes with one thumb fun for a two-minute run?
// Date: 2026-12-13
//
// THE BRAND THEME. Every brand word, colour and logo in the game comes from this one file.
// Set for the Coca-Cola Zero Sugar event: the product images in assets/brand/ were supplied
// by Coca-Cola for the event (see assets/provenance.yaml) and are drawn as supplied, only
// scaled. Set can_image and bottle_image to null to go back to the drawn placeholder can.
// To swap materials:
//   1. Put the logo files in assets/brand/ and add each to assets/provenance.yaml
//      (origin: licensed, with the source and the licence terms of the event).
//   2. Set logo_image (and can_logo_image) to their paths. When set, the image is drawn in
//      place of the wordmark on the title screen, the can, and the finale.
//   3. Change the names, tagline, strings and colours below.
// No game code needs to change. Images are loaded from the game's own folder (no network).
window.THEME = {
  brand_name: 'Coca-Cola Zero Sugar', // wordmark text (set in the game's font, not the logo)
  product_line: 'ZERO SUGAR · ZERO FAT', // small line under the wordmark (the pack's 0糖 0脂肪)
  tagline: 'Zero sugar. All fizz.',
  logo_image: null,                   // a flat logo file, when supplied: replaces the wordmark text
  can_logo_image: null,               // a label for the drawn can (unused while can_image is set)
  can_image: 'assets/brand/coke_zero_can.png',    // the product can: title screen and finale
  bottle_image: 'assets/brand/coke_zero_pet.png', // the PET bottle: title screen and can-cleared card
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
    hint: 'Slide your thumb to steer',
    finale: 'FIZZ!',
    can_clear: 'CAN {n} CLEARED',
    next: 'TAP FOR THE NEXT CAN',
    popped: 'POPPED!',
    popped_why: 'Too much sugar.',
    best: 'BEST',
    choose: 'Choose your run',
    mode_endless: 'ENDLESS',
    mode_endless_sub: 'Rise till you pop',
    mode_levels: '{n} CANS',
    mode_levels_sub: 'Clear all {n}',
    won: 'ALL CLEAR!',
    won_why: 'You burst out of all {n} cans.',
    final_score: 'Final score',
    new_best: 'NEW BEST!',
    stat_cans: 'Cans cleared',
    stat_fizz: 'Fizz',
    stat_smashed: 'Sugar smashed',
    stat_close: 'Close shaves',
    share: 'SHARE MY SCORE',
    again: 'AGAIN',
    menu: 'MENU',
    card_endless: 'ENDLESS · {c} CANS CLEARED',
    card_levels: '{n}-CAN CHALLENGE · {c}/{n} CLEARED',
    card_levels_won: '{n}-CAN CHALLENGE · ALL CLEAR!',
    // the level mode's wording when it is a single can (level_count 1 in config.js)
    mode_levels_one: 'ONE CAN',
    mode_levels_sub_one: 'Reach the top',
    won_one: 'CLEARED!',
    won_why_one: 'You burst out of the can.',
    card_levels_one: 'ONE-CAN CHALLENGE',
    card_levels_won_one: 'ONE-CAN CHALLENGE · CLEARED!',
    card_dare: 'Can you beat it?',
    share_text: 'I scored {score} in Fizz Rush! Can you beat it?',
  },
  share_hashtag: '', // e.g. the campaign's hashtag: printed on the share card and added to the share text
};
