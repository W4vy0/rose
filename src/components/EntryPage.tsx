import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PenTool, Fingerprint } from 'lucide-react';
import { playSound } from '../utils/sound';

interface EntryPageProps {
  onEnter: (name: string) => void;
}

export default function EntryPage({ onEnter }: EntryPageProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      playSound('click');
      onEnter(name);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 texture-wood relative overflow-hidden">
      {/* Ambient lighting effect */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-lg w-full texture-paper p-8 md:p-12 rounded-sm shadow-2xl border border-[#d4c5a5] rotate-1"
      >
        {/* Paper details */}
        <div className="absolute top-0 left-0 w-full h-full border-[1px] border-black/5 pointer-events-none m-1"></div>
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#e3d5b8]/80 backdrop-blur-sm border border-black/10 transform -rotate-1 shadow-sm"></div>

        <div className="text-center mb-10">
          <h1 className="font-display text-4xl md:text-5xl text-ink mb-2">Case File: 1879</h1>
          <div className="w-24 h-1 bg-blood mx-auto mb-4"></div>
          <p className="font-serif italic text-ink/70 text-lg">London Metropolitan Police Department</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="space-y-4">
            <label htmlFor="investigator-name" className="block font-kr-body text-xl text-ink text-center tracking-wide">
              수사관의 이름을 서명하시오
            </label>
            <div className="relative group">
              <input
                id="investigator-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b-2 border-ink/30 py-3 px-4 text-center font-kr-body text-4xl text-ink focus:outline-none focus:border-blood transition-colors placeholder:text-ink/20"
                placeholder="이름을 입력하세요..."
                autoComplete="off"
                autoFocus
              />
              <PenTool className="absolute right-2 top-1/2 -translate-y-1/2 text-ink/30 w-5 h-5 group-focus-within:text-blood transition-colors" />
            </div>
          </div>

          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={!name.trim()}
              onMouseEnter={() => playSound('hover')}
              className="relative group disabled:opacity-50 disabled:cursor-not-allowed"
            >
               {/* Wax Seal Visual */}
               <div className="w-24 h-24 rounded-full bg-blood shadow-lg flex items-center justify-center border-4 border-red-900/50 relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                 <div className="absolute inset-0 border-[1px] border-white/20 rounded-full m-1"></div>
                 <Fingerprint className="text-red-900 w-12 h-12 opacity-70" />
               </div>
               <span className="absolute top-full left-1/2 -translate-x-1/2 mt-4 font-display text-ink text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                 Open Case File
               </span>
            </motion.button>
          </div>
        </form>

        <div className="mt-12 text-center border-t border-ink/10 pt-4">
          <p className="font-mono text-[10px] text-ink/40 uppercase tracking-widest">
            Confidential • Eyes Only • Roswell Case
          </p>
        </div>
      </motion.div>
    </div>
  );
}
