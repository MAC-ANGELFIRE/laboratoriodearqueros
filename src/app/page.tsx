import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Brain,
  Check,
  ChevronRight,
  CircleDot,
  Clock3,
  Crosshair,
  Dumbbell,
  MapPin,
  MessageCircle,
  Move,
  ScanLine,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { RegistrationForm } from "@/components/registration-form";
import { SiteHeader } from "@/components/site-header";
import { coachWhatsAppUrl, SITE } from "@/lib/config";

const marqueeItems = [
  "TÉCNICA DE ATAJADA",
  "VELOCIDAD DE REACCIÓN",
  "COORDINACIÓN",
  "TOMA DE DECISIONES",
  "JUEGO REAL",
  "FUTSAL PARAGUAY",
];

const schedule = [
  { time: "09:00", title: "Activación y desplazamiento", text: "Preparación física, movilidad y lectura del arco." },
  { time: "09:20", title: "Técnica específica", text: "Posición base, caídas, bloqueos y técnica de atajada." },
  { time: "10:00", title: "Reacción y coordinación", text: "Estímulos visuales, cambios de dirección y respuesta motora." },
  { time: "10:35", title: "Decisiones bajo presión", text: "Situaciones reales para leer, anticipar y resolver." },
  { time: "11:00", title: "Cierre de la jornada", text: "Devolución del coach y próximos objetivos." },
];

