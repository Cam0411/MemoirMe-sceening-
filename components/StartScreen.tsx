import React, { useState } from 'react';
import FallingPetals from './FallingPetals';
import ApricotBlossomTree from './ApricotBlossomTree';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleStartClick = () => {
    setIsExiting(true);
    setTimeout(onStart, 500); // Tương ứng với thời gian của hiệu ứng fade-out
  };

  return (
    <div className={`relative w-full min-h-screen bg-gradient-to-b from-[#A12328] to-[#6A0B0F] flex flex-col items-center p-4 overflow-hidden dynamic-bg ${isExiting ? 'fade-out' : 'fade-in'}`}>
      <ApricotBlossomTree progress={1} />
      <FallingPetals />
      
      <main className="flex flex-col items-center justify-around text-center flex-grow w-full z-10 py-12 sm:py-24">
        <div className="w-full text-center">
          <h1 className="font-berkshire text-5xl sm:text-6xl md:text-7xl bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent" style={{ textShadow: '3px 3px 10px rgba(250, 204, 21, 0.3)' }}>
            MemoirME
          </h1>
          <p className="text-white/80 text-lg mt-2">Viết Lên Câu Chuyện Của Bạn</p>
        </div>

        <button
          onClick={handleStartClick}
          className="relative overflow-hidden w-64 px-8 py-4 bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-lg animate-pulse-glow"
        >
          Bắt đầu 🧧
        </button>
      </main>
    </div>
  );
};

export default StartScreen;