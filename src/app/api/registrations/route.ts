import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { registrations } from "@/db/schema";
import { calculateAge, EXPERIENCE_LABELS } from "@/lib/registration";
import { sendCoachNotifications } from "@/lib/notifications";
import { getSession, isValidSession } from "@/lib/sessions";

export const dynamic = "force-dynamic";

type RegistrationPayload = Record<string, unknown>;

function textValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function validate(payload: RegistrationPayload) {
  const fullName = textValue(payload.fullName);
  const birthDate = textValue(payload.birthDate);
  const phone = textValue(payload.phone);
  const email = textValue(payload.email).toLowerCase();
  const guardianName = textValue(payload.guardianName);
  const guardianPhone = textValue(payload.guardianPhone);
  const sessionId = textValue(payload.sessionId);
  const experience = textValue(payload.experience);
  const notes = textValue(payload.notes);
  const consent = payload.consent === true || payload.consent === "true" || payload.consent === "on";

  if (fullName.length < 3 || fullName.length > 120) return { error: "Ingresá el nombre completo del deportista." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return { error: "Ingresá una fecha de nacimiento válida." };
  const parsedDate = new Date(`${birthDate}T12:00:00Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== birthDate) {
    return { error: "Ingresá una fecha de nacimiento válida." };
  }
  const age = calculateAge(birthDate);
  if (age === null || age < 6 || age > 17) return { error: "La colonia está dirigida a deportistas de 6 a 17 años." };
  if (phone.replace(/\D/g, "").length < 8 || phone.length > 40) return { error: "Ingresá un teléfono de contacto válido." };
  if (email && (!/^\S+@\S+\.\S+$/.test(email) || email.length > 160)) return { error: "Ingresá un correo electrónico válido." };
  if (guardianName.length < 3 || guardianName.length > 120) return { error: "Ingresá el nombre del padre, madre o tutor." };
  if (guardianPhone.replace(/\D/g, "").length < 8 || guardianPhone.length > 40) return { error: "Ingresá un teléfono válido del tutor." };
  if (!isValidSession(sessionId)) return { error: "Seleccioná una jornada válida." };
  if (!EXPERIENCE_LABELS[experience]) return { error: "Seleccioná el nivel de experiencia." };
  if (notes.length > 1000) return { error: "El comentario no puede superar los 1000 caracteres." };
  if (!consent) return { error: "Necesitamos tu autorización para registrar la inscripción." };

  return {
    value: {
      fullName,
      birthDate,
      age,
      phone,
      email: email || null,
      guardianName,
      guardianPhone,
      sessionId,
      experience,
      notes: notes || null,
    },
  };
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as RegistrationPayload;
    if (textValue(payload.website)) {
      return Response.json({ error: "No se pudo procesar la solicitud." }, { status: 400 });
    }

    const validated = validate(payload);
    if ("error" in validated) {
      return Response.json({ error: validated.error }, { status: 400 });
    }

    const code = `ARK-${randomBytes(4).toString("hex").toUpperCase()}`;
    const [created] = await db
      .insert(registrations)
      .values({ ...validated.value, code })
      .returning();

    const notifications = await sendCoachNotifications(created);
    const [updated] = await db
      .update(registrations)
      .set({ ...notifications, updatedAt: new Date() })
      .where(eq(registrations.id, created.id))
      .returning();

    const registration = updated ?? created;
    const session = getSession(registration.sessionId);
    return Response.json(
      {
        ok: true,
        registration: {
          code: registration.code,
          fullName: registration.fullName,
          sessionName: session.name,
          sessionDate: session.dateLabel,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration failed", error);
    return Response.json(
      { error: "No pudimos guardar la inscripción. Intentá nuevamente o escribinos por WhatsApp." },
      { status: 500 },
    );
  }
}
