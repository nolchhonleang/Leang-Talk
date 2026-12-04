import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import VideoRoom from './components/VideoRoom';
import { UserSettings } from './types';

function parseRoomIdFromHash(): string | null {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return raw || null;
}

function App() {
  const [user, setUser] = useState<UserSettings | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = parseRoomIdFromHash();
    if (fromHash) {
      setRoomId(fromHash);
    }
  }, []);

  const handleJoin = (settings: UserSettings, joinedRoomId: string) => {
    setUser(settings);
    setRoomId(joinedRoomId);
    window.location.hash = joinedRoomId;

    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLeave = () => {
    setUser(null);
    setRoomId(null);
    window.location.hash = '';
    window.location.reload();
  };

  if (!user || !roomId) {
    return <WelcomeScreen onJoin={handleJoin} initialRoomId={roomId} />;
  }

  return <VideoRoom user={user} roomId={roomId} onLeave={handleLeave} />;
}

export default App;
