
import React from 'react';

const Confetti: React.FC = () => {
  const confettiPieces = Array.from({ length: 50 }).map((_, i) => {
    const style: React.CSSProperties = {
      left: `${Math.random() * 100}%`,
      animationDuration: `${2 + Math.random() * 3}s`,
      animationDelay: `${Math.random() * 2}s`,
      transform: `rotate(${Math.random() * 360}deg)`,
    };
    const colors = ['bg-[#FFD700]', 'bg-[#FF6B6B]', 'bg-[#FF9800]', 'bg-[#E8F5E9]'];
    const colorClass = colors[i % colors.length];

    return (
      <div
        key={i}
        className={`absolute top-0 w-2 h-4 ${colorClass}`}
        style={style}
        aria-hidden="true"
      ></div>
    );
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
      <div className="relative w-full h-full animate-fade-out animation-delay-3000">
        {confettiPieces}
      </div>
    </div>
  );
};

export default Confetti;
