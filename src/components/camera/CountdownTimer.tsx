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
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    // Jika count sudah 0, selesai
    if (count === 0) {
      onCompleteRef.current();
      return;
    }

    // Timer countdown dengan interval tepat 1000ms tanpa terganggu re-render parent
    const timer = setTimeout(() => {
      setCount(prev => prev - 1);
    }, 1000);

    // Cleanup timer
    return () => clearTimeout(timer);
  }, [count]);

  // Handle cancel (klik di luar area)
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div 
      className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/50 backdrop-blur-sm"
      onClick={handleCancel}
    >
      {/* Animasi countdown */}
      <div 
        className="relative z-40 text-center px-4 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-7xl md:text-9xl font-black text-white animate-pulse drop-shadow-2xl font-mono leading-none">
          {count}
        </div>
        <p className="text-white/90 text-sm md:text-lg mt-3 md:mt-4 font-semibold tracking-wide drop-shadow">
          Siap? Ekspresi terbaik, ya!
        </p>
      </div>

      {/* Tombol batal */}
      <button
        type="button"
        onClick={handleCancel}
        className="mt-3 md:mt-5 bg-white/20 hover:bg-white/30 text-white text-xs md:text-sm px-5 py-1.5 md:px-6 md:py-2 rounded-full backdrop-blur-md transition shadow-md border border-white/25 z-40 cursor-pointer"
      >
        Batal
      </button>
    </div>
  );
};

export default CountdownTimer;