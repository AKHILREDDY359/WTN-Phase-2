export function StatusBadge({ status }) {
  const styles = {
    CONFIRMED: 'bg-brand-tint text-brand border-brand-border',
    ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    AVAILABLE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    PAID: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    COMPLETED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    UNAVAILABLE: 'bg-slate-100 text-slate-500 border-slate-200',
    CANCELLED: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
        styles[status] || 'bg-slate-100 text-slate-600 border-slate-200'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'CONFIRMED'
            ? 'bg-brand'
            : ['ACTIVE', 'AVAILABLE', 'PAID', 'COMPLETED'].includes(status)
            ? 'bg-emerald-500'
            : status === 'PENDING'
            ? 'bg-amber-500'
            : status === 'CANCELLED'
            ? 'bg-rose-500'
            : 'bg-slate-400'
        }`}
      />
      {status}
    </span>
  );
}
