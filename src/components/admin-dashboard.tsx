"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Download,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE } from "@/lib/config";
import type { RegistrationDTO } from "@/lib/registration";
import { EXPERIENCE_LABELS } from "@/lib/registration";
import { SESSIONS } from "@/lib/sessions";

type Tab = "overview" | "registrations" | "agenda";
type NotificationConfig = { email: boolean; whatsapp: boolean };

const STATUS_META: Record<string, { label: string; className: string; dot: string }> = {
  pending: { label: "Pendiente", className: "border-amber-300/25 bg-amber-300/5 text-amber-200", dot: "bg-amber-300" },
  confirmed: { label: "Confirmado", className: "border-neon/25 bg-neon/5 text-neon", dot: "bg-neon" },
  cancelled: { label: "Cancelado", className: "border-red-400/25 bg-red-400/5 text-red-300", dot: "bg-red-400" },
};

const dateFormatter = new Intl.DateTimeFormat("es-PY", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "America/Asuncion",
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-PY", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Asuncion",
});

function formatDate(value: string | Date) {
  return dateFormatter.format(value instanceof Date ? value : new Date(value));
}

function formatDateTime(value: string) {
  return dateTimeFormatter.format(new Date(value));
}

function internationalPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("595") ? digits : `595${digits.replace(/^0/, "")}`;
}

function StatusBadge({ status }: { status: string }) {
  const meta = STATUS_META[status] ?? STATUS_META.pending;
  return <span className={`inline-flex w-fit items-center gap-2 border px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider ${meta.className}`}><span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />{meta.label}</span>;
}

function NotificationBadge({ status }: { status: string }) {
  const meta = status === "sent"
    ? { label: "Enviado", className: "text-neon" }
    : status === "error"
      ? { label: "Error", className: "text-red-300" }
      : status === "not_configured"
        ? { label: "Sin configurar", className: "text-muted" }
        : { label: "Pendiente", className: "text-amber-200" };
  return <span className={`font-mono text-[8px] uppercase tracking-wider ${meta.className}`}>{meta.label}</span>;
}

