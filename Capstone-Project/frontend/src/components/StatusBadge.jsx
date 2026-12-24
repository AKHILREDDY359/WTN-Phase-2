export function StatusBadge({ status }) {
  const styles = {
    CONFIRMED: 'bg-accent-mid/15 text-accent-soft border-accent-soft/30',
    ACTIVE: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
    AVAILABLE: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
    PAID: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
    COMPLETED: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
    PENDING: 'bg-amber-500/12 text-amber-400 border-amber-500/30',
    UNAVAILABLE: 'bg-zinc-500/15 text-fg-3 border-edge',
    CANCELLED: 'bg-rose-500/12 text-rose-400 border-rose-500/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
        styles[status] || 'bg-raised text-fg-2 border-edge'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          ['CONFIRMED'].includes(status)
            ? 'bg-accent-soft'
            : ['ACTIVE', 'AVAILABLE', 'PAID', 'COMPLETED'].includes(status)
            ? 'bg-emerald-400'
            : status === 'PENDING'
            ? 'bg-amber-400'
            : status === 'CANCELLED'
            ? 'bg-rose-400'
            : 'bg-fg-3'
        }`}
      />
      {status}
    </span>
  );
}
