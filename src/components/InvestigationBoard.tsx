import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { characters, Character } from '../data/characters';
import { X, Search, ZoomIn, Paperclip, Globe, User, MapPin, Volume2, VolumeX } from 'lucide-react';
import { playSound } from '../utils/sound';

interface InvestigationBoardProps {
  investigatorName: string;
  onOpenWorld: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export default function InvestigationBoard({ investigatorName, onOpenWorld, isMuted = false, onToggleMute }: InvestigationBoardProps) {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  
  // Find Adeline (Center Node)
  const adeline = characters.find(c => c.id === 'adeline');
  
  // Group others
  const roswellFamily = characters.filter(c => c.faction === 'Roswell' && c.id !== 'adeline');
  const police = characters.filter(c => c.faction === 'Police');
  const friends = characters.filter(c => c.faction === 'Friends');
  const extras = characters.filter(c => c.faction === 'Extras');

  const handleCharClick = (char: Character) => {
    playSound('click');
    setSelectedChar(char);
  };

  return (
    <div className="min-h-screen bg-[#0f0a0a] texture-gothic overflow-x-hidden relative text-[#f0e6d2]">
      {/* Gothic Overlay */}
      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,1)] z-30"></div>
      <div className="fixed inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-40 z-0"></div>

      {/* Decorative Black Roses (Corners) */}
      <div className="fixed top-0 left-0 w-64 h-64 opacity-60 pointer-events-none z-20">
         <img src="https://img.icons8.com/ios-filled/100/3e0000/rose.png" className="w-full h-full opacity-50 rotate-180 drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]" alt="" />
      </div>
      <div className="fixed bottom-0 right-0 w-64 h-64 opacity-60 pointer-events-none z-20">
         <img src="https://img.icons8.com/ios-filled/100/3e0000/rose.png" className="w-full h-full opacity-50 drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]" alt="" />
      </div>

      {/* Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0f0a0a]/95 backdrop-blur-md border-b border-[#3e0000]/50 px-6 py-4 flex justify-between items-center shadow-2xl">
        <div>
          <h1 className="font-display text-2xl md:text-4xl text-[#f0e6d2] tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            <span className="text-[#8a1c1c]">Roswell</span> Case File
          </h1>
          <p className="font-kr-body text-xs text-[#c5a059]/80 tracking-widest mt-1">
            담당 수사관: {investigatorName}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {onToggleMute && (
            <button
              onClick={() => {
                playSound('click');
                onToggleMute();
              }}
              className="p-2 bg-[#1a1a1a] border border-[#8a1c1c]/50 rounded-full text-[#f0e6d2] hover:bg-[#3e0000] hover:border-[#ff0000] transition-all duration-300 group shadow-[0_0_15px_rgba(138,28,28,0.3)]"
              title={isMuted ? "Unmute BGM" : "Mute BGM"}
            >
              {isMuted ? <VolumeX size={20} className="text-[#8a1c1c] group-hover:text-white" /> : <Volume2 size={20} className="text-[#8a1c1c] group-hover:text-white" />}
            </button>
          )}
          <button
            onClick={() => {
              playSound('click');
              onOpenWorld();
            }}
            className="flex items-center gap-2 px-5 py-2 bg-[#1a1a1a] border border-[#8a1c1c]/50 rounded-sm text-[#f0e6d2] hover:bg-[#3e0000] hover:border-[#ff0000] transition-all duration-300 group shadow-[0_0_15px_rgba(138,28,28,0.3)]"
          >
            <Globe size={18} className="text-[#8a1c1c] group-hover:text-white transition-colors" />
            <span className="font-kr-title text-lg pt-1">세계관</span>
          </button>
        </div>
      </header>

      {/* Main Board Area - Mind Map Layout */}
      <main className="pt-32 pb-20 px-4 min-h-screen relative z-10 overflow-auto custom-scrollbar flex items-center justify-center">
        <div className="w-full md:w-[1400px] md:h-[1000px] relative p-4 md:p-20 bg-transparent md:bg-[#151010]/50 rounded-3xl md:border border-[#3e0000]/20 md:shadow-2xl md:backdrop-blur-sm flex flex-col md:block gap-12 shrink-0">
          
          {/* Connecting Lines (SVG) - Explicit Red Strings (Desktop Only) */}
          <svg className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0 filter drop-shadow-[0_0_2px_rgba(138,28,28,0.5)]">
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="10" refY="3" orient="auto" markerUnits="strokeWidth">
                <path d="M0,0 L0,6 L9,3 z" fill="#8a1c1c" />
              </marker>
            </defs>
            