const faqs = [
  {
    question: "¿Necesito experiencia previa como arquero?",
    answer: "No. El formulario permite conocer tu nivel y el entrenamiento se adapta desde la iniciación hasta la competición. Lo importante es tener ganas de aprender y entrenar.",
  },
  {
    question: "¿Qué debo llevar a la jornada?",
    answer: "Ropa deportiva cómoda, calzado para futsal, botella de agua y tus guantes si ya tenés. Llegá unos minutos antes para la activación de las 09:00.",
  },
  {
    question: "¿Cómo se confirma mi cupo?",
    answer: "Completá el formulario online. El entrenador recibirá tu inscripción, revisará la jornada seleccionada y se comunicará con el tutor para confirmar disponibilidad y los pasos siguientes.",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-ink">
      <SiteHeader />

      <section className="grid-surface relative border-b border-line">
        <div className="pointer-events-none absolute left-[-15%] top-[-20%] h-[600px] w-[600px] rounded-full bg-cyan/[0.055] blur-[120px]" />
        <div className="pointer-events-none absolute bottom-[-30%] right-[-10%] h-[600px] w-[600px] rounded-full bg-neon/[0.06] blur-[130px]" />
        <div className="container-shell relative grid items-center gap-12 py-14 lg:min-h-[730px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-16">
          <div className="relative z-10">
            <div className="hero-enter flex items-center gap-3">
              <span className="h-px w-9 bg-neon" />
              <p className="eyebrow text-neon">Colonia de vacaciones · Futsal Paraguay</p>
            </div>
            <h1 className="hero-enter mt-7 font-display text-[clamp(4.7rem,8.2vw,8rem)] font-black uppercase leading-[0.77] tracking-[-0.035em] text-white">
              Dominá<br />
              <span className="text-stroke">el arco</span><span className="neon-text">.</span>
            </h1>
            <div className="hero-enter-delay mt-8 max-w-xl border-l-2 border-neon pl-5">
              <p className="font-display text-2xl font-semibold uppercase leading-tight tracking-wide text-white sm:text-3xl">Entrená como un arquero de élite.</p>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted sm:text-[15px]">
                Técnica, reacción y decisiones bajo presión. Una experiencia intensiva para arqueros de futsal de 6 a 17 años, dirigida por un profesional de la Selección Paraguaya.
              </p>
            </div>
            <div className="hero-enter-delay mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#inscripcion" className="clip-button group flex h-14 items-center justify-center gap-4 bg-neon px-7 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white">
                Quiero mi cupo <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <a href="#metodologia" className="group flex h-14 items-center justify-center gap-4 border border-[#3a4647] px-7 font-mono text-[11px] uppercase tracking-[0.1em] text-white transition-colors hover:border-cyan hover:text-cyan">
                Ver entrenamiento <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
              </a>
            </div>
            <div className="hero-enter-delay mt-10 grid max-w-xl grid-cols-3 border-y border-line">
              <div className="border-r border-line py-5 pr-3">
                <p className="eyebrow !text-[8px] text-[#657473]">Edades</p>
                <p className="mt-2 font-display text-2xl font-bold uppercase text-white sm:text-3xl">6—17 <span className="text-sm text-neon">años</span></p>
              </div>
              <div className="border-r border-line px-4 py-5 sm:px-6">
                <p className="eyebrow !text-[8px] text-[#657473]">Horario</p>
                <p className="mt-2 font-display text-2xl font-bold uppercase text-white sm:text-3xl">09—11 <span className="text-sm text-cyan">hs</span></p>
              </div>
              <div className="py-5 pl-4 sm:pl-6">
                <p className="eyebrow !text-[8px] text-[#657473]">Inversión</p>
                <p className="mt-2 font-display text-xl font-bold uppercase text-white sm:text-3xl">280 <span className="text-sm text-neon">mil Gs.</span></p>
              </div>
            </div>
          </div>

          <div className="hero-enter-delay relative mx-auto w-full max-w-[560px] lg:mx-0 lg:ml-auto">
            <div className="clip-corner relative h-[520px] overflow-hidden border border-[#34413f] bg-panel sm:h-[620px] lg:h-[650px]">
              <Image src="/images/keeper-hero.png" alt="Arquero de futsal realizando una atajada durante un entrenamiento nocturno" fill priority className="object-cover object-center" sizes="(max-width: 1024px) 90vw, 46vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/30 via-transparent to-transparent" />
              <div className="scan-line absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" />

              <div className="absolute left-5 right-5 top-5 flex items-start justify-between">
                <div className="border border-white/20 bg-ink/65 px-3 py-2 backdrop-blur-md">
                  <p className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white"><span className="h-1.5 w-1.5 rounded-full bg-neon pulse-dot" /> Sistema GK · Online</p>
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/60">Cam / 01</span>
              </div>

              <div className="absolute bottom-24 left-5 right-5 flex items-end justify-between sm:bottom-28">
                <div>
                  <p className="eyebrow !text-[8px] text-cyan">Objetivo del entrenamiento</p>
                  <p className="mt-2 font-display text-3xl font-bold uppercase leading-[0.95] text-white sm:text-4xl">Reaccionar.<br />Anticipar. <span className="text-neon">Atajar.</span></p>
                </div>
                <Crosshair className="mb-1 hidden text-neon/70 sm:block" size={42} strokeWidth={1} />
              </div>

              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-[1fr_auto] items-center border border-white/15 bg-ink/80 p-4 backdrop-blur-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-neon/30 bg-neon/10 text-neon"><Zap size={19} /></div>
                  <div><p className="eyebrow !text-[7px] text-muted">Focus modality</p><p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white">Velocidad de reacción</p></div>
                </div>
                <Activity size={28} className="text-cyan" strokeWidth={1.4} />
              </div>
            </div>
            <div className="absolute -right-3 top-24 hidden h-44 w-8 items-center justify-center border border-line bg-ink xl:flex">
              <span className="rotate-90 whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.28em] text-muted">Paraguay // Futsal</span>
            </div>
            <div className="absolute -bottom-4 -left-4 -z-10 h-28 w-28 dot-surface opacity-50" />
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-ink bg-neon py-3 text-ink">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
              {marqueeItems.map((item) => (
                <div key={`${group}-${item}`} className="flex items-center">
                  <span className="px-6 font-display text-lg font-bold uppercase tracking-wide sm:px-10 sm:text-xl">{item}</span>
                  <Crosshair size={15} strokeWidth={2} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="metodologia" className="relative py-24 sm:py-32">
        <div className="container-shell">
          <div className="mb-12 grid gap-7 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="eyebrow flex items-center gap-3 text-neon"><span className="text-[#53615f]">{"// 01"}</span> Sistema de entrenamiento</p>
              <h2 className="mt-5 max-w-3xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-7xl">Un arquero completo.<br /><span className="text-stroke">No solo reflejos.</span></h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted lg:justify-self-end">Cada ejercicio tiene una intención. Trabajamos el cuerpo, la lectura del juego y la mente para que cada atajada empiece antes de que llegue el remate.</p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <article className="clip-corner group relative min-h-[460px] overflow-hidden border border-line lg:col-span-7 lg:row-span-2">
              <Image src="/images/training-lab.png" alt="Entrenamiento de arqueros con ejercicios de reacción en una cancha de futsal" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 58vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/20 bg-ink/70 px-3 py-2 backdrop-blur-md"><ScanLine size={13} className="text-cyan" /><span className="eyebrow !text-[8px] text-white">Simulación de juego real</span></div>
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <p className="eyebrow text-neon">Metodología 360°</p>
                <h3 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.92] text-white sm:text-6xl">Del drill<br />al juego real.</h3>
                <p className="mt-5 max-w-md text-sm leading-6 text-[#b3bfbd]">Fundamentos aplicables a situaciones reales de futsal: salida, cobertura, achique, reja y lectura del rival.</p>
                <div className="mt-6 flex flex-wrap gap-2">{["Lectura táctica", "Juego aéreo", "Uno contra uno"].map((tag) => <span key={tag} className="border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[8px] uppercase tracking-wider text-white">{tag}</span>)}</div>
              </div>
            </article>

            <article className="clip-corner group relative min-h-[220px] overflow-hidden bg-neon p-7 text-ink lg:col-span-5">
              <Zap className="absolute -bottom-8 -right-5 h-44 w-44 rotate-12 text-ink/[0.08] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" strokeWidth={1} />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between"><span className="font-mono text-[9px] font-semibold uppercase tracking-widest">Módulo / 02</span><Zap size={22} /></div>
                <div className="mt-10"><h3 className="font-display text-4xl font-extrabold uppercase leading-[0.88] sm:text-5xl">Velocidad<br />de reacción</h3><p className="mt-4 max-w-xs text-xs font-medium leading-5 text-ink/70">Respuesta más rápida ante estímulos visuales y remates imprevistos.</p></div>
              </div>
            </article>

            <article className="panel-line clip-corner group relative min-h-[220px] overflow-hidden p-7 lg:col-span-5">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-cyan/10 transition-transform duration-500 group-hover:scale-125" /><div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-cyan/20" />
              <Brain className="absolute bottom-5 right-6 text-cyan/20" size={90} strokeWidth={1} />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between"><span className="eyebrow !text-[8px] text-muted">Módulo / 03</span><Brain size={22} className="text-cyan" /></div>
                <div className="mt-10"><h3 className="font-display text-4xl font-extrabold uppercase leading-[0.88] text-white sm:text-5xl">Toma de<br /><span className="text-cyan">decisiones</span></h3><p className="mt-4 max-w-xs text-xs leading-5 text-muted">Leer la jugada, elegir la mejor opción y ejecutar con criterio.</p></div>
              </div>
            </article>

            {[
              { icon: Crosshair, number: "04", title: "Técnica de atajada", text: "Posición, bloqueo, desvío y control bajo los tres palos.", color: "text-neon" },
              { icon: Move, number: "05", title: "Coordinación", text: "Equilibrio, ritmo y sincronización de todo el cuerpo.", color: "text-cyan" },
              { icon: Dumbbell, number: "06", title: "Potencia funcional", text: "Fuerza y explosividad aplicadas al movimiento del arquero.", color: "text-neon" },
              { icon: ShieldCheck, number: "07", title: "Confianza en el arco", text: "Seguridad, concentración y respuesta después de cada jugada.", color: "text-cyan" },
            ].map((item) => (
              <article key={item.number} className="group border border-line bg-panel p-6 transition-colors hover:border-[#4a5a57] lg:col-span-3">
                <div className="flex items-center justify-between"><item.icon size={25} strokeWidth={1.5} className={item.color} /><span className="font-mono text-[9px] text-[#4f5e5c]">/{item.number}</span></div>
                <h3 className="mt-10 font-display text-2xl font-bold uppercase leading-none text-white">{item.title}</h3>
                <p className="mt-3 text-xs leading-5 text-muted">{item.text}</p>
                <div className="mt-5 h-px w-8 bg-line transition-all duration-300 group-hover:w-full group-hover:bg-neon/40" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="coach" className="border-y border-line bg-panel py-24 sm:py-32">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="clip-corner dot-surface relative flex min-h-[440px] items-center justify-center overflow-hidden border border-line bg-ink">
            <div className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted">Coach ID · PY / GK</div>
            <span className="text-stroke absolute font-display text-[240px] font-black leading-none tracking-[-0.08em] sm:text-[300px]">PY</span>
            <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border border-neon/40 bg-ink/80 text-center shadow-[0_0_70px_rgba(200,255,56,0.08)] backdrop-blur-sm">
              <div className="absolute inset-2 rounded-full border border-dashed border-cyan/25" />
              <Trophy size={25} className="mb-3 text-neon" strokeWidth={1.5} />
              <p className="font-display text-2xl font-bold uppercase leading-[0.9] text-white">Selección<br />Paraguaya</p>
              <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-neon">Futsal</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex h-2"><span className="flex-1 bg-[#d52b3f]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#273d8e]" /></div>
            <Crosshair className="absolute bottom-8 right-7 text-white/20" size={34} strokeWidth={1} />
          </div>

          <div>
            <p className="eyebrow flex items-center gap-3 text-cyan"><span className="text-[#53615f]">{"// 02"}</span> Dirección técnica</p>
            <h2 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-7xl">Experiencia de élite.<br /><span className="text-neon">Mirada de coach.</span></h2>
            <p className="mt-7 max-w-xl text-[15px] leading-7 text-muted">Aprendé de quien vive el arco desde adentro. Nuestro entrenador es <strong className="font-medium text-white">arquero profesional de trayectoria</strong> y <strong className="font-medium text-white">arquero oficial de la Selección Paraguaya de Futsal</strong>.</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">Su experiencia en el máximo nivel se transforma en ejercicios claros, exigentes y adaptados a cada edad para acelerar tu desarrollo.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 border border-line bg-ink/60 p-4"><BadgeCheck size={23} className="shrink-0 text-neon" /><div><p className="font-mono text-[9px] uppercase tracking-wider text-white">Arquero profesional</p><p className="mt-1 text-[10px] text-muted">Experiencia de alto rendimiento</p></div></div>
              <div className="flex items-center gap-3 border border-line bg-ink/60 p-4"><ShieldCheck size={23} className="shrink-0 text-cyan" /><div><p className="font-mono text-[9px] uppercase tracking-wider text-white">Selección Paraguaya</p><p className="mt-1 text-[10px] text-muted">Futsal · Representación nacional</p></div></div>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-6">
              {["Metodología específica", "Corrección individual", "Exigencia con propósito"].map((item) => <span key={item} className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-[#b5c0be]"><Check size={13} className="text-neon" />{item}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section id="jornada" className="grid-surface py-24 sm:py-32">
        <div className="container-shell">
          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="eyebrow flex items-center gap-3 text-neon"><span className="text-[#53615f]">{"// 03"}</span> Plan de jornada</p><h2 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.9] text-white sm:text-7xl">Dos horas.<br /><span className="text-stroke">Nada queda al azar.</span></h2></div>
            <p className="max-w-xs text-xs leading-6 text-muted">Una progresión pensada para llegar a la última jugada con más herramientas y mejor lectura.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="border border-line bg-panel/90 p-6 sm:p-9">
              {schedule.map((item, index) => (
                <div key={item.time} className="group grid grid-cols-[64px_1fr] gap-4 border-b border-line py-5 last:border-0 sm:grid-cols-[82px_1fr_auto] sm:gap-6">
                  <div className="font-mono text-xs font-medium text-neon">{item.time}</div>
                  <div><h3 className="font-display text-xl font-semibold uppercase text-white sm:text-2xl">{item.title}</h3><p className="mt-1 text-xs leading-5 text-muted">{item.text}</p></div>
                  <span className="hidden font-mono text-[9px] text-[#4f5e5c] sm:block">0{index + 1}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-5">
              <div className="clip-corner relative flex-1 overflow-hidden bg-cyan p-7 text-ink sm:p-9">
                <MapPin className="absolute -bottom-8 -right-8 h-44 w-44 text-ink/[0.07]" strokeWidth={1} />
                <div className="relative">
                  <div className="flex items-center justify-between"><p className="eyebrow font-semibold">Base de operaciones</p><MapPin size={21} /></div>
                  <h3 className="mt-12 font-display text-5xl font-black uppercase leading-[0.85] sm:text-6xl">Universidad<br />Americana</h3>
                  <p className="mt-5 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-wider"><CircleDot size={12} /> Asunción · Paraguay</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-px border border-line bg-line">
                <div className="bg-panel p-6"><Clock3 size={20} className="text-neon" /><p className="mt-5 font-display text-3xl font-bold uppercase text-white">09—11 hs</p><p className="mt-1 text-[10px] text-muted">Duración · 2 horas</p></div>
                <div className="bg-panel p-6"><Users size={20} className="text-cyan" /><p className="mt-5 font-display text-3xl font-bold uppercase text-white">6—17</p><p className="mt-1 text-[10px] text-muted">Edades · Años</p></div>
              </div>
              <div className="flex items-center gap-4 border border-neon/25 bg-neon/5 p-5"><span className="h-2 w-2 shrink-0 rounded-full bg-neon pulse-dot" /><p className="text-xs leading-5 text-[#c3ceca]"><strong className="font-medium text-neon">Cupos limitados.</strong> Reservá el tuyo antes de que se complete la jornada.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="inversion" className="border-y border-line bg-panel py-20 sm:py-24">
        <div className="container-shell">
          <div className="clip-corner grid overflow-hidden border border-line bg-ink lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-7 sm:p-10 lg:p-12">
              <p className="eyebrow text-neon">{"// 04 · Inversión"}</p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="font-display text-xl font-semibold uppercase text-muted">Acceso a la jornada</p><p className="mt-1 font-display text-6xl font-black uppercase tracking-tight text-white sm:text-7xl">Gs. 280.000</p></div>
                <span className="mb-2 w-fit border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-wider text-muted">Por deportista</span>
              </div>
              <div className="mt-9 grid gap-x-8 gap-y-4 border-t border-line pt-7 sm:grid-cols-2">
                {["Sesión completa de 09:00 a 11:00", "Entrenamiento específico de arquero", "Técnica, reacción y coordinación", "Fundamentos aplicados al juego real"].map((item) => <div key={item} className="flex items-start gap-3 text-xs leading-5 text-[#b5c0be]"><span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-neon/40 text-neon"><Check size={11} /></span>{item}</div>)}
              </div>
            </div>
            <div className="dot-surface relative flex flex-col justify-center overflow-hidden bg-neon p-7 text-ink sm:p-10 lg:p-12">
              <Target className="absolute -right-10 -top-10 h-48 w-48 text-ink/[0.07]" strokeWidth={1} />
              <div className="relative"><p className="eyebrow font-semibold">Plazas por jornada</p><h3 className="mt-4 font-display text-6xl font-black uppercase leading-[0.82] sm:text-7xl">Cupos<br />limitados.</h3><p className="mt-5 max-w-sm text-xs font-medium leading-5 text-ink/70">Asegurá tu lugar completando el registro. La confirmación se realiza directamente con el entrenador.</p><a href="#inscripcion" className="group mt-8 flex h-13 items-center justify-between bg-ink px-5 py-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-ink">Reservar mi lugar <ArrowRight size={17} className="text-neon transition-transform group-hover:translate-x-1" /></a></div>
            </div>
          </div>
        </div>
      </section>

      <section id="inscripcion" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-neon/[0.035] blur-[120px]" />
        <div className="container-shell relative grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow flex items-center gap-3 text-neon"><span className="text-[#53615f]">{"// 05"}</span> Inscripción online</p>
            <h2 className="mt-5 font-display text-6xl font-black uppercase leading-[0.83] tracking-tight text-white sm:text-7xl">Tu lugar<br />en el arco<br /><span className="neon-text">empieza acá.</span></h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted">Completá el registro en menos de dos minutos. Vamos a usar los datos para organizar la jornada y contactar al tutor.</p>
            <div className="mt-8 space-y-4">
              {[
                ["01", "Completá el formulario", "Datos del deportista y del tutor."],
                ["02", "Recibimos tu registro", "Vas a obtener un código único."],
                ["03", "El coach te contacta", "Confirmación de cupo y jornada."],
              ].map((step) => <div key={step[0]} className="flex gap-4"><span className="font-mono text-[9px] text-neon">{step[0]}</span><div className="border-l border-line pl-4"><p className="font-display text-lg font-semibold uppercase text-white">{step[1]}</p><p className="mt-0.5 text-[11px] text-muted">{step[2]}</p></div></div>)}
            </div>
            <a href={coachWhatsAppUrl()} target="_blank" rel="noreferrer" className="group mt-9 flex max-w-md items-center gap-4 border border-line bg-panel p-4 transition-colors hover:border-neon/50">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-neon/10 text-neon"><MessageCircle size={20} /></span><span className="min-w-0 flex-1"><span className="eyebrow !text-[8px] text-muted">¿Tenés una consulta?</span><span className="mt-1 block font-mono text-[11px] text-white">{SITE.phoneDisplay}</span></span><ArrowUpRight size={17} className="text-neon transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
          <RegistrationForm />
        </div>
      </section>

      <section className="border-t border-line bg-panel py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <div><p className="eyebrow text-cyan">Antes de entrar en el arco</p><h2 className="mt-4 font-display text-4xl font-bold uppercase text-white sm:text-5xl">Preguntas<br />frecuentes.</h2><p className="mt-5 text-xs leading-6 text-muted">¿Otra duda? Escribinos directamente por WhatsApp al <a className="text-white underline decoration-neon/50 underline-offset-4" href={coachWhatsAppUrl()} target="_blank" rel="noreferrer">{SITE.phoneDisplay}</a>.</p></div>
          <div className="border-t border-line">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group border-b border-line" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-display text-xl font-semibold uppercase text-white marker:hidden sm:text-2xl"><span>{faq.question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-neon transition-colors group-open:bg-neon group-open:text-ink"><ChevronRight size={16} className="transition-transform group-open:rotate-90" /></span></summary>
                <p className="max-w-2xl pb-6 pr-10 text-sm leading-7 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-ink pb-8 pt-14">
        <div className="container-shell">
          <div className="grid gap-10 border-b border-line pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
            <div><Logo /><p className="mt-5 max-w-sm text-xs leading-6 text-muted">Desarrollo integral de arqueros de futsal. Técnica, reacción y criterio para dominar el arco.</p><div className="mt-5 flex h-1.5 w-24"><span className="flex-1 bg-[#d52b3f]" /><span className="flex-1 bg-white" /><span className="flex-1 bg-[#273d8e]" /></div></div>
            <div><p className="eyebrow mb-5 text-[#5f6e6c]">Explorá</p><div className="flex flex-col items-start gap-3">{[["#metodologia", "Entrenamiento"], ["#coach", "El coach"], ["#jornada", "La jornada"], ["#inscripcion", "Inscripción"]].map((link) => <a key={link[0]} href={link[0]} className="text-xs text-[#b5c0be] transition-colors hover:text-neon">{link[1]}</a>)}</div></div>
            <div><p className="eyebrow mb-5 text-[#5f6e6c]">Contacto directo</p><a href={coachWhatsAppUrl()} target="_blank" rel="noreferrer" className="font-display text-2xl font-semibold text-white transition-colors hover:text-neon">{SITE.phoneDisplay}</a><p className="mt-3 flex items-center gap-2 text-xs text-muted"><MapPin size={13} className="text-cyan" />{SITE.location} · Paraguay</p><p className="mt-2 flex items-center gap-2 text-xs text-muted"><Clock3 size={13} className="text-neon" />{SITE.schedule}</p></div>
          </div>
          <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between"><p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#53615f]">© {new Date().getFullYear()} ARK//PY · Hecho en Paraguay</p><Link href="/admin" className="flex w-fit items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#687674] transition-colors hover:text-neon"><ShieldCheck size={12} /> Panel privado del entrenador <ArrowUpRight size={11} /></Link></div>
        </div>
      </footer>

      <a href={coachWhatsAppUrl()} target="_blank" rel="noreferrer" className="fixed bottom-4 right-4 z-40 flex h-13 w-13 items-center justify-center rounded-full border border-neon/40 bg-neon p-4 text-ink shadow-[0_0_30px_rgba(200,255,56,0.2)] transition-transform hover:scale-105 sm:bottom-6 sm:right-6" aria-label="Consultar por WhatsApp"><MessageCircle size={22} /></a>
    </main>
  );
}
