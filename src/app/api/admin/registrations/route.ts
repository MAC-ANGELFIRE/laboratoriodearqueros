import { desc } from "drizzle-orm";
import { db } from "@/db";
import { registrations } from "@/db/schema";
import { isCoachAuthenticated } from "@/lib/auth";
import { toRegistrationDTO } from "@/lib/registration";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isCoachAuthenticated())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const rows = await db.select().from(registrations).orderBy(desc(registrations.createdAt));
  return Response.json({ registrations: rows.map(toRegistrationDTO) });
}
