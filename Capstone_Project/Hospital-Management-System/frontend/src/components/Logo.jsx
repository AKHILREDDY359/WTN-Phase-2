export function Logo({ size = 32, dark = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill={dark ? 'rgba(255,255,255,0.14)' : '#EAF4F7'} />
        <path
          d="M18 28s-8.5-5.1-8.5-11.2A4.8 4.8 0 0 1 14.3 12c1.6 0 3 .8 3.7 2 .7-1.2 2.1-2 3.7-2a4.8 4.8 0 0 1 4.8 4.8C26.5 22.9 18 28 18 28Z"
          fill="#20B8A5"
        />
        <path
          d="M11.5 18.5h3.2l1.3-3 2 5.5 1.5-3.5 1 1h4"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="leading-tight">
        <span className={`block text-[17px] font-extrabold tracking-tight ${dark ? 'text-white' : 'text-navy'}`}>
          MedCore<span className="text-brand-accent">.</span>
        </span>
        <span className={`block text-[10px] font-semibold tracking-wider uppercase ${dark ? 'text-brand-muted' : 'text-slate-500'}`}>
          Hospital Management
        </span>
      </div>
    </div>
  );
}
