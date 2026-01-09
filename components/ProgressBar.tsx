
import React from 'react';

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="w-full bg-[#E8F5E9] rounded-full h-3.5">
      <div
        className="bg-gradient-to-r from-[#FFC107] to-[#FF6B6B] h-3.5 rounded-full transition-all duration-500 ease-out progress-bar-glow"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
