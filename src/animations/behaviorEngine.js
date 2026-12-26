import { ANIMATION_STATES } from './attackAnimations';

export const BEHAVIORS = {
  IDLE: 'IDLE',
  WALKING: 'WALKING',
  SITTING: 'SITTING',
  SLEEPING: 'SLEEPING',
  STRETCHING: 'STRETCHING',
  PLAYING: 'PLAYING',
  WATCHING: 'WATCHING',
  CLIMBING: 'CLIMBING',
  FOLLOWING: 'FOLLOWING',
  MESSAGE: 'MESSAGE',
};

export const BEHAVIOR_TO_ANIMATION = {
  [BEHAVIORS.IDLE]: ANIMATION_STATES.IDLE,
  [BEHAVIORS.WALKING]: ANIMATION_STATES.WALKING,
  [BEHAVIORS.SITTING]: ANIMATION_STATES.SITTING,
  [BEHAVIORS.SLEEPING]: ANIMATION_STATES.SLEEPING,
  [BEHAVIORS.STRETCHING]: ANIMATION_STATES.STRETCHING,
  [BEHAVIORS.PLAYING]: ANIMATION_STATES.PLAYING,
  [BEHAVIORS.WATCHING]: ANIMATION_STATES.WATCHING,
  [BEHAVIORS.CLIMBING]: ANIMATION_STATES.CLIMBING,
  [BEHAVIORS.FOLLOWING]: ANIMATION_STATES.FOLLOWING,
  [BEHAVIORS.MESSAGE]: ANIMATION_STATES.SITTING,
};

const AUTONOMOUS_POOL = [
  { behavior: BEHAVIORS.IDLE, weight: 25, minMs: 4000, maxMs: 9000 },
  { behavior: BEHAVIORS.WALKING, weight: 22, minMs: 4000, maxMs: 8000 },
  { behavior: BEHAVIORS.SITTING, weight: 15, minMs: 5000, maxMs: 11000 },
  { behavior: BEHAVIORS.SLEEPING, weight: 10, minMs: 60000, maxMs: 60000 },
  { behavior: BEHAVIORS.STRETCHING, weight: 8, minMs: 3000, maxMs: 5000 },
  { behavior: BEHAVIORS.PLAYING, weight: 10, minMs: 4000, maxMs: 7000 },
  { behavior: BEHAVIORS.WATCHING, weight: 10, minMs: 4000, maxMs: 8000 },
];

const TRANSITION_COOLDOWN_MS = 600;

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickNextAutonomousBehavior(currentBehavior) {
  const candidates = AUTONOMOUS_POOL.filter((item) => item.behavior !== currentBehavior);
  const totalWeight = candidates.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const item of candidates) {
    roll -= item.weight;
    if (roll <= 0) {
      return {
        behavior: item.behavior,
        durationMs: randomBetween(item.minMs, item.maxMs),
      };
    }
  }

  const fallback = candidates[0] || AUTONOMOUS_POOL[0];
  return {
    behavior: fallback.behavior,
    durationMs: randomBetween(fallback.minMs, fallback.maxMs),
  };
}

export function createBehaviorEngine({ onChange, initialBehavior = BEHAVIORS.IDLE } = {}) {
  let current = initialBehavior;
  let paused = false;
  let locked = false; // prevents autonomous overrides during FOLLOWING / MESSAGE
  let timer = null;
  let lastChangeAt = 0;

  function emit() {
    if (typeof onChange === 'function') {
      onChange({
        behavior: current,
        animation: BEHAVIOR_TO_ANIMATION[current] || ANIMATION_STATES.IDLE,
        paused,
        locked,
      });
    }
  }

  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function scheduleNext(durationMs) {
    clearTimer();
    if (paused || locked) return;

    timer = setTimeout(() => {
      if (paused || locked) return;
      const next = pickNextAutonomousBehavior(current);
      current = next.behavior;
      lastChangeAt = Date.now();
      emit();
      scheduleNext(next.durationMs);
    }, Math.max(TRANSITION_COOLDOWN_MS, durationMs));
  }

  function start() {
    if (paused || locked) return;
    emit();
    const next = pickNextAutonomousBehavior(current);
    scheduleNext(next.durationMs);
  }

  function setBehavior(behavior, { lock = false, durationMs = null } = {}) {
    if (!BEHAVIORS[behavior]) return false;
    clearTimer();
    current = behavior;
    locked = Boolean(lock);
    lastChangeAt = Date.now();
    emit();

    if (!paused && !locked && typeof durationMs === 'number') {
      scheduleNext(durationMs);
    }
    return true;
  }

  function releaseLock() {
    if (!locked) return;
    locked = false;
    if (!paused) {
      const next = pickNextAutonomousBehavior(current);
      scheduleNext(next.durationMs);
    }
    emit();
  }

  function pause() {
    if (paused) return;
    paused = true;
    clearTimer();
    emit();
  }

  function resume() {
    if (!paused) return;
    paused = false;
    emit();
    if (!locked) {
      const next = pickNextAutonomousBehavior(current);
      scheduleNext(next.durationMs);
    }
  }

  function destroy() {
    clearTimer();
  }

  function getSnapshot() {
    return {
      behavior: current,
      animation: BEHAVIOR_TO_ANIMATION[current] || ANIMATION_STATES.IDLE,
      paused,
      locked,
      lastChangeAt,
    };
  }

  return {
    start,
    setBehavior,
    releaseLock,
    pause,
    resume,
    destroy,
    getSnapshot,
  };
}
