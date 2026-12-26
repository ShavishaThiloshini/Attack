import React, { useEffect, useRef, useState } from 'react';
import { AttackSprite } from './components/AttackSprite';
import {
  BEHAVIORS,
  BEHAVIOR_TO_ANIMATION,
  createBehaviorEngine,
} from './animations/behaviorEngine';

function App() {
  const [behavior, setBehavior] = useState(BEHAVIORS.IDLE);
  const [facing] = useState('right');
  const engineRef = useRef(null);

  useEffect(() => {
    const engine = createBehaviorEngine({
      initialBehavior: BEHAVIORS.IDLE,
      onChange: (snapshot) => {
        setBehavior(snapshot.behavior);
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
