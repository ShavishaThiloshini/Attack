const { screen } = require('electron');

const DEFAULT_SPEED_PX_PER_TICK = 4;
const TICK_INTERVAL_MS = 33; // ~30fps smooth window movement

function getCombinedWorkArea() {
  const displays = screen.getAllDisplays();
  if (!displays || displays.length === 0) {
    const primary = screen.getPrimaryDisplay();
    return primary.workArea;
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const d of displays) {
    const { x, y, width, height } = d.workArea;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x + width > maxX) maxX = x + width;
    if (y + height > maxY) maxY = y + height;
  }

  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };
}

function clampToWorkArea(x, y, winWidth, winHeight) {
  const area = getCombinedWorkArea();
  const minX = area.x;
  const maxX = Math.max(area.x, area.x + area.width - winWidth);
  const minY = area.y;
  const maxY = Math.max(area.y, area.y + area.height - winHeight);

  return {
    x: Math.round(Math.min(Math.max(x, minX), maxX)),
    y: Math.round(Math.min(Math.max(y, minY), maxY)),
    bounds: { minX, maxX, minY, maxY },
  };
}

function resolveCardinalDirection(dx, dy, fallback) {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX < 1.5 && absY < 1.5) return fallback;
  if (absX >= absY) {
    return dx < 0 ? 'west' : 'east';
  }
  return dy < 0 ? 'north' : 'south';
}

function createMovementService(getWindow) {
  let moveTimer = null;
  let followStopTimer = null;
  let currentFacing = 'south';
  let target = null;
  let isFollowing = false;

  function stop() {
    if (moveTimer !== null) {
      clearInterval(moveTimer);
      moveTimer = null;
    }
    if (followStopTimer !== null) {
      clearTimeout(followStopTimer);
      followStopTimer = null;
    }
    target = null;
    isFollowing = false;
  }

  function startFollowing({ durationMs, speed = 6, onDirection, onComplete } = {}) {
    if (isFollowing) {
      return null;
    }
    stop();
    isFollowing = true;

    const FOLLOW_DURATION_MS = 15000;
    const followDuration =
      typeof durationMs === 'number' && durationMs > 0
        ? durationMs
        : FOLLOW_DURATION_MS;

    moveTimer = setInterval(() => {
      const win = getWindow();
      if (!win || win.isDestroyed() || !isFollowing) {
        stop();
        return;
      }

      const cursor = screen.getCursorScreenPoint();
      const b = win.getBounds();
      const centerX = b.x + b.width / 2;
      const centerY = b.y + b.height / 2;
      const dx = cursor.x - centerX;
      const dy = cursor.y - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < 18) return;

      const stepX = b.x + (dx / distance) * Math.min(speed, distance);
      const stepY = b.y + (dy / distance) * Math.min(speed, distance);
      const nextPos = clampToWorkArea(stepX, stepY, b.width, b.height);

      const nextFacing = resolveCardinalDirection(dx, dy, currentFacing);
      if (nextFacing !== currentFacing) {
        currentFacing = nextFacing;
        if (typeof onDirection === 'function') {
          onDirection(currentFacing);
        }
      }

      win.setPosition(nextPos.x, nextPos.y, false);
    }, TICK_INTERVAL_MS);

    followStopTimer = setTimeout(() => {
      stop();
      if (typeof onComplete === 'function') {
        onComplete();
      }
    }, followDuration);

    return { durationMs: followDuration, facing: currentFacing };
  }

  function getWindowBounds() {
    const win = getWindow();
    if (!win || win.isDestroyed()) return null;
    return win.getBounds();
  }

  function moveTo(targetX, targetY, { speed = DEFAULT_SPEED_PX_PER_TICK, onDirection } = {}) {
    const win = getWindow();
    if (!win || win.isDestroyed()) return null;

    const bounds = win.getBounds();
    const clamped = clampToWorkArea(targetX, targetY, bounds.width, bounds.height);
    target = { x: clamped.x, y: clamped.y };

    stop();
    target = { x: clamped.x, y: clamped.y };

    moveTimer = setInterval(() => {
      const currentWin = getWindow();
      if (!currentWin || currentWin.isDestroyed() || !target) {
        stop();
        return;
      }

      const b = currentWin.getBounds();
      const dx = target.x - b.x;
      const dy = target.y - b.y;
      const distance = Math.hypot(dx, dy);

      if (distance <= speed) {
        const finalPos = clampToWorkArea(target.x, target.y, b.width, b.height);
        currentWin.setPosition(finalPos.x, finalPos.y, false);
        stop();
        return;
      }

      const nextX = b.x + (dx / distance) * speed;
      const nextY = b.y + (dy / distance) * speed;
      const nextPos = clampToWorkArea(nextX, nextY, b.width, b.height);

      const nextFacing = resolveCardinalDirection(dx, dy, currentFacing);
      if (nextFacing !== currentFacing) {
        currentFacing = nextFacing;
        if (typeof onDirection === 'function') {
          onDirection(currentFacing);
        }
      }

      currentWin.setPosition(nextPos.x, nextPos.y, false);
    }, TICK_INTERVAL_MS);

    return { target, facing: currentFacing };
  }

  function startRoaming({ onDirection } = {}) {
    const win = getWindow();
    if (!win || win.isDestroyed()) return null;

    const b = win.getBounds();
    const primaryArea = screen.getDisplayMatching(b).workArea;
    const minX = primaryArea.x;
    const maxX = Math.max(minX, primaryArea.x + primaryArea.width - b.width);
    const minY = primaryArea.y;
    const maxY = Math.max(minY, primaryArea.y + primaryArea.height - b.height);

    // Pick a random horizontal destination with subtle vertical variation near the bottom edge
    const randomX = minX + Math.random() * (maxX - minX);
    const bottomY = maxY;
    const randomY = Math.random() < 0.7 ? bottomY : minY + Math.random() * (maxY - minY);

    return moveTo(randomX, randomY, { onDirection });
  }

  function getScreenInfo() {
    return {
      workArea: getCombinedWorkArea(),
      displays: screen.getAllDisplays().map((d) => ({
        id: d.id,
        workArea: d.workArea,
      })),
      windowBounds: getWindowBounds(),
      facing: currentFacing,
      climbingFallback: 'boundary-roaming',
    };
  }

  function moveBy(dx, dy) {
    const win = getWindow();
    if (!win || win.isDestroyed()) return null;
    const b = win.getBounds();
    const nextPos = clampToWorkArea(b.x + dx, b.y + dy, b.width, b.height);
    win.setPosition(nextPos.x, nextPos.y, false);
    return nextPos;
  }

  return {
    startRoaming,
    startFollowing,
    moveTo,
    moveBy,
    stop,
    getScreenInfo,
    getFacing: () => currentFacing,
  };
}

module.exports = {
  createMovementService,
  clampToWorkArea,
  getCombinedWorkArea,
};
