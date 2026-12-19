import type { Registration } from "@/db/schema";
import { getSession } from "@/lib/sessions";

export type RegistrationDTO = {
  id: string;
  code: string;
  fullName: string;
  birthDate: string;
  age: number;
  phone: string;
  email: string | null;
  guardianName: string;
  guardianPhone: string;
  sessionId: string;
  sessionName: string;
  sessionDate: string;
  experience: string;
  notes: string | null;
  status: string;
  emailStatus: string;
  whatsappStatus: string;
  createdAt: string;
};

export function toRegistrationDTO(registration: Registration): RegistrationDTO {
  const session = getSession(registration.sessionId);
  return {
    id: registration.id,
    code: registration.code,
    fullName: registration.fullName,
    birthDate: registration.birthDate,
    age: registration.age,
    phone: registration.phone,
    email: registration.email,
    guardianName: registration.guardianName,
    guardianPhone: registration.guardianPhone,
    sessionId: registration.sessionId,
    sessionName: session.name,
    sessionDate: session.dateLabel,
    experience: registration.experience,
    notes: registration.notes,
    status: registration.status,
    emailStatus: registration.emailStatus,
    whatsappStatus: registration.whatsappStatus,
    createdAt: registration.createdAt.toISOString(),
  };
}

export function calculateAge(birthDate: string, now = new Date()) {
  const birth = new Date(`${birthDate}T12:00:00`);
  if (Number.isNaN(birth.getTime())) return null;
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

export const EXPERIENCE_LABELS: Record<string, string> = {
  inicial: "Iniciación",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
  competicion: "Competición",
};
