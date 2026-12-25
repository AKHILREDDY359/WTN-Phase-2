export function StatusBadge({ status }) {
  const styles = {
    CONFIRMED: 'border-cobalt text-cobalt bg-cobalt/5',
    ACTIVE: 'border-sage text-sage bg-sage/5',
    AVAILABLE: 'border-sage text-sage bg-sage/5',
    PAID: 'border-sage text-sage bg-sage/5',
    COMPLETED: 'border-sage text-sage bg-sage/5',
    PENDING: 'border-ochre text-ochre bg-ochre/5',
    UNAVAILABLE: 'border-ink/35 text-muted bg-transparent',
    CANCELLED: 'border-vermilion text-vermilion bg-vermilion/5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-sans text-[9.5px] font-semibold uppercase tracking-[0.14em] ${
        styles[status] || 'border-ink/40 text-ink'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'CONFIRMED'
            ? 'bg-cobalt'
            : ['ACTIVE', 'AVAILABLE', 'PAID', 'COMPLETED'].includes(status)
            ? 'bg-sage'
            : status === 'PENDING'
            ? 'bg-ochre'
            : status === 'CANCELLED'
            ? 'bg-vermilion'
            : 'bg-muted'
        }`}
      />
      {status}
    </span>
  );
}