export function AdminDashboard({
  initialRegistrations,
  notificationConfig,
}: {
  initialRegistrations: RegistrationDTO[];
  notificationConfig: NotificationConfig;
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialRegistrations);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<RegistrationDTO | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selected]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const haystack = `${item.fullName} ${item.code} ${item.phone} ${item.email ?? ""} ${item.guardianName} ${item.guardianPhone} ${item.age}`.toLowerCase();
      return matchesStatus && (!search || haystack.includes(search));
    });
  }, [items, query, statusFilter]);

  const total = items.length;
  const confirmed = items.filter((item) => item.status === "confirmed").length;
  const averageAge = total ? (items.reduce((sum, item) => sum + item.age, 0) / total).toFixed(1) : "—";
  const today = formatDate(new Date());
  const todayCount = items.filter((item) => formatDate(item.createdAt) === today).length;
  const ageGroups = [
    { label: "6—8 años", short: "6—8", count: items.filter((item) => item.age >= 6 && item.age <= 8).length },
    { label: "9—11 años", short: "9—11", count: items.filter((item) => item.age >= 9 && item.age <= 11).length },
    { label: "12—14 años", short: "12—14", count: items.filter((item) => item.age >= 12 && item.age <= 14).length },
    { label: "15—17 años", short: "15—17", count: items.filter((item) => item.age >= 15 && item.age <= 17).length },
  ];
  const maxAgeCount = Math.max(1, ...ageGroups.map((group) => group.count));
  const sessionCounts = SESSIONS.map((session) => ({
    ...session,
    count: items.filter((item) => item.sessionId === session.id).length,
  }));

  const tabs = [
    { id: "overview" as const, label: "Resumen", icon: LayoutDashboard },
    { id: "registrations" as const, label: "Inscriptos", icon: Users },
    { id: "agenda" as const, label: "Agenda", icon: CalendarDays },
  ];

  const titles: Record<Tab, { eyebrow: string; title: string; description: string }> = {
    overview: { eyebrow: "Centro de control", title: "Resumen general", description: "Una lectura rápida de tu colonia y sus próximas jornadas." },
    registrations: { eyebrow: "Base de datos", title: "Inscriptos", description: "Buscá, revisá y gestioná cada inscripción." },
    agenda: { eyebrow: "Organización", title: "Agenda de jornadas", description: "Deportistas agrupados según la jornada seleccionada." },
  };

  async function refreshData() {
    setRefreshing(true);
    try {
      const response = await fetch("/api/admin/registrations", { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      const data = (await response.json()) as { registrations?: RegistrationDTO[] };
      if (!response.ok || !data.registrations) throw new Error("No se pudieron actualizar los datos.");
      setItems(data.registrations);
      setToast("Datos actualizados correctamente.");
    } catch (error) {
      setToast(error instanceof Error ? error.message : "No se pudieron actualizar los datos.");
    } finally {
      setRefreshing(false);
    }
  }

  async function updateStatus(id: string, status: string) {
    setUpdatingId(id);
    try {
      const response = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await response.json()) as { registration?: RegistrationDTO; error?: string };
      if (!response.ok || !data.registration) throw new Error(data.error || "No se pudo cambiar el estado.");
      setItems((current) => current.map((item) => item.id === id ? data.registration! : item));
      setSelected((current) => current?.id === id ? data.registration! : current);
      setToast(`Inscripción ${data.registration.code} actualizada.`);
    } catch (error) {
      setToast(error instanceof Error ? error.message : "No se pudo cambiar el estado.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function logout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin");
    router.refresh();
  }

  function exportCsv() {
    const headers = ["Código", "Deportista", "Fecha de nacimiento", "Edad", "Teléfono", "Email", "Tutor", "Teléfono tutor", "Jornada", "Experiencia", "Estado", "Fecha de registro", "Comentarios"];
    const rows = filtered.map((item) => [
      item.code,
      item.fullName,
      item.birthDate,
      item.age,
      item.phone,
      item.email ?? "",
      item.guardianName,
      item.guardianPhone,
      item.sessionName,
      EXPERIENCE_LABELS[item.experience] ?? item.experience,
      STATUS_META[item.status]?.label ?? item.status,
      formatDateTime(item.createdAt),
      item.notes ?? "",
    ]);
    const cell = (value: string | number) => {
      let text = String(value ?? "");
      if (/^[=+\-@]/.test(text)) text = `'${text}`;
      return `"${text.replace(/"/g, '""')}"`;
    };
    const csv = `\uFEFF${[headers, ...rows].map((row) => row.map(cell).join(",")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `arkpy-inscriptos-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    setToast(`${filtered.length} registro${filtered.length === 1 ? "" : "s"} exportado${filtered.length === 1 ? "" : "s"}.`);
  }

  return (
    <div className="min-h-screen bg-[#080c0d] text-[#eef2ed]">
      <aside className="no-print fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-panel lg:flex">
        <div className="flex h-24 items-center border-b border-line px-6"><Logo /></div>
        <div className="px-4 py-7">
          <p className="eyebrow mb-3 px-3 !text-[8px] text-[#53615f]">Panel de control</p>
          <nav className="space-y-1" aria-label="Navegación del panel">
            {tabs.map((tab) => (
              <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`flex w-full items-center gap-3 px-3 py-3 text-left font-mono text-[10px] uppercase tracking-wider transition-colors ${activeTab === tab.id ? "bg-neon/10 text-neon" : "text-muted hover:bg-white/[0.03] hover:text-white"}`}>
                <tab.icon size={17} strokeWidth={1.7} /><span className="flex-1">{tab.label}</span>{tab.id === "registrations" && <span className="border border-line px-1.5 py-0.5 text-[8px]">{total}</span>}{activeTab === tab.id && <span className="h-1 w-1 rounded-full bg-neon" />}
              </button>
            ))}
          </nav>
        </div>
        <div className="mx-6 border-t border-line pt-6">
          <p className="eyebrow mb-4 !text-[8px] text-[#53615f]">Canales de aviso</p>
          <div className="space-y-3 text-[10px]">
            <div className="flex items-center gap-2"><Mail size={13} className={notificationConfig.email ? "text-neon" : "text-muted"} /><span className="flex-1 text-muted">Correo</span><span className={notificationConfig.email ? "text-neon" : "text-amber-200"}>{notificationConfig.email ? "Activo" : "Pendiente"}</span></div>
            <div className="flex items-center gap-2"><MessageCircle size={13} className={notificationConfig.whatsapp ? "text-neon" : "text-muted"} /><span className="flex-1 text-muted">WhatsApp</span><span className={notificationConfig.whatsapp ? "text-neon" : "text-amber-200"}>{notificationConfig.whatsapp ? "Activo" : "Pendiente"}</span></div>
          </div>
        </div>
        <div className="mt-auto p-5">
          <div className="border border-line bg-ink/60 p-4">
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center border border-neon/30 bg-neon/5 text-neon"><ShieldCheck size={17} /></span><div className="min-w-0"><p className="truncate font-display text-lg font-semibold uppercase text-white">Coach ARK//PY</p><p className="font-mono text-[7px] uppercase tracking-wider text-muted">Administrador</p></div></div>
            <button type="button" onClick={logout} disabled={loggingOut} className="mt-4 flex w-full items-center gap-2 border-t border-line pt-3 font-mono text-[8px] uppercase tracking-wider text-muted transition-colors hover:text-red-300 disabled:opacity-50">{loggingOut ? <LoaderCircle size={12} className="animate-spin" /> : <LogOut size={12} />} Cerrar sesión</button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="no-print flex h-20 items-center justify-between border-b border-line bg-panel px-5 lg:hidden">
          <Logo />
          <button type="button" onClick={logout} disabled={loggingOut} className="flex h-10 w-10 items-center justify-center border border-line text-muted" aria-label="Cerrar sesión">{loggingOut ? <LoaderCircle size={16} className="animate-spin" /> : <LogOut size={16} />}</button>
        </header>
        <nav className="no-print custom-scrollbar flex overflow-x-auto border-b border-line bg-panel px-4 lg:hidden" aria-label="Navegación móvil del panel">
          {tabs.map((tab) => <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-4 font-mono text-[9px] uppercase tracking-wider ${activeTab === tab.id ? "border-neon text-neon" : "border-transparent text-muted"}`}><tab.icon size={14} />{tab.label}{tab.id === "registrations" && <span>({total})</span>}</button>)}
        </nav>

        <main className="mx-auto max-w-[1500px] p-5 sm:p-8 lg:p-10">
          <header className="no-print mb-8 flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="eyebrow text-neon">{titles[activeTab].eyebrow} <span className="mx-2 text-[#40504d]">/</span> <span className="text-muted">{formatDate(new Date())}</span></p><h1 className="mt-2 font-display text-4xl font-bold uppercase leading-none text-white sm:text-5xl">{titles[activeTab].title}</h1><p className="mt-2 text-xs text-muted">{titles[activeTab].description}</p></div>
            <div className="flex items-center gap-2">
              <Link href="/" target="_blank" className="hidden h-10 items-center gap-2 border border-line px-4 font-mono text-[8px] uppercase tracking-wider text-muted transition-colors hover:border-cyan hover:text-cyan sm:flex">Ver sitio <ArrowUpRight size={12} /></Link>
              <button type="button" onClick={refreshData} disabled={refreshing} className="flex h-10 items-center gap-2 border border-line px-4 font-mono text-[8px] uppercase tracking-wider text-white transition-colors hover:border-neon hover:text-neon disabled:opacity-50"><RefreshCw size={13} className={refreshing ? "animate-spin" : ""} /> Actualizar</button>
            </div>
          </header>

          {activeTab === "overview" && (
            <div className="space-y-5">
              {(!notificationConfig.email || !notificationConfig.whatsapp) && (
                <div className="no-print flex items-start gap-4 border border-cyan/20 bg-cyan/[0.035] p-4 sm:items-center">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-cyan/10 text-cyan"><BellRing size={17} /></span>
                  <div className="flex-1"><p className="font-mono text-[9px] uppercase tracking-wider text-cyan">Notificaciones automáticas</p><p className="mt-1 text-[11px] leading-5 text-muted">Correo: <span className={notificationConfig.email ? "text-neon" : "text-amber-200"}>{notificationConfig.email ? "activo" : "pendiente de configuración"}</span> · WhatsApp: <span className={notificationConfig.whatsapp ? "text-neon" : "text-amber-200"}>{notificationConfig.whatsapp ? "activo" : "pendiente de configuración"}</span>. Las inscripciones se guardan siempre en el panel.</p></div>
                </div>
              )}

              <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Métricas principales">
                {[
                  { label: "Inscriptos totales", value: total, detail: "Registros recibidos", icon: Users, color: "text-neon", bg: "bg-neon/10" },
                  { label: "Cupos confirmados", value: confirmed, detail: `${total - confirmed} sin confirmar`, icon: BadgeCheck, color: "text-cyan", bg: "bg-cyan/10" },
                  { label: "Edad promedio", value: averageAge, detail: total ? "Años entre inscriptos" : "Sin datos todavía", icon: Activity, color: "text-neon", bg: "bg-neon/10" },
                  { label: "Registros de hoy", value: todayCount, detail: "Hora de Paraguay", icon: CalendarDays, color: "text-cyan", bg: "bg-cyan/10" },
                ].map((stat) => (
                  <article key={stat.label} className="group border border-line bg-panel p-5 transition-colors hover:border-[#3b4a47]">
                    <div className="flex items-start justify-between"><p className="eyebrow !text-[8px] text-muted">{stat.label}</p><span className={`flex h-9 w-9 items-center justify-center ${stat.bg} ${stat.color}`}><stat.icon size={17} /></span></div>
                    <p className="mt-5 font-display text-5xl font-bold leading-none text-white">{stat.value}{stat.label === "Edad promedio" && total > 0 && <span className="ml-1 text-lg text-muted">años</span>}</p>
                    <p className="mt-2 text-[10px] text-[#657473]">{stat.detail}</p>
                  </article>
                ))}
              </section>

              <section className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
                <article className="border border-line bg-panel p-6 sm:p-7">
                  <div className="flex items-center justify-between"><div><p className="eyebrow text-cyan">Distribución etaria</p><h2 className="mt-2 font-display text-2xl font-semibold uppercase text-white">Edades de los inscriptos</h2></div><BarChart3 size={22} className="text-[#40504d]" /></div>
                  <div className="mt-8 space-y-5">
                    {ageGroups.map((group) => (
                      <div key={group.label} className="grid grid-cols-[76px_1fr_28px] items-center gap-3 sm:grid-cols-[92px_1fr_34px] sm:gap-5">
                        <span className="font-mono text-[9px] text-muted">{group.label}</span>
                        <div className="h-2 overflow-hidden bg-[#1b2425]"><div className="h-full bg-gradient-to-r from-cyan/60 to-neon transition-all duration-500" style={{ width: `${group.count ? Math.max(4, (group.count / maxAgeCount) * 100) : 0}%` }} /></div>
                        <span className="text-right font-display text-xl font-semibold text-white">{group.count}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-line pt-4 font-mono text-[8px] uppercase tracking-wider text-[#53615f]"><span>Rango habilitado · 6 a 17 años</span><span>Total · {total}</span></div>
                </article>

                <article className="border border-line bg-panel p-6 sm:p-7">
                  <div className="flex items-center justify-between"><div><p className="eyebrow text-neon">Ocupación</p><h2 className="mt-2 font-display text-2xl font-semibold uppercase text-white">Por jornada</h2></div><CalendarDays size={22} className="text-[#40504d]" /></div>
                  <div className="mt-5">
                    {sessionCounts.map((session) => (
                      <button key={session.id} type="button" onClick={() => setActiveTab("agenda")} className="group flex w-full items-center gap-4 border-b border-line py-4 text-left last:border-0">
                        <span className="flex h-9 w-9 items-center justify-center border border-line font-mono text-[9px] text-muted transition-colors group-hover:border-neon group-hover:text-neon">{session.name.slice(-2)}</span>
                        <span className="flex-1"><span className="block font-display text-lg font-semibold uppercase text-white">{session.name}</span><span className="mt-0.5 block text-[9px] text-muted">{session.dateLabel} · 09—11 hs</span></span>
                        <span className="font-display text-2xl font-bold text-white">{session.count}</span><ChevronRight size={14} className="text-[#40504d] transition-transform group-hover:translate-x-1 group-hover:text-neon" />
                      </button>
                    ))}
                  </div>
                </article>
              </section>

              <section className="border border-line bg-panel">
                <div className="flex items-center justify-between border-b border-line p-5 sm:px-7"><div><p className="eyebrow text-muted">Actividad reciente</p><h2 className="mt-1 font-display text-2xl font-semibold uppercase text-white">Últimas inscripciones</h2></div><button type="button" onClick={() => setActiveTab("registrations")} className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-wider text-neon">Ver todos <ArrowUpRight size={12} /></button></div>
                {items.length === 0 ? <EmptyState title="Todavía no hay inscriptos" text="Las nuevas inscripciones van a aparecer acá automáticamente." /> : (
                  <div className="custom-scrollbar overflow-x-auto">
                    <table className="w-full min-w-[720px] border-collapse text-left">
                      <thead><tr className="border-b border-line font-mono text-[8px] uppercase tracking-wider text-[#657473]"><th className="px-7 py-4 font-medium">Deportista</th><th className="px-4 py-4 font-medium">Jornada</th><th className="px-4 py-4 font-medium">Registro</th><th className="px-4 py-4 font-medium">Estado</th><th className="px-7 py-4" /></tr></thead>
                      <tbody>{items.slice(0, 5).map((item) => <tr key={item.id} className="border-b border-line last:border-0 hover:bg-white/[0.015]"><td className="px-7 py-4"><button type="button" onClick={() => setSelected(item)} className="text-left"><span className="block text-xs font-medium text-white hover:text-neon">{item.fullName}</span><span className="mt-1 block font-mono text-[8px] text-muted">{item.code} · {item.age} años</span></button></td><td className="px-4 py-4 text-[11px] text-muted">{item.sessionName}</td><td className="px-4 py-4 text-[10px] text-muted">{formatDate(item.createdAt)}</td><td className="px-4 py-4"><StatusBadge status={item.status} /></td><td className="px-7 py-4 text-right"><button type="button" onClick={() => setSelected(item)} className="text-muted hover:text-neon" aria-label={`Ver a ${item.fullName}`}><ChevronRight size={15} /></button></td></tr>)}</tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          )}

          {activeTab === "registrations" && (
            <section className="border border-line bg-panel">
              <div className="no-print flex flex-col gap-3 border-b border-line p-4 sm:p-5 xl:flex-row xl:items-center">
                <div className="relative flex-1"><Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#657473]" /><label htmlFor="registration-search" className="sr-only">Buscar inscriptos</label><input id="registration-search" value={query} onChange={(event) => setQuery(event.target.value)} className="input-control !py-2.5 !pl-11" placeholder="Buscar por nombre, código, teléfono o tutor..." /></div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="status-filter" className="sr-only">Filtrar por estado</label><select id="status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="input-control !py-2.5 sm:w-44"><option value="all">Todos los estados</option><option value="pending">Pendientes</option><option value="confirmed">Confirmados</option><option value="cancelled">Cancelados</option></select>
                  <button type="button" onClick={exportCsv} disabled={filtered.length === 0} className="flex h-[42px] items-center justify-center gap-2 border border-neon/30 bg-neon/5 px-4 font-mono text-[8px] uppercase tracking-wider text-neon transition-colors hover:bg-neon hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"><Download size={14} /> Exportar CSV</button>
                </div>
              </div>
              <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[8px] uppercase tracking-wider text-[#657473]"><span>{filtered.length} de {total} registros</span>{(query || statusFilter !== "all") && <button type="button" onClick={() => { setQuery(""); setStatusFilter("all"); }} className="text-neon">Limpiar filtros</button>}</div>

              {filtered.length === 0 ? <EmptyState title={total ? "No hay coincidencias" : "Todavía no hay inscriptos"} text={total ? "Probá con otra búsqueda o cambiá el filtro de estado." : "Cuando alguien complete el formulario, vas a ver sus datos acá."} /> : (
                <>
                  <div className="no-print custom-scrollbar hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[900px] border-collapse text-left">
                      <thead><tr className="border-b border-line font-mono text-[8px] uppercase tracking-wider text-[#657473]"><th className="px-6 py-4 font-medium">Deportista</th><th className="px-4 py-4 font-medium">Contacto</th><th className="px-4 py-4 font-medium">Jornada</th><th className="px-4 py-4 font-medium">Registro</th><th className="px-4 py-4 font-medium">Estado</th><th className="px-6 py-4" /></tr></thead>
                      <tbody>{filtered.map((item) => (
                        <tr key={item.id} className="border-b border-line last:border-0 hover:bg-white/[0.015]">
                          <td className="px-6 py-4"><button type="button" onClick={() => setSelected(item)} className="text-left"><span className="block text-xs font-medium text-white hover:text-neon">{item.fullName}</span><span className="mt-1 block font-mono text-[8px] text-muted">{item.code} · {item.age} años</span></button></td>
                          <td className="px-4 py-4"><span className="block text-[10px] text-[#b5c0be]">{item.phone}</span><span className="mt-1 block max-w-40 truncate text-[9px] text-muted">{item.email || "Sin correo"}</span></td>
                          <td className="px-4 py-4"><span className="block text-[10px] text-white">{item.sessionName}</span><span className="mt-1 block text-[9px] text-muted">09—11 hs</span></td>
                          <td className="px-4 py-4 text-[10px] text-muted">{formatDate(item.createdAt)}</td>
                          <td className="px-4 py-4"><StatusBadge status={item.status} /></td>
                          <td className="px-6 py-4 text-right"><button type="button" onClick={() => setSelected(item)} className="inline-flex h-8 w-8 items-center justify-center border border-line text-muted transition-colors hover:border-neon hover:text-neon" aria-label={`Ver ficha de ${item.fullName}`}><ChevronRight size={14} /></button></td>
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                  <div className="divide-y divide-line md:hidden">{filtered.map((item) => <button key={item.id} type="button" onClick={() => setSelected(item)} className="block w-full p-5 text-left hover:bg-white/[0.02]"><div className="flex items-start justify-between gap-3"><div><p className="font-display text-xl font-semibold uppercase text-white">{item.fullName}</p><p className="mt-1 font-mono text-[8px] text-muted">{item.code} · {item.age} años</p></div><StatusBadge status={item.status} /></div><div className="mt-4 flex items-center justify-between text-[10px] text-muted"><span>{item.sessionName} · 09—11 hs</span><ChevronRight size={14} className="text-neon" /></div></button>)}</div>
                </>
              )}
            </section>
          )}

          {activeTab === "agenda" && (
            <section>
              <div className="no-print mb-5 flex flex-col gap-3 border border-line bg-panel p-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center bg-neon/10 text-neon"><CalendarDays size={17} /></span><div><p className="font-mono text-[9px] uppercase tracking-wider text-white">Universidad Americana</p><p className="mt-1 text-[10px] text-muted">Todas las jornadas · 09:00—11:00 hs</p></div></div><button type="button" onClick={() => window.print()} className="flex h-10 items-center justify-center gap-2 border border-line px-4 font-mono text-[8px] uppercase tracking-wider text-white hover:border-neon hover:text-neon"><Printer size={13} /> Imprimir agenda</button></div>
              <div className="grid items-start gap-5 xl:grid-cols-3">
                {SESSIONS.map((session, sessionIndex) => {
                  const sessionItems = items.filter((item) => item.sessionId === session.id).sort((a, b) => a.fullName.localeCompare(b.fullName));
                  return (
                    <article key={session.id} className="print-card border border-line bg-panel">
                      <header className="relative overflow-hidden border-b border-line bg-ink p-6">
                        <span className="text-stroke absolute -right-2 -top-5 font-display text-8xl font-black">0{sessionIndex + 1}</span>
                        <div className="relative"><div className="flex items-center justify-between"><p className="eyebrow text-neon">Jornada / 0{sessionIndex + 1}</p><span className="border border-line px-2 py-1 font-mono text-[8px] text-white">{sessionItems.length} {sessionItems.length === 1 ? "inscripto" : "inscriptos"}</span></div><h2 className="mt-5 font-display text-4xl font-bold uppercase text-white">{session.name}</h2><p className="mt-2 text-xs text-amber-200">{session.dateLabel}</p><div className="mt-5 space-y-2 text-[10px] text-muted"><p className="flex items-center gap-2"><Clock3 size={12} className="text-cyan" /> 09:00—11:00 hs</p><p className="flex items-center gap-2"><MapPin size={12} className="text-cyan" /> {SITE.location}</p></div></div>
                      </header>
                      <div className="min-h-56 p-4">
                        {sessionItems.length === 0 ? <div className="flex min-h-48 flex-col items-center justify-center text-center"><Users size={25} className="text-[#35423f]" /><p className="mt-3 font-display text-xl uppercase text-muted">Jornada disponible</p><p className="mt-1 text-[10px] text-[#53615f]">Sin inscriptos todavía</p></div> : <div className="space-y-2">{sessionItems.map((item, index) => <button key={item.id} type="button" onClick={() => setSelected(item)} className="no-print group flex w-full items-center gap-3 border border-transparent bg-ink/50 p-3 text-left transition-colors hover:border-line"><span className="font-mono text-[8px] text-[#40504d]">{String(index + 1).padStart(2, "0")}</span><span className="min-w-0 flex-1"><span className="block truncate text-[11px] font-medium text-white group-hover:text-neon">{item.fullName}</span><span className="mt-1 block font-mono text-[8px] text-muted">{item.age} años · {item.code}</span></span><span className={`h-1.5 w-1.5 rounded-full ${STATUS_META[item.status]?.dot ?? "bg-amber-300"}`} /><ChevronRight size={13} className="text-[#40504d]" /></button>)}</div>}
                        {sessionItems.length > 0 && <div className="mt-3 hidden border-t border-line pt-3 print:block">{sessionItems.map((item) => <p key={item.id} className="py-1 text-xs">{item.fullName} · {item.age} años · {item.guardianPhone}</p>)}</div>}
                      </div>
                      <footer className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[8px] uppercase tracking-wider text-[#53615f]"><span>ARK//PY · Agenda</span><span>{sessionItems.filter((item) => item.status === "confirmed").length} confirmados</span></footer>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>

      {selected && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="registration-detail-title" className="custom-scrollbar max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#3a4947] bg-panel shadow-2xl">
            <header className="sticky top-0 z-10 flex items-start justify-between border-b border-line bg-panel/95 p-5 backdrop-blur-md sm:p-6">
              <div><p className="eyebrow text-neon">Ficha de inscripción · {selected.code}</p><h2 id="registration-detail-title" className="mt-2 font-display text-3xl font-bold uppercase leading-none text-white sm:text-4xl">{selected.fullName}</h2><div className="mt-3"><StatusBadge status={selected.status} /></div></div>
              <button type="button" onClick={() => setSelected(null)} className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-muted hover:border-neon hover:text-neon" aria-label="Cerrar ficha"><X size={17} /></button>
            </header>
            <div className="p-5 sm:p-6">
              <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
                <div className="bg-ink/60 p-4"><p className="eyebrow !text-[7px] text-muted">Edad</p><p className="mt-2 font-display text-2xl font-semibold text-white">{selected.age} años</p></div>
                <div className="bg-ink/60 p-4"><p className="eyebrow !text-[7px] text-muted">Nacimiento</p><p className="mt-2 font-display text-xl font-semibold text-white">{formatDate(`${selected.birthDate}T12:00:00`)}</p></div>
                <div className="bg-ink/60 p-4"><p className="eyebrow !text-[7px] text-muted">Experiencia</p><p className="mt-2 font-display text-xl font-semibold text-white">{EXPERIENCE_LABELS[selected.experience] ?? selected.experience}</p></div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div><p className="eyebrow mb-3 text-cyan">Contacto del deportista</p><div className="space-y-3 text-xs"><p className="flex items-center gap-3 text-[#b5c0be]"><Phone size={14} className="text-muted" />{selected.phone}</p><p className="flex items-center gap-3 break-all text-[#b5c0be]"><Mail size={14} className="shrink-0 text-muted" />{selected.email || "No informó correo"}</p></div></div>
                <div><p className="eyebrow mb-3 text-cyan">Padre, madre o tutor</p><div className="space-y-3 text-xs"><p className="flex items-center gap-3 text-[#b5c0be]"><UserRound size={14} className="text-muted" />{selected.guardianName}</p><p className="flex items-center gap-3 text-[#b5c0be]"><Phone size={14} className="text-muted" />{selected.guardianPhone}</p></div></div>
              </div>

              <div className="mt-6 border border-line bg-ink/50 p-4"><div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow !text-[8px] text-muted">Jornada seleccionada</p><p className="mt-1 font-display text-2xl font-semibold uppercase text-white">{selected.sessionName}</p></div><div className="text-left sm:text-right"><p className="text-[10px] text-amber-200">{selected.sessionDate}</p><p className="mt-1 flex items-center gap-2 text-[10px] text-muted sm:justify-end"><Clock3 size={11} /> 09:00—11:00 · {SITE.location}</p></div></div></div>

              {selected.notes && <div className="mt-6"><p className="eyebrow mb-2 text-muted">Comentarios</p><p className="border-l-2 border-cyan/40 bg-cyan/[0.03] px-4 py-3 text-xs leading-6 text-[#b5c0be]">{selected.notes}</p></div>}

              <div className="mt-6"><p className="eyebrow mb-3 text-muted">Actualizar estado del cupo</p><div className="grid grid-cols-3 gap-2">{[["pending", "Pendiente"], ["confirmed", "Confirmar"], ["cancelled", "Cancelar"]].map(([value, label]) => <button key={value} type="button" disabled={updatingId === selected.id} onClick={() => updateStatus(selected.id, value)} className={`flex min-h-11 items-center justify-center gap-2 border px-2 font-mono text-[8px] uppercase tracking-wider transition-colors disabled:cursor-wait disabled:opacity-50 ${selected.status === value ? "border-neon bg-neon text-ink" : "border-line text-muted hover:border-neon/50 hover:text-white"}`}>{updatingId === selected.id ? <LoaderCircle size={12} className="animate-spin" /> : selected.status === value ? <Check size={12} /> : null}{label}</button>)}</div></div>

              <div className="mt-6 grid gap-3 border-y border-line py-4 sm:grid-cols-2"><div className="flex items-center justify-between gap-3"><span className="flex items-center gap-2 text-[10px] text-muted"><Mail size={13} /> Aviso por correo</span><NotificationBadge status={selected.emailStatus} /></div><div className="flex items-center justify-between gap-3"><span className="flex items-center gap-2 text-[10px] text-muted"><MessageCircle size={13} /> Aviso por WhatsApp</span><NotificationBadge status={selected.whatsappStatus} /></div></div>
              <p className="mt-3 font-mono text-[8px] uppercase tracking-wider text-[#53615f]">Registrado el {formatDateTime(selected.createdAt)} · Paraguay</p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row"><a href={`https://wa.me/${internationalPhone(selected.guardianPhone)}?text=${encodeURIComponent(`Hola ${selected.guardianName}, te contactamos de ARK//PY por la inscripción de ${selected.fullName} (${selected.code}).`)}`} target="_blank" rel="noreferrer" className="flex h-12 flex-1 items-center justify-center gap-2 bg-neon px-4 font-mono text-[9px] font-semibold uppercase tracking-wider text-ink hover:bg-white"><MessageCircle size={15} /> Escribir al tutor</a><button type="button" onClick={() => setSelected(null)} className="h-12 border border-line px-5 font-mono text-[9px] uppercase tracking-wider text-white hover:border-neon hover:text-neon">Cerrar ficha</button></div>
            </div>
          </section>
        </div>
      )}

      {toast && <div className="no-print fixed bottom-5 left-1/2 z-[70] flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center gap-3 border border-neon/30 bg-[#111918] px-4 py-3 text-xs text-white shadow-2xl" role="status"><span className="flex h-6 w-6 shrink-0 items-center justify-center bg-neon/10 text-neon"><Check size={13} /></span><span className="flex-1">{toast}</span><button type="button" onClick={() => setToast("")} aria-label="Cerrar aviso"><X size={14} className="text-muted" /></button></div>}
    </div>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center"><span className="flex h-14 w-14 items-center justify-center border border-line bg-ink text-[#40504d]"><Users size={24} strokeWidth={1.4} /></span><h3 className="mt-5 font-display text-2xl font-semibold uppercase text-white">{title}</h3><p className="mt-2 max-w-sm text-xs leading-5 text-muted">{text}</p></div>;
}
