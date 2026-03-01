import { useEffect } from 'react';

// Simple sound manager using standard HTML5 Audio
// Using placeholder sounds from public CDNs or generated base64 if needed.
// For now, we will use a silent approach or simple beeps if no assets are available, 
// but I will try to use some generic sound effects.

const SOUNDS = {
  hover: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3', // Paper rustle
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', // Typewriter key / stamp
  open: 'https://assets.mixkit.co/active_storage/sfx/2406/2406-preview.mp3', // Book open
  bgm: 'https://assets.mixkit.co/active_storage/sfx/115/115-preview.mp3', // Ambient (placeholder)
  rain: 'https://assets.mixkit.co/active_storage/sfx/2515/2515-preview.mp3', // Heavy rain
};

export const playSound = (type: keyof typeof SOUNDS) => {
  try {
    const audio = new Audio(SOUNDS[type]);
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio play failed (user interaction required first)', e));
  } catch (e) {
    // Ignore audio errors
  }
};

export const playLoop = (type: keyof typeof SOUNDS) => {
  try {
    const audio = new Audio(SOUNDS[type]);
    audio.volume = 0.2;
    audio.loop = true;
    audio.play().catch(e => console.log('Audio loop failed (user interaction required first)', e));
    return audio;
  } catch (e) {
    return null;
  }
};

export const useSound = (type: keyof typeof SOUNDS) => {
  return () => playSound(type);
};
