import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface CountdownTimerProps {
  duration?: number;
  onComplete: () => void;
  onCancel?: () => void;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  duration = 3,
  onComplete,
  onCancel,
}) => {
  const [count, setCount] = useState(duration);
  const onCompleteRef = React.useRef(onComplete);
  onCompleteRef.current = onComplete;

  const onCancelRef = React.useRef(onCancel);
  onCancelRef.current = onCancel;

  useEffect(() => {
    setCount(duration);
  }, [duration]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancelRef.current?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (count === 0) {
      onCompleteRef.current();
      return;
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count]);

  const handleCancel = () => {
    onCancel?.();
  };

  return (
    <div
      className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-studio-ink/45 backdrop-blur-[2px] select-none"
      onClick={handleCancel}
    >
      <div
        className="text-center px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          key={count}
          className="font-mono tabular-nums text-8xl md:text-9xl font-bold text-white leading-none drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] animate-countdown-pop"
        >
          {count}
        </div>
        <p className="mt-4 text-sm md:text-base font-medium text-white drop-shadow">
          {count === 1 ? 'Senyum sekarang!' : 'Siapkan ekspresi terbaik Anda'}
        </p>
      </div>

      <button
        type="button"
        onClick={handleCancel}
        className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-studio-surface/95 hover:bg-studio-surface text-studio-ink text-xs sm:text-sm font-semibold shadow-studio transition-colors duration-150 cursor-pointer whitespace-nowrap"
      >
        <X className="w-4 h-4" />
        <span>Batalkan</span>
      </button>
    </div>
  );
};

export default CountdownTimer;