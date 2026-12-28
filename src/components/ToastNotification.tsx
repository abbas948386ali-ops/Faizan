import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ToastNotification() {
  const { toast, dismissToast } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#30483A] bg-[#0C251C]/95 px-4 py-3.5 text-sm text-[#F5F7F3] shadow-2xl backdrop-blur-md animate-fade-in-up"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C4F54A]" />
      <span className="flex-1 leading-snug">{toast.text}</span>
      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={() => {
            toast.onAction?.();
            dismissToast();
          }}
          className="cursor-pointer whitespace-nowrap text-xs font-semibold text-[#C4F54A] hover:underline"
        >
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="cursor-pointer text-[#82978B] hover:text-[#F5F7F3]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
