// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is steering a rising bubble past sugar cubes with one thumb fun for a two-minute run?
// Date: 2026-12-13
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// Distances are logical pixels on a 720 x 1280 portrait screen; times are seconds.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // --- Modes --------------------------------------------------------------------------
  level_count: { value: 1, min: 1, max: 20, step: 1 },             // cans in the level mode (1: one quick can, as Dora asked)
  all_clear_points: { value: 5000, min: 0, max: 50000, step: 500 }, // bonus for clearing every can

  // --- Rising -------------------------------------------------------------------------
  rise_speed: { value: 250, min: 100, max: 500, step: 10 },        // px/s at the start size
  rise_per_radius: { value: 4, min: 0, max: 12, step: 0.5 },       // extra px/s per px of radius above start
  can_rise_bonus: { value: 25, min: 0, max: 80, step: 5 },         // extra px/s for each can after the first
  steer_drag: { value: 1.25, min: 0.5, max: 3, step: 0.05 },       // bubble px moved per px of thumb slide
  steer_keys: { value: 620, min: 200, max: 1200, step: 20 },       // px/s with arrow keys
  steer_follow: { value: 16, min: 4, max: 40, step: 1 },           // how fast the bubble catches its target (1/s)

  // --- The bubble ---------------------------------------------------------------------
  radius_start: { value: 26, min: 14, max: 40, step: 1 },          // px
  radius_pop: { value: 13, min: 6, max: 24, step: 1 },             // below this it pops
  radius_max: { value: 54, min: 30, max: 80, step: 1 },            // px
  swell_rate: { value: 0.55, min: 0, max: 3, step: 0.05 },         // px of radius gained per second rising
  sugar_shrink: { value: 9, min: 2, max: 20, step: 0.5 },          // px lost per sugar hit
  hit_grace: { value: 1.1, min: 0.2, max: 3, step: 0.1 },          // s of blinking after a hit

  // --- The can ------------------------------------------------------------------------
  can_height: { value: 8500, min: 2000, max: 30000, step: 500 },   // px from bottom to surface, first can
  can_growth: { value: 0.18, min: 0, max: 1, step: 0.02 },         // each new can is this much taller
  wall_width: { value: 64, min: 30, max: 140, step: 2 },           // px of can wall each side

  // --- Hazards ------------------------------------------------------------------------
  row_gap_start: { value: 330, min: 160, max: 600, step: 10 },     // px between hazard rows at the bottom of can 1
  row_gap_end: { value: 190, min: 100, max: 400, step: 10 },       // px at full difficulty
  difficulty_per_can: { value: 0.3, min: 0, max: 1, step: 0.05 },  // difficulty added for each can after the first
  sugar_size: { value: 58, min: 30, max: 100, step: 2 },           // px cube edge
  sugar_sink: { value: 50, min: 0, max: 200, step: 5 },            // px/s cubes sink at full difficulty
  sugar_drift: { value: 70, min: 0, max: 200, step: 5 },           // px/s sideways drift at full difficulty
  max_per_row: { value: 3, min: 1, max: 5, step: 1 },              // sugar pieces in one row, at most
  free_gap: { value: 150, min: 90, max: 300, step: 5 },            // px of open lane always left in a row
  cluster_from: { value: 0.35, min: 0, max: 1.5, step: 0.05 },     // difficulty where spinning clusters start
  syrup_from: { value: 0.45, min: 0, max: 1.5, step: 0.05 },       // difficulty where syrup drops start
  syrup_fall: { value: 230, min: 50, max: 500, step: 10 },         // px/s syrup sinks
  syrup_slow: { value: 1.3, min: 0, max: 4, step: 0.1 },           // s the bubble is slowed by syrup
  syrup_slow_factor: { value: 0.45, min: 0.1, max: 1, step: 0.05 }, // rise speed multiplier while slowed

  // --- Pickups ------------------------------------------------------------------------
  fizz_chance: { value: 0.75, min: 0, max: 1, step: 0.05 },        // chance a row carries a fizz trail
  fizz_grow: { value: 1.2, min: 0, max: 5, step: 0.1 },            // px of radius per fizz bubble
  fizz_points: { value: 10, min: 0, max: 100, step: 5 },
  ice_every: { value: 2400, min: 600, max: 8000, step: 100 },      // px of climb between ice cubes, on average
  ice_time: { value: 3.5, min: 1, max: 10, step: 0.5 },            // s of shield
  ice_boost: { value: 1.6, min: 1, max: 3, step: 0.05 },           // rise speed multiplier while iced
  smash_points: { value: 50, min: 0, max: 300, step: 10 },         // per sugar smashed while iced
  lime_every: { value: 3200, min: 600, max: 9000, step: 100 },     // px of climb between limes, on average
  lime_grow: { value: 7, min: 0, max: 20, step: 0.5 },             // px of radius
  lime_time: { value: 6, min: 1, max: 15, step: 0.5 },             // s of double score

  // --- Score --------------------------------------------------------------------------
  points_per_100px: { value: 5, min: 0, max: 50, step: 1 },        // for height climbed
  shave_distance: { value: 16, min: 4, max: 50, step: 1 },         // px between bubble and sugar for a close shave
  shave_points: { value: 25, min: 0, max: 200, step: 5 },
  can_clear_points: { value: 500, min: 0, max: 3000, step: 50 },   // times the can number
  finale_time: { value: 2.6, min: 1, max: 6, step: 0.1 },          // s of the fizz finale
};
