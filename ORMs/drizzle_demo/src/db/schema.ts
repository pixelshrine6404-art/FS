import {
  pgTable,
  serial,
  varchar,
  integer,
  timestamp
} from "drizzle-orm/pg-core";

export const patients = pgTable("patients", {
  id: serial("id").primaryKey(),

  name: varchar("name", { length: 255 }).notNull(),

  age: integer("age").notNull(),

  gender: varchar("gender", { length: 20 }).notNull(),

  diagnosis: varchar("diagnosis", { length: 255 }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull()
});
