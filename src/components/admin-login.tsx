"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "No se pudo iniciar sesión.");
      router.replace("/admin");
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "No se pudo iniciar sesión.");
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-ink lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden border-r border-line lg:block">
        <Image src="/images/keeper-hero.png" alt="Arquero de futsal en acción" fill priority className="object-cover" sizes="55vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/50" />
        <div className="grid-surface absolute inset-0 opacity-30" />
        <div className="absolute left-10 top-10"><Logo /></div>
        <div className="absolute bottom-14 left-10 right-10 max-w-xl">
          <p className="eyebrow flex items-center gap-2 text-neon"><ShieldCheck size={14} /> Centro de control · Acceso privado</p>
          <h1 className="mt-5 font-display text-6xl font-black uppercase leading-[0.86] text-white xl:text-7xl">Tu próxima gran<br />atajada se <span className="text-neon">organiza acá.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-6 text-[#a7b2b2]">Inscriptos, edades, jornadas y confirmaciones. Toda la información de tu colonia en un solo lugar.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex h-1.5"><span className="flex-1 bg-[#d52b3f]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#273d8e]" /></div>
      </section>

      <section className="grid-surface relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-neon/[0.05] blur-[100px]" />
        <div className="relative w-full max-w-[430px]">
          <div className="mb-12 flex items-center justify-between lg:mb-10">
            <div className="lg:hidden"><Logo /></div>
            <Link href="/" className="ml-auto flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-muted transition-colors hover:text-neon"><ArrowLeft size={13} /> Volver al sitio</Link>
          </div>
          <div className="mb-8 hidden lg:block"><Logo linked={false} /></div>
          <p className="eyebrow text-neon">Panel del entrenador</p>
          <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-none text-white">Bienvenido<br />de vuelta.</h2>
          <p className="mt-4 text-sm leading-6 text-muted">Ingresá con tus credenciales para acceder a la agenda y a los datos de los inscriptos.</p>

          <form onSubmit={handleSubmit} className="mt-9">
            <div>
              <label htmlFor="admin-email" className="eyebrow mb-2 block !text-[9px] text-[#a7b2b2]">Correo del entrenador</label>
              <div className="relative"><Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#657473]" /><input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="input-control !py-3.5 !pl-11" placeholder="coach@ejemplo.com" autoComplete="username" required /></div>
            </div>
            <div className="mt-5">
              <label htmlFor="admin-password" className="eyebrow mb-2 block !text-[9px] text-[#a7b2b2]">Contraseña</label>
              <div className="relative"><LockKeyhole size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#657473]" /><input id="admin-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} className="input-control !py-3.5 !pl-11 !pr-12" placeholder="••••••••••••" autoComplete="current-password" required /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-neon" aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
            </div>
            {error && <div className="mt-5 border border-red-400/30 bg-red-400/5 px-4 py-3 text-xs leading-5 text-red-300" role="alert">{error}</div>}
            <button type="submit" disabled={loading} className="clip-button group mt-7 flex h-13 w-full items-center justify-center gap-3 bg-neon px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-60">
              {loading ? <><LoaderCircle size={16} className="animate-spin" /> Verificando acceso...</> : <>Ingresar al panel <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>}
            </button>
          </form>
          <div className="mt-7 flex items-start gap-3 border-t border-line pt-6 text-[10px] leading-5 text-[#657473]"><LockKeyhole size={13} className="mt-0.5 shrink-0" /><p>Conexión privada. La sesión se cierra automáticamente después de 8 horas. No compartas tus credenciales.</p></div>
        </div>
      </section>
    </main>
  );
}
