import { eq } from "drizzle-orm";
import { db } from "@/db";
import { registrations } from "@/db/schema";
import { isCoachAuthenticated } from "@/lib/auth";
import { toRegistrationDTO } from "@/lib/registration";

export const dynamic = "force-dynamic";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ALLOWED_STATUSES = new Set(["pending", "confirmed", "cancelled"]);

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isCoachAuthenticated())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;
  if (!UUID_PATTERN.test(id)) return Response.json({ error: "Registro no válido" }, { status: 400 });
  const body = (await request.json()) as { status?: unknown };
  if (typeof body.status !== "string" || !ALLOWED_STATUSES.has(body.status)) {
    return Response.json({ error: "Estado no válido" }, { status: 400 });
  }

  const [updated] = await db
    .update(registrations)
    .set({ status: body.status, updatedAt: new Date() })
    .where(eq(registrations.id, id))
    .returning();
  if (!updated) return Response.json({ error: "Inscripción no encontrada" }, { status: 404 });
  return Response.json({ registration: toRegistrationDTO(updated) });
}
