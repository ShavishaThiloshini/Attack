import React, { useEffect, useRef, useState } from 'react';
import { AttackSprite } from './components/AttackSprite';
import {
  BEHAVIORS,
  BEHAVIOR_TO_ANIMATION,
  createBehaviorEngine,
} from './animations/behaviorEngine';

function App() {
  const [behavior, setBehavior] = useState(BEHAVIORS.IDLE);
  const [facing, setFacing] = useState('right');
  const engineRef = useRef(null);

  useEffect(() => {
    const unsubscribeFacing = window.attackAPI?.onFacingChange?.((nextFacing) => {
      if (nextFacing === 'left' || nextFacing === 'right') {
        setFacing(nextFacing);
      }
    });

    const engine = createBehaviorEngine({
      initialBehavior: BEHAVIORS.IDLE,
      onChange: (snapshot) => {
        setBehavior(snapshot.behavior);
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
      window.attackAPI?.stopMovement?.().catch(() => {});
      if (typeof unsubscribeFacing === 'function') unsubscribeFacing();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const animationState = BEHAVIOR_TO_ANIMATION[behavior] || 'idle';

  return (
    <main className="character-shell" aria-label="Attack Companion">
      <AttackSprite state={animationState} facing={facing} size={144} />
    </main>
  );
}

export default App;
