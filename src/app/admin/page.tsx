import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { AdminDashboard } from "@/components/admin-dashboard";
import { AdminLogin } from "@/components/admin-login";
import { db } from "@/db";
import { registrations } from "@/db/schema";
import { isCoachAuthenticated } from "@/lib/auth";
import { notificationConfiguration } from "@/lib/notifications";
import { toRegistrationDTO } from "@/lib/registration";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel del entrenador",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isCoachAuthenticated())) return <AdminLogin />;

  const rows = await db.select().from(registrations).orderBy(desc(registrations.createdAt));
  return (
    <AdminDashboard
      initialRegistrations={rows.map(toRegistrationDTO)}
      notificationConfig={notificationConfiguration()}
    />
  );
}
