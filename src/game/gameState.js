/**
 * FOUR DAYS — Core Game State, Resource Bounds & Ending Evaluator
 *
 * Initial resources:
 *   Money:      ₹40
 *   Comfort:    72
 *   Privacy:    70
 *   Attendance: 100
 */

export const INITIAL_RESOURCES = {
  money: 40,
  comfort: 72,
  privacy: 70,
  attendance: 100,
};

export function clampResources(res) {
  return {
    money: Math.max(0, Math.round(res.money)),
    comfort: Math.max(0, Math.min(100, Math.round(res.comfort))),
    privacy: Math.max(0, Math.min(100, Math.round(res.privacy))),
    attendance: Math.max(0, Math.min(100, Math.round(res.attendance))),
  };
}

export function applyDelta(current, delta = {}) {
  return clampResources({
    money: current.money + (delta.money || 0),
    comfort: current.comfort + (delta.comfort || 0),
    privacy: current.privacy + (delta.privacy || 0),
    attendance: current.attendance + (delta.attendance || 0),
  });
}

export function createInitialGameState(mode = 'full') {
  return {
    mode, // 'demo' | 'full'
    day: mode === 'demo' ? 0 : 1,
    sceneId: mode === 'demo' ? 'demo_bedroom' : 'd1_bedroom',
    lineIndex: 0,
    resources: { ...INITIAL_RESOURCES },
    flags: {},
    energy: 68, score: 0, rounds: {}, inventory: {}, design: null,
    inspectedHotspots: [],
    choiceHistory: [],
    endingId: null,
    demoComplete: false,
    tutorTipKey: mode === 'demo' ? 'demo_welcome' : 'd1_intro',
    activeHotspotLine: null,
    chapterCardShown: true,
    lastDelta: null,
    deltaNonce: 0,
  };
}

/**
 * Evaluates which of the four thoughtful endings the player reaches.
 * Importantly, endings reflect BOTH Yukta's choices and the institutional
 * infrastructure around her — never blaming Yukta for systemic barriers.
 */
export function evaluateEnding(state) {
  const { resources, flags } = state;
  const allyScore =
    (flags.toldMother ? 1 : 0) +
    (flags.borrowedFromAnanya ? 1 : 0) +
    (flags.spokeToShalini ? 1 : 0) +
    (flags.helpedRiya ? 1 : 0) +
    (flags.draftedSupplyNote ? 2 : 0) +
    (flags.dadiSupport ? 1 : 0);

  // Collective support + naming the practical need unlocks institutional change
  if (flags.draftedSupplyNote && allyScore >= 3 && resources.attendance >= 75) {
    return 'shared_shelf';
  }

  // Missing water/privacy/affordability forced Yukta away from school too often
  if (resources.attendance < 65 || (resources.comfort < 36 && resources.privacy < 40)) {
    return 'empty_desk';
  }

  // Strong grades & composure, yet carried almost entirely alone
  if (allyScore <= 1 && resources.attendance >= 75) {
    return 'carried_quietly';
  }

  // Warm relationships & dignity held up, even though school facilities lag
  return 'small_light';
}
