import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { playSound } from '../utils/sound';

interface WorldPageProps {
  onBack: () => void;
}

export default function WorldPage({ onBack }: WorldPageProps) {
  useEffect(() => {
    playSound('open');
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#d4c5b0] font-serif relative overflow-hidden texture-rose selection:bg-[#8a1c1c] selection:text-white">
      {/* Decorative Roses */}
      <div className="fixed top-0 left-0 w-64 h-64 pointer-events-none opacity-20 mix-blend-multiply z-0">
         <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-[#8a1c1c]">
            <path d="M100,20 C60,20 30,50 30,90 C30,130 60,160 100,160 C140,160 170,130 170,90 C170,50 140,20 100,20 Z M100,180 C50,180 10,140 10,90 C10,40 50,0 100,0 C150,0 190,40 190,90 C190,140 150,180 100,180 Z" />
            <path d="M100,40 Q130,40 130,70 Q130,100 100,100 Q70,100 70,70 Q70,40 100,40 Z" />
         </svg>
      </div>
      <div className="fixed bottom-0 right-0 w-96 h-96 pointer-events-none opacity-10 mix-blend-multiply z-0 rotate-180">
         <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-[#8a1c1c]">
            <path d="M100,20 C60,20 30,50 30,90 C30,130 60,160 100,160 C140,160 170,130 170,90 C170,50 140,20 100,20 Z M100,180 C50,180 10,140 10,90 C10,40 50,0 100,0 C150,0 190,40 190,90 C190,140 150,180 100,180 Z" />
         </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => {
            playSound('click');
            onBack();
          }}
          className="mb-8 px-4 py-2 border border-[#8a1c1c]/50 text-[#8a1c1c] hover:bg-[#8a1c1c] hover:text-[#d4c5b0] transition-colors font-kr-title text-sm tracking-widest uppercase"
        >
          ← 돌아가기 (Return)
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-12"
        >
          {/* Title Section */}
          <div className="text-center border-b border-[#8a1c1c]/30 pb-8 mb-12">
            <h1 className="font-display text-5xl md:text-7xl text-[#8a1c1c] mb-4 drop-shadow-lg">The Roswell Case</h1>
            <p className="font-kr-title text-xl md:text-2xl text-[#c5a059] tracking-[0.2em]">로즈웰 살인사건 보고서</p>
            <div className="mt-4 flex justify-center items-center gap-4 text-[#8a1c1c]/60 font-mono text-sm">
              <span>EST. 1879</span>
              <span>•</span>
              <span>LONDON</span>
              <span>•</span>
              <span>CONFIDENTIAL</span>
            </div>
          </div>

          {/* Content Sections */}
          <div className="grid gap-12 font-kr-body text-lg leading-relaxed text-justify">
            
            <section>
              <h2 className="font-kr-title text-2xl text-[#c5a059] mb-4 flex items-center gap-3">
                <span className="w-2 h-2 bg-[#8a1c1c] rotate-45"></span>
                시대적 배경 (Background)
              </h2>
              <p className="mb-4 text-[#d4c5b0]/90">
                서력 1879년, 빅토리아 시대의 런던. 산업혁명의 매연과 템즈강의 안개가 뒤섞여 도시 전체를 회색빛으로 물들이던 시기.
                가스등이 깜빡이는 거리 뒤편에는 화려한 사교계와 빈민가의 어둠이 공존하고 있습니다.
              </p>
              <p className="text-[#d4c5b0]/90">
                과학과 이성이 지배하는 듯 보이지만, 여전히 미신과 오컬트가 은밀하게 유행하며,
                사람들은 설명할 수 없는 현상에 대해 두려움과 호기심을 동시에 느끼고 있습니다.
              </p>
            </section>

            <section>
              <h2 className="font-kr-title text-2xl text-[#c5a059] mb-4 flex items-center gap-3">
                <span className="w-2 h-2 bg-[#8a1c1c] rotate-45"></span>
                로즈웰 공작가 (House of Roswell)
              </h2>
              <p className="mb-4 text-[#d4c5b0]/90">
                런던 상류 귀족 사회의 중심에 있는 유서 깊은 가문. 막대한 부와 권력을 지녔지만,
                그들의 저택은 런던 외곽의 숲속 깊은 곳에 고립되어 있습니다.
              </p>
              <p className="text-[#d4c5b0]/90">
                공작가의 외동딸 <strong className="text-[#8a1c1c]">아델린 로즈웰</strong>은 철저한 보호와 통제 속에 성장했습니다.
                그녀는 완벽한 예절과 우아한 외모로 사교계의 찬사를 받지만, 그녀의 본질을 아는 이는 아무도 없습니다.
          
              </p>
            </section>

            <section>
              <h2 className="font-kr-title text-2xl text-[#c5a059] mb-4 flex items-center gap-3">
                <span className="w-2 h-2 bg-[#8a1c1c] rotate-45"></span>
                사건의 전말 (The Incident)
              </h2>
              <p className="mb-4 text-[#d4c5b0]/90">
                최근 로즈웰 저택 내부 혹은 그 근처 마을에서 일어나는 의문의 실종 및 살인사건들이 잇따르고 있습니다.
                희생자들은 대부분 신원이 불분명한 마을 사람들이거나, 공작가와 연관된 고용인들입니다.
              </p>
              <p className="text-[#d4c5b0]/90">
                하지만 모든 사건은 "단순 사고" 혹은 "실종"으로 조용히 덮이고 맙니다.
                경찰청 내부에서도 이에 대한 수사를 꺼리는 분위기지만, 몇몇 정의로운 수사관들은
                이 거대한 어둠의 실체를 파헤치기 위해 은밀하게 움직이기 시작했습니다.
              </p>
            </section>

          </div>

          {/* Footer Quote */}
          <div className="mt-16 pt-8 border-t border-[#8a1c1c]/30 text-center">
            <p className="font-display text-2xl text-[#8a1c1c] italic">
              "The rose that blooms in darkness has the sharpest thorns."
            </p>
            <p className="mt-2 font-kr-body text-sm text-[#c5a059]/60">
              - 익명의 투서 -
            </p>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
