import React, { useEffect, useMemo, useState } from 'react';
import {
  ANIMATION_STATES,
  getAllSpriteUrls,
  getAnimationConfig,
  getSpriteFrames,
} from '../animations/attackAnimations';

let preloaded = false;

function preloadAllSprites() {
  if (preloaded || typeof Image === 'undefined') return;
  preloaded = true;
  for (const url of getAllSpriteUrls()) {
    const img = new Image();
    img.src = url;
  }
}

export function AttackSprite({
  state = ANIMATION_STATES.IDLE,
  facing = 'south',
  direction,
  size = 144,
}) {
  const activeDirection = direction || facing || 'south';
  const frames = useMemo(
    () => getSpriteFrames(state, activeDirection),
    [state, activeDirection]
  );
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    preloadAllSprites();
  }, []);

  useEffect(() => {
    setFrameIndex(0);
    if (frames.length <= 1) return undefined;

    const config = getAnimationConfig(state);
    const intervalMs = Math.max(60, Math.round(1000 / config.fps));
    const timer = setInterval(() => {
      setFrameIndex((prev) => {
        if (!config.loop && prev >= frames.length - 1) {
          clearInterval(timer);
          return prev;
        }
        return (prev + 1) % frames.length;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [state, frames]);

  const safeIndex = frames.length > 0 ? frameIndex % frames.length : 0;
  const src = frames[safeIndex] || null;

  if (!src) return null;

  return (
    <img
      src={src}
      alt={`Attack is ${state}`}
      draggable={false}
      className="attack-sprite"
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    />
  );
}

export default AttackSprite;