            {/* Center to Top (Police) */}
            <path d="M 700 500 C 700 350, 700 250, 700 150" stroke="#8a1c1c" strokeWidth="3" fill="none" strokeDasharray="10,5" />
            
            {/* Center to Right (Family) */}
            <path d="M 700 500 C 900 500, 1100 500, 1250 500" stroke="#8a1c1c" strokeWidth="3" fill="none" />
            
            {/* Center to Bottom (Friends) */}
            <path d="M 700 500 C 700 650, 700 750, 700 850" stroke="#8a1c1c" strokeWidth="3" fill="none" />
            
            {/* Center to Left (Extras) */}
            <path d="M 700 500 C 500 500, 300 500, 150 500" stroke="#8a1c1c" strokeWidth="2" fill="none" strokeDasharray="2,2" />
          </svg>

          {/* Center: Adeline */}
          {adeline && (
            <div className="relative md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-20 flex justify-center order-1">
              <CentralNode character={adeline} onClick={() => handleCharClick(adeline)} />
            </div>
          )}

          {/* Top: Police (Antagonists/Investigators) */}
          <div className="relative md:absolute md:top-10 md:left-1/2 md:-translate-x-1/2 w-full md:w-[800px] flex flex-col items-center order-2">
            <div className="bg-black/80 px-4 py-1 border border-blue-900/50 rounded-full mb-4">
              <h3 className="font-kr-title text-xl text-blue-400">런던 경찰청 (Scotland Yard)</h3>
            </div>
            <div className="flex flex-wrap gap-4 md:gap-8 justify-center">
              {police.map(char => (
                <MiniPolaroid key={char.id} character={char} onClick={() => handleCharClick(char)} type="police" />
              ))}
            </div>
          </div>

          {/* Right: Roswell Family (The House) */}
          <div className="relative md:absolute md:top-1/2 md:right-10 md:-translate-y-1/2 w-full md:w-[350px] flex flex-col items-center order-3">
            <div className="bg-black/80 px-4 py-1 border border-[#8a1c1c]/50 rounded-full mb-4">
              <h3 className="font-kr-title text-xl text-[#8a1c1c]">로즈웰 공작가 (Roswell)</h3>
            </div>
            <div className="flex flex-row md:flex-col flex-wrap gap-4 md:gap-6 items-center justify-center">
              {roswellFamily.map(char => (
                <MiniPolaroid key={char.id} character={char} onClick={() => handleCharClick(char)} type="roswell" />
              ))}
            </div>
          </div>

          {/* Bottom: Friends (Social Circle) */}
          <div className="relative md:absolute md:bottom-10 md:left-1/2 md:-translate-x-1/2 w-full md:w-[600px] flex flex-col items-center order-4">
            <div className="bg-black/80 px-4 py-1 border border-[#c5a059]/50 rounded-full mb-4">
              <h3 className="font-kr-title text-xl text-[#c5a059]">사교계 친구들 (Friends)</h3>
            </div>
            <div className="flex flex-wrap gap-4 md:gap-8 justify-center">
              {friends.map(char => (
                <MiniPolaroid key={char.id} character={char} onClick={() => handleCharClick(char)} type="friend" />
              ))}
            </div>
          </div>

