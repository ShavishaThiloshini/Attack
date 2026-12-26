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

const spriteModules = import.meta.glob('../assets/sprites/**/*.png', {
  eager: true,
  import: 'default',
});

function getSortedFrames(folderPrefix) {
  const prefix = `../assets/sprites/${folderPrefix}/`;
  return Object.keys(spriteModules)
    .filter((key) => key.startsWith(prefix))
    .sort()
    .map((key) => spriteModules[key]);
}

const IDLE_ROTATIONS = {
  south: spriteModules['../assets/sprites/idle/south.png'],
  north: spriteModules['../assets/sprites/idle/north.png'],
  east: spriteModules['../assets/sprites/idle/east.png'],
  west: spriteModules['../assets/sprites/idle/west.png'],
  'south-east': spriteModules['../assets/sprites/idle/south-east.png'],
  'south-west': spriteModules['../assets/sprites/idle/south-west.png'],
  'north-east': spriteModules['../assets/sprites/idle/north-east.png'],
  'north-west': spriteModules['../assets/sprites/idle/north-west.png'],
};

const SITTING_FRAMES = getSortedFrames('sitting');
const SLEEPING_FRAMES = getSortedFrames('sleeping');
const STRETCHING_FRAMES = getSortedFrames('stretching');

const WALKING_FRAMES = {
  north: getSortedFrames('walking/north'),
  south: getSortedFrames('walking/south'),
  east: getSortedFrames('walking/east'),
  west: getSortedFrames('walking/west'),
};

const COLLECTION_FOR_STATE = {
  [ANIMATION_STATES.IDLE]: 'idle',
  [ANIMATION_STATES.WALKING]: 'walking',
  [ANIMATION_STATES.FOLLOWING]: 'walking',
  [ANIMATION_STATES.CLIMBING]: 'walking',
  [ANIMATION_STATES.SITTING]: 'sitting',
  [ANIMATION_STATES.WATCHING]: 'sitting',
  [ANIMATION_STATES.PLAYING]: 'sitting',
  message: 'sitting',
  [ANIMATION_STATES.SLEEPING]: 'sleeping',
  [ANIMATION_STATES.STRETCHING]: 'stretching',
};

export const ANIMATION_CONFIG = {
  [ANIMATION_STATES.IDLE]: { fps: 1, frameCount: 1, loop: true },
  [ANIMATION_STATES.WALKING]: { fps: 10, frameCount: WALKING_FRAMES.south.length || 8, loop: true },
  [ANIMATION_STATES.SITTING]: { fps: 6, frameCount: SITTING_FRAMES.length || 9, loop: true },
  [ANIMATION_STATES.SLEEPING]: { fps: 4, frameCount: SLEEPING_FRAMES.length || 9, loop: false },
  [ANIMATION_STATES.STRETCHING]: { fps: 6, frameCount: STRETCHING_FRAMES.length || 9, loop: true },
  [ANIMATION_STATES.PLAYING]: { fps: 6, frameCount: SITTING_FRAMES.length || 9, loop: true },
  [ANIMATION_STATES.WATCHING]: { fps: 6, frameCount: SITTING_FRAMES.length || 9, loop: true },
  [ANIMATION_STATES.CLIMBING]: { fps: 10, frameCount: WALKING_FRAMES.north.length || 8, loop: true },
  [ANIMATION_STATES.FOLLOWING]: { fps: 12, frameCount: WALKING_FRAMES.south.length || 8, loop: true },
};

export function normalizeDirection(direction) {
  const dir = typeof direction === 'string' ? direction.toLowerCase() : 'south';
  if (dir === 'left') return 'west';
  if (dir === 'right') return 'east';
  if (IDLE_ROTATIONS[dir]) return dir;
  return 'south';
}

function toCardinalDirection(direction) {
  const dir = normalizeDirection(direction);
  if (dir === 'north' || dir === 'south' || dir === 'east' || dir === 'west') {
    return dir;
  }
  if (dir.includes('east')) return 'east';
  if (dir.includes('west')) return 'west';
  if (dir.startsWith('north')) return 'north';
  return 'south';
}

export function getAnimationConfig(state) {
  const key = typeof state === 'string' ? state.toLowerCase() : ANIMATION_STATES.IDLE;
  return ANIMATION_CONFIG[key] || ANIMATION_CONFIG[ANIMATION_STATES.IDLE];
}

export function getSpriteFrames(state, direction = 'south') {
  const key = typeof state === 'string' ? state.toLowerCase() : ANIMATION_STATES.IDLE;
  const collection = COLLECTION_FOR_STATE[key] || 'idle';

  if (collection === 'walking') {
    const cardinal = toCardinalDirection(direction);
    return WALKING_FRAMES[cardinal] || WALKING_FRAMES.south;
  }
  if (collection === 'sitting') return SITTING_FRAMES;
  if (collection === 'sleeping') return SLEEPING_FRAMES;
  if (collection === 'stretching') return STRETCHING_FRAMES;

  const normalizedDir = normalizeDirection(direction);
  const idleFrame = IDLE_ROTATIONS[normalizedDir] || IDLE_ROTATIONS.south;
  return idleFrame ? [idleFrame] : [];
}

export function getAllSpriteUrls() {
  return Object.values(spriteModules);
}
