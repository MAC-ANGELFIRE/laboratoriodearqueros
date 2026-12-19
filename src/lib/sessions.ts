export const SESSIONS = [
  {
    id: "jornada-01",
    name: "Jornada 01",
    label: "Primera jornada",
    dateLabel: "Fecha a confirmar",
    shortDate: "PRÓXIMAMENTE",
  },
  {
    id: "jornada-02",
    name: "Jornada 02",
    label: "Segunda jornada",
    dateLabel: "Fecha a confirmar",
    shortDate: "PRÓXIMAMENTE",
  },
  {
    id: "jornada-03",
    name: "Jornada 03",
    label: "Tercera jornada",
    dateLabel: "Fecha a confirmar",
    shortDate: "PRÓXIMAMENTE",
  },
] as const;

export type Session = (typeof SESSIONS)[number];

export function getSession(id: string): Session {
  return SESSIONS.find((session) => session.id === id) ?? SESSIONS[0];
}

export function isValidSession(id: string) {
  return SESSIONS.some((session) => session.id === id);
}
