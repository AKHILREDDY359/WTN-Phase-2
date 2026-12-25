import { X } from 'lucide-react';
import { useEffect } from 'react';

export function Modal({ open, title, subtitle, onClose, children, maxWidth = 'max-w-xl' }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-ink/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative z-10 w-full ${maxWidth} max-h-[90vh] overflow-y-auto border border-ink bg-sheet p-6 shadow-[0_24px_60px_-24px_rgba(20,16,10,0.45)]`}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-ink/20 pb-4">
          <div>
            <h3 className="font-sans text-xl font-semibold tracking-tight text-cobalt">{title}</h3>
            {subtitle && (
              <p className="mt-1 font-serif text-sm italic text-muted">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="box-lbl text-ink"
            aria-label="Close modal"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
