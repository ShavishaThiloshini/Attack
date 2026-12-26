import React, { useEffect, useRef } from 'react';
import { ATTACK_PALETTE, SPRITE_SIZE } from '../assets/attackPalette';
import { ANIMATION_STATES, getAnimationConfig } from '../animations/attackAnimations';

/**
 * Draws a crisp 16-bit style tabby cat ("Attack") on a 32x32 pixel grid
 * with transparent background for each animation state and frame.
 */
function drawAttackFrame(ctx, state, frame) {
  ctx.clearRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);

  const px = (x, y, colorKey, w = 1, h = 1) => {
    const hex = ATTACK_PALETTE[colorKey];
    if (!hex) return;
    ctx.fillStyle = hex;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const normalized = (state || ANIMATION_STATES.IDLE).toLowerCase();
  const isSleeping = normalized === ANIMATION_STATES.SLEEPING;
  const isSitting = normalized === ANIMATION_STATES.SITTING || normalized === ANIMATION_STATES.WATCHING;
  const isWalking = normalized === ANIMATION_STATES.WALKING || normalized === ANIMATION_STATES.FOLLOWING;
  const isStretching = normalized === ANIMATION_STATES.STRETCHING;
  const isPlaying = normalized === ANIMATION_STATES.PLAYING;
  const isClimbing = normalized === ANIMATION_STATES.CLIMBING;

  // Vertical bob / squash offsets per state
  let headY = 0;
  let bodyY = 0;
  let tailShift = 0;

  if (normalized === ANIMATION_STATES.IDLE) {
    bodyY = frame === 1 || frame === 2 ? 1 : 0;
    headY = frame === 2 ? 1 : 0;
    tailShift = frame % 2 === 0 ? 0 : 1;
  } else if (isWalking) {
    bodyY = frame % 2 === 0 ? 0 : -1;
    headY = frame % 2 === 0 ? 0 : -1;
    tailShift = frame % 2 === 0 ? -1 : 1;
  } else if (isPlaying) {
    bodyY = frame === 1 ? -2 : frame === 3 ? -1 : 0;
    headY = bodyY;
    tailShift = frame % 2 === 0 ? 2 : -1;
  } else if (isStretching) {
    bodyY = frame === 1 ? 2 : frame === 2 ? 1 : 0;
    headY = frame === 1 ? 3 : 1;
    tailShift = -1;
  } else if (isSitting) {
    tailShift = frame === 1 ? 1 : 0;
  } else if (isSleeping) {
    bodyY = frame === 1 ? 1 : 0;
  }

  // Sleeping curled-up pose
  if (isSleeping) {
    // Curled body
    px(7, 20 + bodyY, 'o', 18, 8);
    px(8, 21 + bodyY, 'b', 16, 6);
    px(10, 21 + bodyY, 'h', 10, 2);
    // Tabby stripes
    px(12, 21 + bodyY, 's', 2, 3);
    px(16, 21 + bodyY, 's', 2, 3);
    px(20, 22 + bodyY, 's', 2, 2);
    // Cream belly edge
    px(10, 26 + bodyY, 'c', 9, 1);
    // Ears
    px(9, 18 + bodyY, 'o', 3, 2);
    px(10, 19 + bodyY, 'p', 1, 1);
    px(14, 18 + bodyY, 'o', 3, 2);
    px(15, 19 + bodyY, 'p', 1, 1);
    // Closed eyes
    px(10, 23 + bodyY, 'o', 2, 1);
    px(14, 23 + bodyY, 'o', 2, 1);
    px(13, 24 + bodyY, 'p', 1, 1);
    // Curled fluffy striped tail
    px(22, 24 + bodyY, 'b', 4, 2);
    px(24, 23 + bodyY, 's', 2, 2);
    px(25, 25 + bodyY, 'c', 1, 1);
    // Floating Zzz
    const zOffset = frame;
    px(19 + zOffset, 13 - zOffset, 'z', 3, 1);
    px(20 + zOffset, 14 - zOffset, 'z', 1, 1);
    px(19 + zOffset, 15 - zOffset, 'z', 3, 1);
    return;
  }

  // Fluffy striped tail
  const tailBaseY = (isSitting ? 22 : 17) + bodyY;
  px(4, tailBaseY - 4 + tailShift, 's', 2, 2);
  px(5, tailBaseY - 2 + tailShift, 'b', 2, 3);
  px(6, tailBaseY, 's', 2, 2);
  px(7, tailBaseY + 1, 'b', 2, 2);
  px(4, tailBaseY - 5 + tailShift, 'c', 1, 1); // cream tip

  // Body (slim, normal-sized)
  const bTop = (isSitting ? 16 : 16) + bodyY;
  const bHeight = isSitting ? 9 : isStretching ? 6 : 7;
  const bLeft = isClimbing ? 11 : 9;
  const bWidth = isClimbing ? 10 : isStretching ? 15 : 13;

  px(bLeft - 1, bTop, 'o', bWidth + 2, bHeight + 1);
  px(bLeft, bTop + 1, 'b', bWidth, bHeight - 1);
  px(bLeft + 1, bTop + 1, 'h', bWidth - 4, 2);

  // Dark brown tabby stripes on back
  px(bLeft + 2, bTop + 1, 's', 2, 3);
  px(bLeft + 6, bTop + 1, 's', 2, 3);
  if (bWidth >= 12) {
    px(bLeft + 10, bTop + 1, 's', 2, 2);
  }

  // Cream chest accent
  px(bLeft + bWidth - 4, bTop + 2, 'c', 3, Math.max(3, bHeight - 3));

  // Legs / Paws
  const legY = bTop + bHeight;
  if (isWalking || isClimbing) {
    const step = frame % 2 === 0 ? 1 : -1;
    // Back legs
    px(bLeft + 1 + step, legY, 'b', 2, 4);
    px(bLeft + 1 + step, legY + 3, 'c', 2, 1);
    px(bLeft + 4 - step, legY, 's', 2, 4);
    px(bLeft + 4 - step, legY + 3, 'c', 2, 1);
    // Front legs
    px(bLeft + bWidth - 5 - step, legY, 'b', 2, 4);
    px(bLeft + bWidth - 5 - step, legY + 3, 'c', 2, 1);
    px(bLeft + bWidth - 2 + step, legY, 's', 2, 4);
    px(bLeft + bWidth - 2 + step, legY + 3, 'c', 2, 1);
  } else if (isSitting) {
    px(bLeft + 2, legY, 'b', 4, 2);
    px(bLeft + bWidth - 4, legY - 1, 'b', 2, 3);
    px(bLeft + bWidth - 4, legY + 1, 'c', 2, 1);
  } else if (isPlaying) {
    const pawLift = frame % 2 === 0 ? -2 : 0;
    px(bLeft + 1, legY, 'b', 2, 4);
    px(bLeft + 1, legY + 3, 'c', 2, 1);
    px(bLeft + bWidth - 3, legY + pawLift, 'b', 2, 3);
    px(bLeft + bWidth - 3, legY + 2 + pawLift, 'c', 2, 1);
  } else {
    // Standing / idle / stretching
    px(bLeft + 1, legY, 'b', 2, 4);
    px(bLeft + 1, legY + 3, 'c', 2, 1);
    px(bLeft + 4, legY, 'b', 2, 3);
    px(bLeft + 4, legY + 2, 'c', 2, 1);
    px(bLeft + bWidth - 4, legY, 'b', 2, 4);
    px(bLeft + bWidth - 4, legY + 3, 'c', 2, 1);
    px(bLeft + bWidth - 1, legY, 'b', 2, 3);
    px(bLeft + bWidth - 1, legY + 2, 'c', 2, 1);
  }

  // Head
  const hLeft = (isClimbing ? 11 : 15) + (isStretching ? 2 : 0);
  const hTop = 8 + headY;
  // Outline + caramel fill
  px(hLeft, hTop, 'o', 11, 9);
  px(hLeft + 1, hTop + 1, 'b', 9, 7);
  px(hLeft + 2, hTop + 1, 'h', 5, 2);

  // Forehead tabby "M" stripes
  px(hLeft + 3, hTop + 1, 's', 1, 2);
  px(hLeft + 5, hTop + 1, 's', 1, 3);
  px(hLeft + 7, hTop + 1, 's', 1, 2);

  // Pointed ears with pink inner ear
  px(hLeft + 1, hTop - 3, 'o', 3, 3);
  px(hLeft + 2, hTop - 2, 'p', 1, 2);
  px(hLeft + 7, hTop - 3, 'o', 3, 3);
  px(hLeft + 8, hTop - 2, 'p', 1, 2);

  // Cream muzzle
  px(hLeft + 3, hTop + 5, 'c', 5, 3);

  // Dark brown eyes (blink on idle frame 3)
  const isBlinking = normalized === ANIMATION_STATES.IDLE && frame === 3;
  if (isBlinking) {
    px(hLeft + 2, hTop + 4, 'o', 2, 1);
    px(hLeft + 7, hTop + 4, 'o', 2, 1);
  } else {
    px(hLeft + 2, hTop + 3, 'o', 2, 2);
    px(hLeft + 2, hTop + 3, 'w', 1, 1);
    px(hLeft + 7, hTop + 3, 'o', 2, 2);
    px(hLeft + 7, hTop + 3, 'w', 1, 1);
  }

  // Pink nose
  px(hLeft + 5, hTop + 5, 'p', 1, 1);
}

export function AttackSprite({
  state = ANIMATION_STATES.IDLE,
  facing = 'right',
  size = 128,
}) {
  const canvasRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const config = getAnimationConfig(state);
    frameRef.current = 0;
    drawAttackFrame(ctx, state, frameRef.current);

    const intervalMs = Math.max(80, Math.round(1000 / config.fps));
    const timer = setInterval(() => {
      frameRef.current = (frameRef.current + 1) % config.frameCount;
      drawAttackFrame(ctx, state, frameRef.current);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [state]);

  return (
    <canvas
      ref={canvasRef}
      width={SPRITE_SIZE}
      height={SPRITE_SIZE}
      className="attack-sprite"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
      aria-label={`Attack is ${state}`}
    />
  );
}

export default AttackSprite;
