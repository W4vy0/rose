import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { playSound } from '../utils/sound';

interface LoadingScreenProps {
  onComplete: () => void;
  investigatorName?: string;
}

export default function LoadingScreen({ onComplete, investigatorName }: LoadingScreenProps) {
  const [text, setText] = useState('');
  const fullText = investigatorName ? `수사관 ${investigatorName}의 기록을 불러오는 중...` : `수사 일지를 펼치는 중...`;
  const subText = investigatorName ? `Accessing Archives...` : 'Decryption in progress...';

  useEffect(() => {
    playSound('open'); // Play sound on mount
    
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(onComplete, 2000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete, fullText]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 text-white p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-md w-full text-center"
      >
        <div className="mb-8 relative">
          <div className="w-20 h-20 border-4 border-t-transparent border-[#8a1c1c] rounded-full animate-spin mx-auto mb-4 opacity-80"></div>
          {/* Black Rose Icon in center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#8a1c1c]">
             ✿
          </div>
        </div>
        
        <h2 className="font-kr-title text-2xl md:text-3xl tracking-widest mb-4 text-[#f0e6d2]">
          {text}
          <span className="animate-pulse text-[#8a1c1c]">|</span>
        </h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="font-display text-sm text-[#c5a059]/70 tracking-widest"
        >
          {subText}
        </motion.p>
      </motion.div>
    </div>
  );
}
