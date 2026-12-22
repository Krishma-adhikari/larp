/**
 * FOUR DAYS — Complete Story Graph & Interactive Scene Blueprint
 *
 * Structure:
 *   Demo  (0): demo_bedroom -> demo_lane -> Demo Conclusion
 *   Day 1 (1): d1_bedroom -> d1_shop (optional) / d1_lane -> d1_courtyard
 *   Day 2 (2): d2_courtyard -> d2_classroom -> d2_washroom -> d2_aftermath
 *   Day 3 (3): d3_classroom -> d3_veranda_evening -> d3_riya_moment
 *   Day 4 (4): d4_courtyard -> d4_classroom -> d4_veranda_finale -> Multiple Endings
 *
 * Every choice creates realistic trade-offs between Money, Comfort, Privacy,
 * Attendance, and Relationships — and sets persistent flags that visibly shape
 * later chapters.
 */

export const SCENES = {
  /* =========================================================================
   * GUEST DEMO — Complete Interactive Taste
   * ========================================================================= */
  demo_bedroom: {
    id: 'demo_bedroom',
    day: 0,
    env: 'bedroom',
    locationKey: 'loc.bedroom',
    yukta: { x: 34, scale: 1.0, facing: 'right', outfit: 'home', expression: 'thoughtful' },
    companion: null,
    tutorTip: 'demo_welcome',
    hotspots: [
      { id: 'demo_tin', x: 74, y: 31, labelKey: 'hs.tin.label', textKey: 'hs.tin.text', sfx: 'coin' },
      { id: 'demo_bag', x: 62, y: 62, labelKey: 'hs.bag.label', textKey: 'hs.bag.text', sfx: 'inspect' },
      { id: 'demo_window', x: 24, y: 34, labelKey: 'hs.window.label', textKey: 'hs.window.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'demo.bed.l1' },
      { speaker: 'yukta', textKey: 'demo.bed.l2', yuktaX: 55, yuktaExpr: 'surprised' },
      { speaker: 'meera', textKey: 'demo.bed.l3', yuktaExpr: 'warm' },
      { speaker: 'yukta', textKey: 'demo.bed.l4', yuktaExpr: 'thoughtful' },
    ],
    choices: [
      {
        id: 'demo_buy', requireMoney: 35,
        textKey: 'demo.choice.buy',
        subKey: 'demo.choice.buy_sub',
        tags: [{ type: 'cost', label: '−₹35' }],
        delta: { money: -35, comfort: 14, privacy: 8 },
        setFlags: { boughtPack: true },
        sfx: 'coin',
        nextScene: 'demo_lane',
      },
      {
        id: 'demo_cloth',
        textKey: 'demo.choice.cloth',
        subKey: 'demo.choice.cloth_sub',
        tags: [{ type: 'neutral', label: '₹0' }],
        delta: { comfort: -8, privacy: -6 },
        setFlags: { usedCloth: true },
        sfx: 'choice',
        nextScene: 'demo_lane',
      },
      {
        id: 'demo_maa',
        textKey: 'demo.choice.maa',
        subKey: 'demo.choice.maa_sub',
        tags: [{ type: 'ally', label: 'Maa' }],
        delta: { money: 10, comfort: 6, privacy: -4 },
        setFlags: { toldMother: true },
        sfx: 'choice',
        nextScene: 'demo_lane',
      },
    ],
  },

  demo_lane: {
    id: 'demo_lane',
    day: 0,
    env: 'lane',
    locationKey: 'loc.lane',
    yukta: { x: 28, scale: 0.94, facing: 'right', outfit: 'school', expression: 'warm' },
    companion: { id: 'ananya', x: 64, scale: 0.92, facing: 'left', expression: 'smiling' },
    tutorTip: 'demo_choices',
    hotspots: [
      { id: 'demo_bicycle', x: 74, y: 66, labelKey: 'hs.cycle.label', textKey: 'hs.cycle.text', sfx: 'inspect' },
      { id: 'demo_school_far', x: 69, y: 40, labelKey: 'hs.schoolfar.label', textKey: 'hs.schoolfar.text', sfx: 'bell' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'demo.lane.l1' },
      { speaker: 'ananya', textKey: 'demo.lane.l2', yuktaExpr: 'smiling' },
      { speaker: 'yukta', textKey: 'demo.lane.l3_pack', condition: (f) => !!f.boughtPack, yuktaExpr: 'warm' },
      { speaker: 'yukta', textKey: 'demo.lane.l3_cloth', condition: (f) => !!f.usedCloth, yuktaExpr: 'worried' },
      { speaker: 'yukta', textKey: 'demo.lane.l3_maa', condition: (f) => !!f.toldMother, yuktaExpr: 'relieved' },
      { speaker: 'meera', textKey: 'demo.lane.l4', yuktaExpr: 'determined' },
    ],
    choices: [
      {
        id: 'demo_finish',
        textKey: 'demo.choice.finish',
        subKey: 'demo.choice.finish_sub',
        tags: [],
        delta: {},
        sfx: 'choice',
        triggerDemoComplete: true,
      },
    ],
  },

  /* =========================================================================
   * DAY 1 — "The Ordinary Morning"
   * ========================================================================= */
  d1_bedroom: {
    id: 'd1_bedroom',
    day: 1,
    env: 'bedroom',
    locationKey: 'loc.bedroom',
    yukta: { x: 30, scale: 1.0, facing: 'right', outfit: 'home', expression: 'thoughtful' },
    companion: null,
    tutorTip: 'd1_intro',
    hotspots: [
      { id: 'd1_bag', x: 23, y: 47, labelKey: 'hs.bag.label', textKey: 'hs.bag.text' },
      { id: 'd1_tin', x: 74, y: 31, labelKey: 'hs.tin.label', textKey: 'hs.tin.text', sfx: 'coin' },
      { id: 'd1_uniform', x: 86, y: 42, labelKey: 'hs.uniform.label', textKey: 'hs.uniform.text', sfx: 'inspect' },
      { id: 'd1_desk', x: 45, y: 55, labelKey: 'hs.desk.label', textKey: 'hs.desk.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd1.bed.l1' },
      { speaker: 'yukta', textKey: 'd1.bed.l2', yuktaX: 55, yuktaExpr: 'surprised' },
      { speaker: 'yukta', textKey: 'd1.bed.l3', yuktaExpr: 'worried' },
      { speaker: 'meera', textKey: 'd1.bed.l4', yuktaExpr: 'thoughtful' },
    ],
    choices: [
      {
        id: 'd1_go_shop',
        textKey: 'd1.bed.c_shop',
        subKey: 'd1.bed.c_shop_sub',
        tags: [{ type: 'cost', label: '−₹35' }],
        delta: { money: 0 }, // resolved inside shop
        setFlags: { visitedShop: true },
        sfx: 'choice',
        nextScene: 'd1_shop',
      },
      {
        id: 'd1_use_cloth',
        textKey: 'd1.bed.c_cloth',
        subKey: 'd1.bed.c_cloth_sub',
        tags: [{ type: 'neutral', label: '₹0' }],
        delta: { comfort: -10, privacy: -8 },
        setFlags: { usedCloth: true },
        sfx: 'choice',
        nextScene: 'd1_lane',
      },
      {
        id: 'd1_tell_maa',
        textKey: 'd1.bed.c_maa',
        subKey: 'd1.bed.c_maa_sub',
        tags: [{ type: 'ally', label: 'Maa' }],
        delta: { money: 10, comfort: 6, privacy: -5 },
        setFlags: { toldMother: true },
        sfx: 'coin',
        nextScene: 'd1_lane',
      },
    ],
  },

  d1_shop: {
    id: 'd1_shop',
    day: 1,
    env: 'shop',
    locationKey: 'loc.shop',
    yukta: { x: 28, scale: 0.96, facing: 'right', outfit: 'school', expression: 'worried' },
    companion: { id: 'shopkeeper', x: 70, scale: 0.95, facing: 'left', expression: 'neutral' },
    tutorTip: 'd1_shop_tip',
    hotspots: [
      { id: 'd1_shelf', x: 48, y: 54, labelKey: 'hs.shelf.label', textKey: 'hs.shelf.text', sfx: 'inspect' },
      { id: 'd1_jars', x: 77, y: 24, labelKey: 'hs.jars.label', textKey: 'hs.jars.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd1.shop.l1' },
      { speaker: 'shopkeeper', textKey: 'd1.shop.l2', yuktaExpr: 'thoughtful' },
      { speaker: 'yukta', textKey: 'd1.shop.l3', yuktaExpr: 'worried' },
    ],
    choices: [
      {
        id: 'd1_shop_full',
        textKey: 'd1.shop.c_full',
        subKey: 'd1.shop.c_full_sub',
        tags: [{ type: 'cost', label: '−₹35' }],
        requireMoney: 35,
        delta: { money: -35, comfort: 16, privacy: 8 },
        setFlags: { boughtPack: true, keptExtraPad: true },
        sfx: 'coin',
        nextScene: 'd1_lane',
      },
      {
        id: 'd1_shop_loose',
        textKey: 'd1.shop.c_loose',
        subKey: 'd1.shop.c_loose_sub',
        tags: [{ type: 'cost', label: '−₹15' }],
        requireMoney: 15,
        delta: { money: -15, comfort: 4, privacy: -4 },
        setFlags: { boughtLoose: true },
        sfx: 'coin',
        nextScene: 'd1_lane',
      },
      {
        id: 'd1_shop_leave',
        textKey: 'd1.shop.c_leave',
        subKey: 'd1.shop.c_leave_sub',
        tags: [{ type: 'neutral', label: '₹0' }],
        delta: { comfort: -10, privacy: -4 },
        setFlags: { usedCloth: true, leftShopEmpty: true },
        sfx: 'choice',
        nextScene: 'd1_lane',
      },
    ],
  },

  d1_lane: {
    id: 'd1_lane',
    day: 1,
    env: 'lane',
    locationKey: 'loc.lane',
    yukta: { x: 26, scale: 0.94, facing: 'right', outfit: 'school', expression: 'warm' },
    companion: { id: 'ananya', x: 64, scale: 0.92, facing: 'left', expression: 'smiling' },
    tutorTip: null,
    hotspots: [
      { id: 'd1_cycle', x: 74, y: 66, labelKey: 'hs.cycle.label', textKey: 'hs.cycle.text', sfx: 'inspect' },
      { id: 'd1_wall', x: 21, y: 50, labelKey: 'hs.wall.label', textKey: 'hs.wall.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd1.lane.l1' },
      { speaker: 'ananya', textKey: 'd1.lane.l2', yuktaExpr: 'warm' },
      { speaker: 'yukta', textKey: 'd1.lane.l3_pack', condition: (f) => !!f.boughtPack, yuktaExpr: 'relieved' },
      { speaker: 'yukta', textKey: 'd1.lane.l3_loose', condition: (f) => !!f.boughtLoose, yuktaExpr: 'thoughtful' },
      { speaker: 'yukta', textKey: 'd1.lane.l3_cloth', condition: (f) => !!f.usedCloth && !f.toldMother, yuktaExpr: 'worried' },
      { speaker: 'yukta', textKey: 'd1.lane.l3_maa', condition: (f) => !!f.toldMother, yuktaExpr: 'warm' },
      { speaker: 'ananya', textKey: 'd1.lane.l4', yuktaExpr: 'smiling' },
    ],
    choices: [
      {
        id: 'd1_lane_share',
        textKey: 'd1.lane.c_share',
        subKey: 'd1.lane.c_share_sub',
        tags: [{ type: 'ally', label: 'Ananya' }],
        delta: { comfort: 10, privacy: -2 },
        setFlags: { borrowedFromAnanya: true },
        sfx: 'choice',
        nextScene: 'd1_courtyard',
      },
      {
        id: 'd1_lane_quiet',
        textKey: 'd1.lane.c_quiet',
        subKey: 'd1.lane.c_quiet_sub',
        tags: [],
        delta: { privacy: 8, comfort: -4 },
        setFlags: { keptQuietDay1: true },
        sfx: 'choice',
        nextScene: 'd1_courtyard',
      },
    ],
  },

  d1_courtyard: {
    id: 'd1_courtyard',
    day: 1,
    env: 'courtyard',
    locationKey: 'loc.courtyard',
    yukta: { x: 38, scale: 0.94, facing: 'right', outfit: 'school', expression: 'determined' },
    companion: { id: 'ananya', x: 60, scale: 0.92, facing: 'left', expression: 'warm' },
    tutorTip: null,
    hotspots: [
      { id: 'd1_tap', x: 78, y: 58, labelKey: 'hs.tap.label', textKey: 'hs.tap.text', sfx: 'inspect' },
      { id: 'd1_tree', x: 18, y: 38, labelKey: 'hs.tree.label', textKey: 'hs.tree.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd1.court.l1' },
      { speaker: 'yukta', textKey: 'd1.court.l2', yuktaExpr: 'determined' },
      { speaker: 'narrator', textKey: 'd1.court.l3' },
    ],
    choices: [
      {
        id: 'd1_to_d2',
        textKey: 'd1.court.next',
        subKey: 'd1.court.next_sub',
        tags: [],
        delta: { comfort: -4 },
        sfx: 'bell',
        nextScene: 'd2_classroom',
        nextDay: 2,
      },
    ],
  },

  /* =========================================================================
   * DAY 2 — "Between Two Bells"
   * ========================================================================= */
  d2_classroom: {
    id: 'd2_classroom',
    day: 2,
    env: 'classroom',
    locationKey: 'loc.classroom',
    yukta: { x: 34, scale: 0.96, facing: 'right', outfit: 'school', expression: 'worried' },
    companion: { id: 'shalini', x: 68, scale: 0.96, facing: 'left', expression: 'warm' },
    tutorTip: 'd2_intro',
    hotspots: [
      { id: 'd2_board', x: 68, y: 32, labelKey: 'hs.board.label', textKey: 'hs.board.text', sfx: 'inspect' },
      { id: 'd2_windows', x: 19, y: 36, labelKey: 'hs.cwindow.label', textKey: 'hs.cwindow.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd2.class.l1' },
      { speaker: 'shalini', textKey: 'd2.class.l2', yuktaExpr: 'thoughtful' },
      { speaker: 'yukta', textKey: 'd2.class.l3_cloth', condition: (f) => !!f.usedCloth, yuktaExpr: 'worried' },
      { speaker: 'yukta', textKey: 'd2.class.l3_other', condition: (f) => !f.usedCloth, yuktaExpr: 'worried' },
      { speaker: 'meera', textKey: 'd2.class.l4', yuktaExpr: 'thoughtful' },
    ],
    choices: [
      {
        id: 'd2_check_washroom',
        textKey: 'd2.class.c_washroom',
        subKey: 'd2.class.c_washroom_sub',
        tags: [],
        delta: { comfort: -4 },
        sfx: 'choice',
        nextScene: 'd2_washroom',
      },
      {
        id: 'd2_ask_shalini',
        textKey: 'd2.class.c_shalini',
        subKey: 'd2.class.c_shalini_sub',
        tags: [{ type: 'ally', label: "Shalini Ma'am" }],
        delta: { comfort: 10, privacy: -4 },
        setFlags: { spokeToShalini: true },
        sfx: 'choice',
        nextScene: 'd2_washroom',
      },
      {
        id: 'd2_hold_on',
        textKey: 'd2.class.c_wait',
        subKey: 'd2.class.c_wait_sub',
        tags: [],
        delta: { comfort: -14, privacy: 4, attendance: 2 },
        setFlags: { waitedThroughPeriod: true },
        sfx: 'bell',
        nextScene: 'd2_washroom',
      },
    ],
  },

  d2_washroom: {
    id: 'd2_washroom',
    day: 2,
    env: 'washroom',
    locationKey: 'loc.washroom',
    yukta: { x: 40, scale: 0.98, facing: 'left', outfit: 'school', expression: 'worried' },
    companion: null,
    tutorTip: 'd2_washroom_tip',
    hotspots: [
      { id: 'd2_latch', x: 29, y: 48, labelKey: 'hs.latch.label', textKey: 'hs.latch.text', sfx: 'inspect' },
      { id: 'd2_soap', x: 64, y: 50, labelKey: 'hs.soap.label', textKey: 'hs.soap.text', sfx: 'inspect' },
      { id: 'd2_bin', x: 80, y: 74, labelKey: 'hs.bin.label', textKey: 'hs.bin.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd2.wash.l1' },
      { speaker: 'yukta', textKey: 'd2.wash.l2', yuktaX: 33, yuktaExpr: 'worried' },
      { speaker: 'narrator', textKey: 'd2.wash.l3_shalini', condition: (f) => !!f.spokeToShalini },
      { speaker: 'narrator', textKey: 'd2.wash.l3_alone', condition: (f) => !f.spokeToShalini },
    ],
    choices: [
      {
        id: 'd2_friend_guard',
        textKey: 'd2.wash.c_guard',
        subKey: 'd2.wash.c_guard_sub',
        tags: [{ type: 'ally', label: 'Ananya' }],
        delta: { comfort: 6, privacy: -8, attendance: -2 },
        setFlags: { borrowedFromAnanya: true, wrappedInBag: true },
        sfx: 'choice',
        nextScene: 'd2_aftermath',
      },
      {
        id: 'd2_go_home',
        textKey: 'd2.wash.c_home',
        subKey: 'd2.wash.c_home_sub',
        tags: [{ type: 'lock', label: '−24% Att.' }],
        delta: { comfort: 16, privacy: 14, attendance: -24 },
        setFlags: { wentHomeDay2: true },
        sfx: 'transition',
        nextScene: 'd2_aftermath',
      },
      {
        id: 'd2_manage_alone',
        textKey: 'd2.wash.c_alone',
        subKey: 'd2.wash.c_alone_sub',
        tags: [],
        delta: { comfort: -12, privacy: -12, attendance: 0 },
        setFlags: { managedAloneWashroom: true, wrappedInBag: true },
        sfx: 'choice',
        nextScene: 'd2_aftermath',
      },
    ],
  },

  d2_aftermath: {
    id: 'd2_aftermath',
    day: 2,
    env: 'courtyard',
    locationKey: 'loc.courtyard',
    yukta: { x: 46, scale: 0.94, facing: 'right', outfit: 'school', expression: 'thoughtful' },
    companion: { id: 'ananya', x: 64, scale: 0.92, facing: 'left', expression: 'warm' },
    tutorTip: null,
    hotspots: [],
    lines: [
      { speaker: 'narrator', textKey: 'd2.after.l1_home', condition: (f) => !!f.wentHomeDay2 },
      { speaker: 'narrator', textKey: 'd2.after.l1_stay', condition: (f) => !f.wentHomeDay2 },
      { speaker: 'ananya', textKey: 'd2.after.l2', yuktaExpr: 'warm' },
      { speaker: 'yukta', textKey: 'd2.after.l3', yuktaExpr: 'thoughtful' },
    ],
    choices: [
      {
        id: 'd2_to_d3',
        textKey: 'd2.after.next',
        subKey: 'd2.after.next_sub',
        tags: [],
        delta: { comfort: 4 },
        sfx: 'transition',
        nextScene: 'd3_classroom',
        nextDay: 3,
      },
    ],
  },

  /* =========================================================================
   * DAY 3 — "What Nobody Says Out Loud"
   * ========================================================================= */
  d3_classroom: {
    id: 'd3_classroom',
    day: 3,
    env: 'classroom',
    locationKey: 'loc.classroom',
    yukta: { x: 36, scale: 0.96, facing: 'right', outfit: 'school', expression: 'thoughtful' },
    companion: { id: 'ananya', x: 58, scale: 0.94, facing: 'left', expression: 'worried' },
    tutorTip: 'd3_intro',
    hotspots: [
      { id: 'd3_notes', x: 48, y: 66, labelKey: 'hs.notes.label', textKey: 'hs.notes.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd3.class.l1_missed', condition: (f) => !!f.wentHomeDay2 },
      { speaker: 'narrator', textKey: 'd3.class.l1_present', condition: (f) => !f.wentHomeDay2 },
      { speaker: 'ananya', textKey: 'd3.class.l2', yuktaExpr: 'worried' },
      { speaker: 'yukta', textKey: 'd3.class.l3_broke', condition: (f) => !!f.boughtPack && !f.toldMother, yuktaExpr: 'worried' },
      { speaker: 'yukta', textKey: 'd3.class.l3_ok', condition: (f) => !(!!f.boughtPack && !f.toldMother), yuktaExpr: 'thoughtful' },
      { speaker: 'meera', textKey: 'd3.class.l4', yuktaExpr: 'determined' },
    ],
    choices: [
      {
        id: 'd3_ask_notes_and_help',
        textKey: 'd3.class.c_notes',
        subKey: 'd3.class.c_notes_sub',
        tags: [{ type: 'ally', label: 'Ananya' }],
        delta: { attendance: 6, comfort: 6, privacy: -2 },
        setFlags: { borrowedFromAnanya: true },
        sfx: 'choice',
        nextScene: 'd3_veranda',
      },
      {
        id: 'd3_visit_shalini',
        textKey: 'd3.class.c_shalini',
        subKey: 'd3.class.c_shalini_sub',
        tags: [{ type: 'ally', label: "Shalini Ma'am" }],
        delta: { comfort: 10, privacy: 4, attendance: 2 },
        setFlags: { spokeToShalini: true, talkedAboutFacilities: true },
        sfx: 'choice',
        nextScene: 'd3_veranda',
      },
      {
        id: 'd3_push_through',
        textKey: 'd3.class.c_push',
        subKey: 'd3.class.c_push_sub',
        tags: [],
        delta: { comfort: -10, privacy: 8, attendance: -6 },
        setFlags: { keptQuietDay3: true },
        sfx: 'choice',
        nextScene: 'd3_veranda',
      },
    ],
  },

  d3_veranda: {
    id: 'd3_veranda',
    day: 3,
    env: 'veranda',
    locationKey: 'loc.veranda',
    yukta: { x: 34, scale: 0.98, facing: 'right', outfit: 'home', expression: 'warm' },
    companion: { id: 'dadi', x: 64, scale: 0.96, facing: 'left', expression: 'warm' },
    tutorTip: null,
    hotspots: [
      { id: 'd3_chai', x: 52, y: 63, labelKey: 'hs.chai.label', textKey: 'hs.chai.text', sfx: 'inspect' },
      { id: 'd3_lantern', x: 32, y: 39, labelKey: 'hs.lantern.label', textKey: 'hs.lantern.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd3.ver.l1' },
      { speaker: 'dadi', textKey: 'd3.ver.l2', yuktaExpr: 'thoughtful' },
      { speaker: 'yukta', textKey: 'd3.ver.l3', yuktaExpr: 'warm' },
      { speaker: 'dadi', textKey: 'd3.ver.l4', yuktaExpr: 'smiling' },
    ],
    choices: [
      {
        id: 'd3_ver_honest',
        textKey: 'd3.ver.c_honest',
        subKey: 'd3.ver.c_honest_sub',
        tags: [{ type: 'ally', label: 'Dadi & Maa' }],
        delta: { money: 15, comfort: 12, privacy: 4 },
        setFlags: { dadiSupport: true, toldMother: true },
        sfx: 'coin',
        nextScene: 'd3_riya',
      },
      {
        id: 'd3_ver_smile',
        textKey: 'd3.ver.c_smile',
        subKey: 'd3.ver.c_smile_sub',
        tags: [],
        delta: { comfort: 4, privacy: 8 },
        sfx: 'choice',
        nextScene: 'd3_riya',
      },
    ],
  },

  d3_riya: {
    id: 'd3_riya',
    day: 3,
    env: 'veranda',
    locationKey: 'loc.veranda',
    yukta: { x: 42, scale: 0.98, facing: 'right', outfit: 'home', expression: 'warm' },
    companion: { id: 'riya', x: 66, scale: 0.88, facing: 'left', expression: 'worried' },
    tutorTip: 'd3_riya_tip',
    hotspots: [],
    lines: [
      { speaker: 'narrator', textKey: 'd3.riya.l1' },
      { speaker: 'riya', textKey: 'd3.riya.l2', yuktaExpr: 'warm' },
      { speaker: 'riya', textKey: 'd3.riya.l3', yuktaExpr: 'thoughtful' },
    ],
    choices: [
      {
        id: 'd3_riya_comfort',
        textKey: 'd3.riya.c_guide',
        subKey: 'd3.riya.c_guide_sub',
        tags: [{ type: 'ally', label: 'Riya' }],
        delta: { comfort: 10, privacy: 2 },
        setFlags: { helpedRiya: true },
        sfx: 'choice',
        nextScene: 'd4_courtyard',
        nextDay: 4,
      },
      {
        id: 'd3_riya_pad', requireMoney: 5,
        textKey: 'd3.riya.c_share',
        subKey: 'd3.riya.c_share_sub',
        tags: [{ type: 'ally', label: 'Riya' }],
        delta: { comfort: 4, money: -5 },
        setFlags: { helpedRiya: true, sharedWithRiya: true },
        sfx: 'choice',
        nextScene: 'd4_courtyard',
        nextDay: 4,
      },
    ],
  },

  /* =========================================================================
   * DAY 4 — "The Last Bell"
   * ========================================================================= */
  d4_courtyard: {
    id: 'd4_courtyard',
    day: 4,
    env: 'courtyard',
    locationKey: 'loc.courtyard',
    yukta: { x: 30, scale: 0.94, facing: 'right', outfit: 'school', expression: 'determined' },
    companion: { id: 'ananya', x: 62, scale: 0.92, facing: 'left', expression: 'smiling' },
    tutorTip: 'd4_intro',
    hotspots: [
      { id: 'd4_tap', x: 78, y: 58, labelKey: 'hs.tap.label', textKey: 'hs.tap.text', sfx: 'inspect' },
    ],
    lines: [
      { speaker: 'narrator', textKey: 'd4.court.l1' },
      { speaker: 'ananya', textKey: 'd4.court.l2_riya', condition: (f) => !!f.helpedRiya, yuktaExpr: 'smiling' },
      { speaker: 'ananya', textKey: 'd4.court.l2_base', condition: (f) => !f.helpedRiya, yuktaExpr: 'warm' },
      { speaker: 'yukta', textKey: 'd4.court.l3', yuktaExpr: 'determined' },
    ],
    choices: [
      {
        id: 'd4_court_note',
        textKey: 'd4.court.c_note',
        subKey: 'd4.court.c_note_sub',
        tags: [{ type: 'ally', label: 'Collective' }],
        delta: { comfort: 8, privacy: 4, attendance: 4 },
        setFlags: { draftedSupplyNote: true },
        sfx: 'choice',
        nextScene: 'd4_classroom',
      },
      {
        id: 'd4_court_exam',
        textKey: 'd4.court.c_exam',
        subKey: 'd4.court.c_exam_sub',
        tags: [],
        delta: { comfort: 2, privacy: 6, attendance: 6 },
        sfx: 'bell',
        nextScene: 'd4_classroom',
      },
    ],
  },

  d4_classroom: {
    id: 'd4_classroom',
    day: 4,
    env: 'classroom',
    locationKey: 'loc.classroom',
    yukta: { x: 38, scale: 0.96, facing: 'right', outfit: 'school', expression: 'determined' },
    companion: { id: 'shalini', x: 66, scale: 0.96, facing: 'left', expression: 'smiling' },
    tutorTip: null,
    hotspots: [],
    lines: [
      { speaker: 'narrator', textKey: 'd4.class.l1' },
      { speaker: 'shalini', textKey: 'd4.class.l2_note', condition: (f) => !!f.draftedSupplyNote, yuktaExpr: 'relieved' },
      { speaker: 'shalini', textKey: 'd4.class.l2_plain', condition: (f) => !f.draftedSupplyNote, yuktaExpr: 'warm' },
      { speaker: 'yukta', textKey: 'd4.class.l3', yuktaExpr: 'smiling' },
    ],
    choices: [
      {
        id: 'd4_to_veranda',
        textKey: 'd4.class.next',
        subKey: 'd4.class.next_sub',
        tags: [],
        delta: {},
        sfx: 'bell',
        nextScene: 'd4_veranda_finale',
      },
    ],
  },

  d4_veranda_finale: {
    id: 'd4_veranda_finale',
    day: 4,
    env: 'veranda',
    locationKey: 'loc.veranda',
    yukta: { x: 46, scale: 1.0, facing: 'right', outfit: 'home', expression: 'relieved' },
    companion: null,
    tutorTip: null,
    hotspots: [],
    lines: [
      { speaker: 'narrator', textKey: 'd4.end.l1' },
      { speaker: 'yukta', textKey: 'd4.end.l2', yuktaExpr: 'smiling' },
      { speaker: 'meera', textKey: 'd4.end.l3', yuktaExpr: 'warm' },
    ],
    choices: [
      {
        id: 'd4_reveal_ending',
        textKey: 'd4.end.reveal',
        subKey: 'd4.end.reveal_sub',
        tags: [],
        delta: {},
        sfx: 'transition',
        triggerEnding: true,
      },
    ],
  },
};

export const DAY_TITLES = {
  0: { tagKey: 'day.0.tag', titleKey: 'day.0.title', subKey: 'day.0.sub' },
  1: { tagKey: 'day.1.tag', titleKey: 'day.1.title', subKey: 'day.1.sub' },
  2: { tagKey: 'day.2.tag', titleKey: 'day.2.title', subKey: 'day.2.sub' },
  3: { tagKey: 'day.3.tag', titleKey: 'day.3.title', subKey: 'day.3.sub' },
  4: { tagKey: 'day.4.tag', titleKey: 'day.4.title', subKey: 'day.4.sub' },
};