          {/* Left: Extras (Shadows) */}
          <div className="relative md:absolute md:top-1/2 md:left-10 md:-translate-y-1/2 w-full md:w-[300px] flex flex-col items-center order-5">
            <div className="bg-black/80 px-4 py-1 border border-gray-600/50 rounded-full mb-4">
              <h3 className="font-kr-title text-xl text-gray-400">그 외 인물들 (Extras)</h3>
            </div>
            <div className="flex flex-row md:flex-col flex-wrap gap-4 md:gap-6 items-center justify-center">
              {extras.map(char => (
                <MiniPolaroid key={char.id} character={char} onClick={() => handleCharClick(char)} type="extra" />
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Character Detail Modal */}
      <AnimatePresence>
        {selectedChar && (
          <CharacterModal character={selectedChar} onClose={() => setSelectedChar(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function CentralNode({ character, onClick }: { character: Character, onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative cursor-pointer group z-30"
    >
      {/* Glowing Aura */}
      <div className="absolute inset-0 bg-[#8a1c1c] rounded-full blur-[40px] opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>
      
      {/* Main Circle */}
      <div className="w-40 h-40 md:w-56 md:h-56 rounded-full border-[4px] md:border-[6px] border-[#3e0000] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative bg-[#e3d5b8]">
        <img 
          src={character.image} 
          alt={character.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
          onError={(e) => {
            e.currentTarget.src = `https://picsum.photos/seed/${character.id}/500/500?grayscale`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3e0000] via-transparent to-transparent opacity-80"></div>
        
        {/* Text Overlay */}
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <h2 className="font-display text-xl md:text-3xl text-[#f0e6d2] drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">{character.name}</h2>
          <p className="font-kr-title text-[10px] md:text-sm text-[#ff4444] tracking-widest mt-1">사건의 중심</p>
        </div>
      </div>

      {/* Pin Graphic */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#8a1c1c] rounded-full border-2 border-black shadow-lg z-40">
        <div className="absolute top-1 left-1.5 w-1.5 h-1.5 bg-white/50 rounded-full"></div>
      </div>
    </motion.div>
  );
}

function MiniPolaroid({ character, onClick, type }: { character: Character, onClick: () => void, type: string }) {
  const rotation = Math.random() * 6 - 3; 
  
  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, rotate: rotation }}
      onClick={onClick}
      className="bg-[#e3d5b8] p-1.5 pb-6 shadow-[0_5px_15px_rgba(0,0,0,0.5)] cursor-pointer w-[100px] md:w-[120px] flex-shrink-0 relative group transition-all duration-300 border border-[#8a1c1c]/20"
      onMouseEnter={() => playSound('hover')}
    >
      {/* Pin */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
        <div className={`w-3 h-3 rounded-full shadow-sm border border-black/30 ${
          type === 'police' ? 'bg-blue-800' : 
          type === 'roswell' ? 'bg-[#8a1c1c]' : 
          type === 'friend' ? 'bg-[#c5a059]' : 'bg-gray-600'
        }`}></div>
      </div>

      {/* Image */}
      <div className="aspect-[4/5] bg-[#e3d5b8] mb-1.5 overflow-hidden border border-black/10 relative grayscale group-hover:grayscale-0 transition-all duration-500">
        <img 
          src={character.image} 
          alt={character.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = `https://picsum.photos/seed/${character.id}/200/250`;
          }}
        />
      </div>

      {/* Name */}
      <div className="text-center absolute bottom-1.5 left-0 right-0">
        <h3 className="font-hand text-sm md:text-lg text-[#2c2c2c] leading-none truncate px-1">{character.name}</h3>
      </div>
    </motion.div>
  );
}

function CharacterModal({ character, onClose }: { character: Character, onClose: () => void }) {
  useEffect(() => {
    playSound('open');
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/95 backdrop-blur-md"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        className="relative w-full max-w-5xl bg-[#0a0505] texture-rose rounded-sm shadow-[0_0_50px_rgba(138,28,28,0.2)] overflow-hidden flex flex-col md:flex-row max-h-[90vh] border border-[#8a1c1c]/50 z-50 text-[#d4c5b0]"
      >
        {/* Decorative Corner Stamps */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-[#8a1c1c]/40 z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-[#8a1c1c]/40 z-10 pointer-events-none"></div>

        {/* Close Button */}
        <button 
          onClick={() => {
            playSound('click');
            onClose();
          }}
          className="absolute top-4 right-4 z-50 group"
        >
          <div className="w-12 h-12 rounded-full border-2 border-[#8a1c1c] flex items-center justify-center bg-[#0a0505] hover:bg-[#8a1c1c] hover:text-[#d4c5b0] transition-colors text-[#8a1c1c] shadow-lg">
            <X className="w-6 h-6" />
          </div>
        </button>

        {/* Left: Image & Identity */}
        <div className="w-full md:w-5/12 bg-[#050505] relative flex flex-col border-r border-[#8a1c1c]/30">
          <div className="flex-1 relative overflow-hidden group">
            <img 
              src={character.image} 
              alt={character.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = `https://picsum.photos/seed/${character.id}/500/700?grayscale`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-50"></div>
          </div>
          
          <div className="p-8 bg-[#050505] text-[#d4c5b0] border-t border-[#8a1c1c]/30 relative z-10">
            <h2 className="text-4xl font-display mb-2 text-[#8a1c1c] drop-shadow-md">{character.name}</h2>
            <p className="text-[#c5a059] font-kr-title text-xl">{character.role}</p>
            
            <div className="mt-6 flex flex-wrap gap-2">
               <span className="px-3 py-1 bg-[#8a1c1c]/10 border border-[#8a1c1c]/40 text-[#ff4444] text-xs font-mono tracking-widest uppercase">
                 {character.mbti}
               </span>
               <span className="px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] text-xs font-mono tracking-widest uppercase">
                 {character.faction}
               </span>
            </div>
          </div>
        </div>

        {/* Right: Dossier Content */}
        <div className="w-full md:w-7/12 p-8 md:p-12 overflow-y-auto custom-scrollbar bg-transparent relative z-20">
          
          {/* Header Stamp */}
          <div className="flex justify-between items-start mb-8 border-b border-[#8a1c1c]/30 pb-4">
             <div>
               <h3 className="font-display text-sm uppercase tracking-[0.2em] text-[#8a1c1c] mb-1">Confidential Dossier</h3>
               <p className="font-mono text-xs text-[#8a1c1c]/60">Case Ref: 1879-LON-{character.id.toUpperCase()}</p>
             </div>
             <div className="border-2 border-[#8a1c1c] text-[#8a1c1c] px-4 py-1 font-display text-sm uppercase transform -rotate-12 opacity-70">
               Top Secret
             </div>
          </div>

          <div className="space-y-8">
            {/* Basic Info Grid */}
            <div className="grid grid-cols-2 gap-6 bg-[#1a1a1a]/50 p-6 rounded-sm border border-[#8a1c1c]/20 shadow-inner backdrop-blur-sm">
               <div>
                 <span className="block font-kr-title text-sm text-[#8a1c1c] mb-1">머리 색깔 (Hair)</span>
                 <span className="font-kr-body text-lg text-[#d4c5b0]">{character.appearance.hair}</span>
               </div>
               <div>
                 <span className="block font-kr-title text-sm text-[#8a1c1c] mb-1">눈 색깔 (Eyes)</span>
                 <span className="font-kr-body text-lg text-[#d4c5b0]">{character.appearance.eyes}</span>
               </div>
               <div className="col-span-2 border-t border-[#8a1c1c]/20 pt-4 mt-2">
                 <span className="block font-kr-title text-sm text-[#8a1c1c] mb-1">복장 (Fashion)</span>
                 <span className="font-kr-body text-lg text-[#d4c5b0]">{character.appearance.fashion}</span>
               </div>
            </div>

            <SectionBlock title="인물 설명 (Profile)">
              <p className="font-kr-body text-xl leading-loose text-[#d4c5b0]/90 text-justify">
                {character.description}
              </p>
            </SectionBlock>

            <SectionBlock title="성격 (Personality)">
              <div className="flex flex-wrap gap-3">
                {character.traits.map(trait => (
                  <span key={trait} className="px-4 py-2 bg-[#1a1a1a] border border-[#8a1c1c]/30 text-[#d4c5b0] rounded-full text-base font-kr-body shadow-md hover:border-[#8a1c1c] transition-colors">
                    {trait}
                  </span>
                ))}
              </div>
            </SectionBlock>

            {/* Secret Section */}
            {character.secret && (
               <div className="mt-10 relative p-8 bg-[#0f0a0a] border border-[#8a1c1c] rounded-sm shadow-xl group overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-30"></div>
                 <div className="absolute -top-3 left-6 bg-[#8a1c1c] px-3 py-1 text-[#0a0505] font-display text-xs tracking-widest shadow-md z-10">
                   CLASSIFIED
                 </div>
                 <p className="font-kr-body text-2xl text-[#d4c5b0] leading-relaxed text-center italic relative z-10">
                   "{character.secret}"
                 </p>
                 <div className="absolute bottom-2 right-4 opacity-20 group-hover:opacity-100 transition-opacity z-10">
                    <FingerprintIcon />
                 </div>
               </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function SectionBlock({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="font-kr-title text-lg text-[#8a1c1c] mb-3 border-b border-[#8a1c1c]/20 pb-1 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-[#8a1c1c] rounded-full"></span>
        {title}
      </h3>
      {children}
    </div>
  );
}

function FingerprintIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8a1c1c" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 6" />
      <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
      <path d="M8.65 22c.21-.66.45-1.32.57-2" />
      <path d="M9 6.8a6 6 0 0 1 9 5.2c0 .47 0 .95-.93 1.65" />
      <path d="M11.75 22c.24-.9.49-1.79.75-2.5" />
      <path d="M13 5.4a10 10 0 0 1 6.1 11.4" />
      <path d="M15.25 22c.27-1.02.5-1.96.61-2.71" />
      <path d="M14.5 10.5c1.88-1.3 3.5-1.2 3.8-1.1" />
      <path d="M18.75 22c.27-1.02.48-1.96.59-2.5" />
    </svg>
  );
}
