import Link from "next/link";

export function Logo({ className = "", linked = true }: { className?: string; linked?: boolean }) {
  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <path d="M5 32V7h28v25M5 12h28M11 32V12m16 20V12M5 32h28" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 35 35 3" stroke="#c8ff38" strokeWidth="2.4" />
        <circle cx="25.5" cy="20.5" r="3.5" fill="#070a0b" stroke="#4de8ff" strokeWidth="1.5" />
      </svg>
      <span className="flex flex-col">
        <span className="font-display text-[25px] font-extrabold leading-none tracking-[0.04em] text-white">
          ARK<span className="text-neon">{"//"}</span>PY
        </span>
        <span className="eyebrow mt-1 !text-[7px] !tracking-[0.24em] text-muted">GOALKEEPER LAB</span>
      </span>
    </span>
  );

  return linked ? <Link href="/" aria-label="ARK//PY · Inicio">{content}</Link> : content;
}
