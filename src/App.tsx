/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import LoadingScreen from './components/LoadingScreen';
import EntryPage from './components/EntryPage';
import InvestigationBoard from './components/InvestigationBoard';
import WorldPage from './components/WorldPage';
import { playLoop } from './utils/sound';

type AppState = 'loading' | 'entry' | 'loading_board' | 'board' | 'world';

export default function App() {
  const [state, setState] = useState<AppState>('loading');
  const [investigatorName, setInvestigatorName] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const rainAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Start rain sound loop
    const audio = playLoop('rain');
    if (audio) {
      rainAudioRef.current = audio;
      audio.muted = isMuted;
    }

    // If autoplay was blocked, try again on first interaction
    const handleInteraction = () => {
      if (rainAudioRef.current && rainAudioRef.current.paused) {
        rainAudioRef.current.play().catch(() => {});
      }
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);

    return () => {
      if (rainAudioRef.current) {
        rainAudioRef.current.pause();
        rainAudioRef.current = null;
      }
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  useEffect(() => {
    if (rainAudioRef.current) {
      rainAudioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleInitialLoadComplete = useCallback(() => {
    setState('entry');
  }, []);

  const handleEntry = useCallback((name: string) => {
    setInvestigatorName(name);
    setState('loading_board');
  }, []);

  const handleBoardLoadComplete = useCallback(() => {
    setState('board');
  }, []);

  return (
    <>
      {state === 'loading' && (
        <LoadingScreen onComplete={handleInitialLoadComplete} />
      )}
      
      {state === 'entry' && (
        <EntryPage onEnter={handleEntry} />
      )}

      {state === 'loading_board' && (
        <LoadingScreen 
          onComplete={handleBoardLoadComplete} 
          investigatorName={investigatorName} 
        />
      )}

      {state === 'board' && (
        <InvestigationBoard 
          investigatorName={investigatorName} 
          onOpenWorld={() => setState('world')}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(!isMuted)}
        />
      )}

      {state === 'world' && (
        <WorldPage onBack={() => setState('board')} />
      )}
    </>
  );
}
