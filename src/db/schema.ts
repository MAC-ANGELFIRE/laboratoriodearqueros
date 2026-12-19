import {
  date,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const registrations = pgTable("registrations", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: varchar("code", { length: 16 }).notNull().unique(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  birthDate: date("birth_date").notNull(),
  age: integer("age").notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  email: varchar("email", { length: 160 }),
  guardianName: varchar("guardian_name", { length: 120 }).notNull(),
  guardianPhone: varchar("guardian_phone", { length: 40 }).notNull(),
  sessionId: varchar("session_id", { length: 40 }).notNull(),
  experience: varchar("experience", { length: 40 }).notNull(),
  notes: text("notes"),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  emailStatus: varchar("email_status", { length: 30 }).notNull().default("pending"),
  whatsappStatus: varchar("whatsapp_status", { length: 30 }).notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Registration = typeof registrations.$inferSelect;
export type NewRegistration = typeof registrations.$inferInsert;
