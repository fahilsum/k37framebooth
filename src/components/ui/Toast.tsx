import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, 3200);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />,
    info: <Info className="w-4 h-4 text-studio-ink shrink-0" />,
  };

  const borderMap = {
    success: 'border-emerald-200',
    error: 'border-rose-200',
    info: 'border-studio-border',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm animate-toast-enter"
    >
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl bg-studio-surface border ${borderMap[toast.type]} shadow-studio-lg text-sm text-studio-ink`}
      >
        {iconMap[toast.type]}
        <span className="font-medium leading-snug">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 p-1 rounded-lg text-studio-subtle hover:text-studio-ink hover:bg-studio-muted transition-colors cursor-pointer shrink-0"
          aria-label="Tutup notifikasi"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
