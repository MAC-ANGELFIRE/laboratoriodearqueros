"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, Check, CheckCircle2, LoaderCircle, LockKeyhole, MessageCircle, RotateCcw } from "lucide-react";
import { coachWhatsAppUrl, SITE } from "@/lib/config";
import { calculateAge } from "@/lib/registration";
import { SESSIONS } from "@/lib/sessions";

type SuccessData = {
  code: string;
  fullName: string;
  sessionName: string;
  sessionDate: string;
};

const labelClass = "eyebrow mb-2 block !text-[9px] !tracking-[0.13em] text-[#a7b2b2]";

export function RegistrationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [birthDate, setBirthDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<SuccessData | null>(null);
  const age = birthDate ? calculateAge(birthDate) : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { error?: string; registration?: SuccessData };
      if (!response.ok || !result.registration) {
        throw new Error(result.error || "No se pudo enviar la inscripción.");
      }
      setSuccess(result.registration);
      form.reset();
      setBirthDate("");
      window.setTimeout(() => successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Ocurrió un error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div ref={successRef} className="panel-line clip-corner relative overflow-hidden p-7 sm:p-10" role="status" aria-live="polite">
        <div className="absolute right-0 top-0 h-40 w-40 translate-x-1/3 -translate-y-1/3 rounded-full bg-neon/10 blur-3xl" />
        <div className="relative">
          <div className="mb-7 flex h-14 w-14 items-center justify-center border border-neon/40 bg-neon/10 text-neon">
            <CheckCircle2 size={28} />
          </div>
          <p className="eyebrow text-neon">Registro recibido · {success.code}</p>
          <h3 className="mt-3 font-display text-4xl font-bold uppercase leading-none text-white sm:text-5xl">¡Ya sos parte<br />del lab!</h3>
          <p className="mt-5 max-w-md text-sm leading-6 text-muted">
            Recibimos la inscripción de <strong className="font-medium text-white">{success.fullName}</strong>. El entrenador revisará los datos y se comunicará para confirmar el cupo y los pasos siguientes.
          </p>
          <div className="my-7 grid gap-px border border-line bg-line sm:grid-cols-2">
            <div className="bg-panel p-5">
              <p className="eyebrow text-muted">Jornada seleccionada</p>
              <p className="mt-2 font-display text-2xl font-semibold uppercase text-white">{success.sessionName}</p>
              <p className="mt-1 text-xs text-muted">{success.sessionDate}</p>
            </div>
            <div className="bg-panel p-5">
              <p className="eyebrow text-muted">Horario y sede</p>
              <p className="mt-2 font-display text-2xl font-semibold uppercase text-white">09—11 HS</p>
              <p className="mt-1 text-xs text-muted">{SITE.location}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={coachWhatsAppUrl(`Hola, Coach. Acabo de inscribir a ${success.fullName}. Mi código es ${success.code}.`)} target="_blank" rel="noreferrer" className="clip-button flex h-12 flex-1 items-center justify-center gap-2 bg-neon px-5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-white">
              <MessageCircle size={16} /> Avisar por WhatsApp
            </a>
            <button type="button" onClick={() => setSuccess(null)} className="flex h-12 items-center justify-center gap-2 border border-line px-5 font-mono text-[10px] uppercase tracking-wider text-white transition-colors hover:border-neon hover:text-neon">
              <RotateCcw size={14} /> Nueva inscripción
            </button>
          </div>
          <p className="mt-5 flex items-start gap-2 text-[11px] leading-5 text-muted"><LockKeyhole size={13} className="mt-0.5 shrink-0" /> Guardá tu código. Lo vas a necesitar para cualquier consulta sobre el registro.</p>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="panel-line clip-corner p-6 sm:p-8" noValidate={false}>
      <div className="mb-7 flex items-center justify-between border-b border-line pb-5">
        <div>
          <p className="eyebrow text-neon">Formulario de inscripción</p>
          <p className="mt-1 text-xs text-muted">Completá los datos del deportista y su tutor.</p>
        </div>
        <span className="hidden font-mono text-[9px] text-[#536261] sm:block">01 / 01</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className={labelClass}>Nombre completo del deportista *</label>
          <input id="fullName" name="fullName" className="input-control" placeholder="Nombre y apellido" autoComplete="name" minLength={3} maxLength={120} required />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="birthDate" className={labelClass}>Fecha de nacimiento *</label>
            {age !== null && age >= 6 && age <= 17 && <span className="mb-2 font-mono text-[9px] text-neon">{age} AÑOS</span>}
          </div>
          <input id="birthDate" name="birthDate" type="date" className="input-control [color-scheme:dark]" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} required />
        </div>
        <div>
          <label htmlFor="experience" className={labelClass}>Nivel de experiencia *</label>
          <select id="experience" name="experience" className="input-control" defaultValue="" required>
            <option value="" disabled>Seleccioná una opción</option>
            <option value="inicial">Iniciación</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
            <option value="competicion">Competición</option>
          </select>
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Teléfono del deportista *</label>
          <input id="phone" name="phone" type="tel" className="input-control" placeholder="+595 9xx xxx xxx" autoComplete="tel" required />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Correo electrónico <span className="text-[#536261]">(opcional)</span></label>
          <input id="email" name="email" type="email" className="input-control" placeholder="correo@ejemplo.com" autoComplete="email" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sessionId" className={labelClass}>Jornada preferida *</label>
          <select id="sessionId" name="sessionId" className="input-control" defaultValue="jornada-01" required>
            {SESSIONS.map((session) => <option key={session.id} value={session.id}>{session.name} · {session.dateLabel} · 09:00—11:00</option>)}
          </select>
        </div>
      </div>

      <div className="my-7 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="eyebrow !text-[8px] text-[#637270]">Datos del padre, madre o tutor</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="guardianName" className={labelClass}>Nombre del tutor *</label>
          <input id="guardianName" name="guardianName" className="input-control" placeholder="Nombre y apellido" autoComplete="name" minLength={3} maxLength={120} required />
        </div>
        <div>
          <label htmlFor="guardianPhone" className={labelClass}>WhatsApp del tutor *</label>
          <input id="guardianPhone" name="guardianPhone" type="tel" className="input-control" placeholder="+595 9xx xxx xxx" required />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="notes" className={labelClass}>¿Algo que debamos saber? <span className="text-[#536261]">(opcional)</span></label>
          <textarea id="notes" name="notes" className="input-control min-h-24 resize-y" placeholder="Experiencia previa, lesiones, consultas o necesidades especiales" maxLength={1000} />
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-[11px] leading-5 text-muted">
        <input name="consent" type="checkbox" value="true" className="mt-1 h-4 w-4 shrink-0 accent-[#c8ff38]" required />
        <span>Autorizo el uso de estos datos para gestionar la inscripción y las comunicaciones relacionadas con la colonia. *</span>
      </label>

      {error && <div className="mt-5 border border-red-400/30 bg-red-400/5 px-4 py-3 text-xs leading-5 text-red-300" role="alert">{error}</div>}

      <button type="submit" disabled={loading} className="clip-button group mt-7 flex h-14 w-full items-center justify-center gap-3 bg-neon px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-all hover:bg-white disabled:cursor-wait disabled:opacity-60">
        {loading ? <><LoaderCircle size={17} className="animate-spin" /> Enviando inscripción...</> : <>Enviar inscripción <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></>}
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] leading-4 text-[#6f7e7d]"><Check size={12} className="text-neon" /> Sin pago online. El coach confirma el cupo por WhatsApp o correo.</p>
    </form>
  );
}
