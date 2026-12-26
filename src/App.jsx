import React, { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState('Connecting...');

  useEffect(() => {
    let active = true;

    async function checkBridge() {
      if (!window.attackAPI) {
        if (active) setStatus('Browser preview');
        return;
      }

      try {
        const reply = await window.attackAPI.ping();
        if (active) setStatus(reply === 'pong' ? 'Ready' : 'Connected');
      } catch {
        if (active) setStatus('Bridge error');
      }
    }

    checkBridge();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="character-shell" aria-label="Attack Companion">
      <div className="character-badge">
        <span className="character-name">Attack</span>
        <span className="character-status">{status}</span>
      </div>
    </main>
  );
}

export default App;
