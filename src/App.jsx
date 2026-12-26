import React, { useEffect, useState } from 'react';
import { AttackSprite } from './components/AttackSprite';
import { ANIMATION_STATES } from './animations/attackAnimations';

function App() {
  const [behavior] = useState(ANIMATION_STATES.IDLE);
  const [facing] = useState('right');

  useEffect(() => {
    if (!window.attackAPI) return;
    window.attackAPI.ping().catch(() => {
      // Keep UI quiet in the transparent companion window
    });
  }, []);

  return (
    <main className="character-shell" aria-label="Attack Companion">
      <AttackSprite state={behavior} facing={facing} size={144} />
    </main>
  );
}

export default App;
