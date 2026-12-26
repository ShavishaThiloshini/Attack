import React, { useEffect, useRef, useState } from 'react';
import { AttackSprite } from './components/AttackSprite';
import { SettingsWindow } from './pages/SettingsWindow';
import {
  BEHAVIORS,
  BEHAVIOR_TO_ANIMATION,
  createBehaviorEngine,
} from './animations/behaviorEngine';

const CLICK_MESSAGES = [
  'Meow! Need a break?',
  'Purr... keep going!',
  'Hi there, friend!',
  'Don’t forget to smile!',
  'Stretch those paws!',
  'I’m watching over you!',
];

const DOUBLE_CLICK_DELAY_MS = 260;
const MESSAGE_DURATION_MS = 3500;

function pickRandomMessage() {
  return CLICK_MESSAGES[Math.floor(Math.random() * CLICK_MESSAGES.length)];
}

const VALID_DIRECTIONS = new Set([
  'north',
  'south',
  'east',
  'west',
  'north-east',
  'north-west',
  'south-east',
  'south-west',
  'left',
  'right',
]);

function CharacterCompanion() {
  const [behavior, setBehavior] = useState(BEHAVIORS.IDLE);
  const [facing, setFacing] = useState('south');
  const [speechText, setSpeechText] = useState(null);

  const engineRef = useRef(null);
  const clickTimerRef = useRef(null);
  const messageTimerRef = useRef(null);
  const isFollowingRef = useRef(false);
  const dragStateRef = useRef({ active: false, moved: false, lastX: 0, lastY: 0, startX: 0, startY: 0 });

  const clearInteractionTimers = () => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
    if (messageTimerRef.current) {
      clearTimeout(messageTimerRef.current);
      messageTimerRef.current = null;
    }
  };

  useEffect(() => {
    document.title = '';

    const handleWindowMouseMove = (e) => {
      const drag = dragStateRef.current;
      if (!drag.active) return;
      const totalDist = Math.hypot(e.screenX - drag.startX, e.screenY - drag.startY);
      if (!drag.moved && totalDist < 5) return;
      drag.moved = true;
      const dx = e.screenX - drag.lastX;
      const dy = e.screenY - drag.lastY;
      drag.lastX = e.screenX;
      drag.lastY = e.screenY;
      if (dx !== 0 || dy !== 0) {
        window.attackAPI?.moveWindowBy?.(dx, dy);
      }
    };

    const handleWindowMouseUp = () => {
      dragStateRef.current.active = false;
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);

    const unsubscribeFacing = window.attackAPI?.onFacingChange?.((nextFacing) => {
      if (typeof nextFacing === 'string' && VALID_DIRECTIONS.has(nextFacing.toLowerCase())) {
        setFacing(nextFacing.toLowerCase());
      }
    });

    const unsubscribeFollowComplete = window.attackAPI?.onFollowComplete?.(() => {
      isFollowingRef.current = false;
      engineRef.current?.releaseLock();
    });

    const unsubscribeStateChange = window.attackAPI?.onStateChange?.((state) => {
      if (!state) return;
      if (state.catPaused) {
        isFollowingRef.current = false;
        engineRef.current?.pause();
      } else {
        engineRef.current?.resume();
      }
    });

    const engine = createBehaviorEngine({
      initialBehavior: BEHAVIORS.IDLE,
      onChange: (snapshot) => {
        setBehavior(snapshot.behavior);
        if (snapshot.locked || isFollowingRef.current) return;
        if (!snapshot.paused && snapshot.behavior === BEHAVIORS.WALKING) {
          window.attackAPI?.startRoaming?.().catch(() => {});
        } else {
          window.attackAPI?.stopMovement?.().catch(() => {});
        }
      },
    });
    engineRef.current = engine;

    let active = true;

    async function bootstrap() {
      if (window.attackAPI) {
        try {
          const state = await window.attackAPI.getState();
          if (active && state && state.catPaused) {
            engine.pause();
            return;
          }
        } catch {
          // Fall back to starting autonomous behaviour
        }
      }
      if (active) {
        engine.start();
      }
    }

    bootstrap();

    return () => {
      active = false;
      clearInteractionTimers();
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
      window.attackAPI?.stopMovement?.().catch(() => {});
      if (typeof unsubscribeFacing === 'function') unsubscribeFacing();
      if (typeof unsubscribeFollowComplete === 'function') unsubscribeFollowComplete();
      if (typeof unsubscribeStateChange === 'function') unsubscribeStateChange();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.screenX,
      startY: e.screenY,
      lastX: e.screenX,
      lastY: e.screenY,
    };
  };

  const handleSingleClick = () => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    if (isFollowingRef.current) return;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);

    clickTimerRef.current = setTimeout(() => {
      clickTimerRef.current = null;
      const engine = engineRef.current;
      const msg = pickRandomMessage();
      setSpeechText(msg);
      engine?.setBehavior(BEHAVIORS.MESSAGE, { lock: true });

      if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
      messageTimerRef.current = setTimeout(() => {
        messageTimerRef.current = null;
        setSpeechText(null);
        engine?.releaseLock();
      }, MESSAGE_DURATION_MS);
    }, DOUBLE_CLICK_DELAY_MS);
  };

  const handleDoubleClick = () => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
    if (messageTimerRef.current) {
      clearTimeout(messageTimerRef.current);
      messageTimerRef.current = null;
    }
    setSpeechText(null);

    if (isFollowingRef.current) return;
    isFollowingRef.current = true;
    engineRef.current?.setBehavior(BEHAVIORS.FOLLOWING, { lock: true });
    window.attackAPI?.startFollowing?.().catch(() => {
      isFollowingRef.current = false;
      engineRef.current?.releaseLock();
    });
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
  };

  const handleOpenSettings = (e) => {
    e.stopPropagation();
    window.attackAPI?.openSettings?.('overview').catch(() => {});
  };

  const animationState = BEHAVIOR_TO_ANIMATION[behavior] || 'idle';

  return (
    <main
      className="character-shell"
      aria-label="Attack Companion"
      onMouseDown={handleMouseDown}
      onContextMenu={handleContextMenu}
    >
      <button
        type="button"
        className="settings-trigger-btn"
        title="Open Settings"
        aria-label="Open Settings"
        onMouseDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        onClick={handleOpenSettings}
      >
        ⚙
      </button>
      {speechText && (
        <div className="speech-bubble" role="status" aria-live="polite">
          {speechText}
        </div>
      )}
      <div
        className="sprite-hit-area"
        onClick={handleSingleClick}
        onDoubleClick={handleDoubleClick}
      >
        <AttackSprite state={animationState} facing={facing} size={144} />
      </div>
    </main>
  );
}

function App() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('view') === 'settings') {
    return <SettingsWindow initialSection={params.get('section') || 'overview'} />;
  }
  return <CharacterCompanion />;
}

export default App;
