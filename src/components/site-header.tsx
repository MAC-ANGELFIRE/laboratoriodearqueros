"use client";

import { useState } from "react";
import { ArrowUpRight, LockKeyhole, Menu, X } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";

const links = [
  { href: "#metodologia", label: "Entrenamiento" },
  { href: "#coach", label: "El coach" },
  { href: "#jornada", label: "La jornada" },
  { href: "#inversion", label: "Inversión" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="border-b border-white/10 bg-neon text-ink">
        <div className="container-shell flex h-8 items-center justify-center gap-3 text-center font-mono text-[9px] font-semibold uppercase tracking-[0.16em] sm:justify-between sm:text-[10px]">
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-ink pulse-dot" /> Inscripciones abiertas</span>
          <span className="hidden sm:inline">Cupos limitados · Universidad Americana</span>
          <span>09—11 HS</span>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#a7b2b2] transition-colors hover:text-neon">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 sm:flex">
            <Link href="/admin" className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-white" aria-label="Acceso privado del entrenador">
              <LockKeyhole size={13} /> <span className="hidden xl:inline">Acceso coach</span>
            </Link>
            <a href="#inscripcion" className="clip-button group flex h-11 items-center gap-3 bg-neon px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white">
              Reservar cupo <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <button type="button" onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center border border-line text-white sm:hidden" aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-line bg-panel px-5 py-5 sm:hidden" aria-label="Navegación móvil">
            <div className="mx-auto flex max-w-lg flex-col">
              {links.map((link, index) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold uppercase text-white">
                  <span>{link.label}</span><span className="font-mono text-[9px] text-neon">0{index + 1}</span>
                </a>
              ))}
              <a href="#inscripcion" onClick={() => setOpen(false)} className="mt-5 flex h-12 items-center justify-center bg-neon font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">Quiero mi cupo</a>
              <Link href="/admin" className="mt-4 flex items-center justify-center gap-2 py-2 font-mono text-[9px] uppercase tracking-wider text-muted"><LockKeyhole size={12} /> Acceso privado del coach</Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
