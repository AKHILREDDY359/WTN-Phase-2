export function Logo({ size = 20, showSub = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none text-cobalt">
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14 7.5v13M7.5 14h13" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <span className="lbl text-cobalt">MEDCORE</span>
      {showSub && (
        <>
          <span className="h-px w-7 bg-cobalt" />
          <span className="lbl text-cobalt">HOSPITAL MANAGEMENT</span>
        </>
      )}
    </div>
  );
}
