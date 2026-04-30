import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  duration?: number; // dalam detik, default 3
  onComplete: () => void;
  onCancel?: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  duration = 3,
  onComplete,
  onCancel
}) => {
  const [count, setCount] = useState(duration);

  useEffect(() => {
    // Jika count sudah 0, selesai
    if (count === 0) {
      onComplete();
      return;
    }

    // Timer countdown
    const timer = setTimeout(() => {
      setCount(prev => prev - 1);
    }, 1000);

    // Cleanup timer
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  // Handle cancel (klik di luar area)
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center z-20"
      onClick={handleCancel}
    >
      {/* Overlay gelap transparan */}
      <div className="absolute top-0 left-0 right-0 bottom-[76px] bg-black/25 backdrop-blur-sm rounded-xl" />
      
      {/* Animasi countdown */}
      <div 
        className="relative z-30 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-9xl font-bold text-white animate-pulse drop-shadow-2xl">
          {count}
        </div>
        <p className="text-white/80 text-xl mt-4 animate-pulse">
          Siap? Ekspresi terbaik, ya!
        </p>
      </div>

      {/* Tombol batal kecil (opsional) */}
      <button
        onClick={handleCancel}
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-full backdrop-blur-sm transition z-30"
      >
        Batal
      </button>
    </div>
  );
};

export default CountdownTimer;