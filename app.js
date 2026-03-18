import React, { useState } from 'react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);

  const handleClick = () => {
    setScore(score + 1);
    setIsBouncing(true);
    setTimeout(() => setIsBouncing(false), 300);
  };

  const bgColor = score > 10 ? 'bg-yellow-400' : 'bg-indigo-600';

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-700 ${bgColor}`}>
      <div className="text-center">
        <h1 className="text-white text-6xl font-black mb-8 drop-shadow-lg">
          {score}
        </h1>
        
        <button
          onClick={handleClick}
          className={`
            w-40 h-40 rounded-full border-8 border-white shadow-2xl
            text-white text-4xl font-bold transition-transform
            active:scale-90 bg-white/20 backdrop-blur-sm
            ${isBouncing ? 'animate-bounce' : ''}
          `}
        >
          BOSS! 🚀
        </button>

        <p className="mt-10 text-white/80 font-medium tracking-widest">
          {score < 10 ? "Yana ozgina..." : "Daxshat! To'xtamang!"}
        </p>
        
        <button 
          onClick={() => setScore(0)}
          className="mt-4 text-xs text-white/50 hover:text-white underline"
        >
          Qaytadan boshlash
        </button>
      </div>
    </div>
  );
}