export const ANIMATION_STATES = {
  IDLE: 'idle',
  WALKING: 'walking',
  SITTING: 'sitting',
  SLEEPING: 'sleeping',
  STRETCHING: 'stretching',
  PLAYING: 'playing',
  WATCHING: 'watching',
  CLIMBING: 'climbing',
  FOLLOWING: 'following',
};

export const ANIMATION_CONFIG = {
  [ANIMATION_STATES.IDLE]: { fps: 3, frameCount: 4, loop: true },
  [ANIMATION_STATES.WALKING]: { fps: 8, frameCount: 4, loop: true },
  [ANIMATION_STATES.SITTING]: { fps: 2, frameCount: 2, loop: true },
  [ANIMATION_STATES.SLEEPING]: { fps: 1.5, frameCount: 3, loop: true },
  [ANIMATION_STATES.STRETCHING]: { fps: 3, frameCount: 3, loop: true },
  [ANIMATION_STATES.PLAYING]: { fps: 7, frameCount: 4, loop: true },
  [ANIMATION_STATES.WATCHING]: { fps: 2, frameCount: 2, loop: true },
  [ANIMATION_STATES.CLIMBING]: { fps: 6, frameCount: 4, loop: true },
  [ANIMATION_STATES.FOLLOWING]: { fps: 9, frameCount: 4, loop: true },
};

export function getAnimationConfig(state) {
  const key = typeof state === 'string' ? state.toLowerCase() : ANIMATION_STATES.IDLE;
  return ANIMATION_CONFIG[key] || ANIMATION_CONFIG[ANIMATION_STATES.IDLE];
}
