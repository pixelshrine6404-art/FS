import "dotenv/config";

import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { eq } from "drizzle-orm";

import * as schema from "./db/schema.js";
import { patients } from "./db/schema.js";

// 1. Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const db = drizzle({
  client: pool,
  schema
});

async function main() {
  try {

    // 2. CREATE: Insert one patient
    console.log("\nCREATE ONE PATIENT");

    const [patient] = await db
      .insert(patients)
      .values({
        name: "Rahul Sharma",
        age: 25,
        gender: "Male",
        diagnosis: "Viral Fever"
      })
      .returning();

    console.log(patient);


    // 3. CREATE MANY: Insert multiple patients
    console.log("\nCREATE MULTIPLE PATIENTS");

    const insertedPatients = await db
      .insert(patients)
      .values([
        {
          name: "Priya Patel",
          age: 30,
          gender: "Female",
          diagnosis: "Migraine"
        },
        {
          name: "Amit Verma",
          age: 45,
          gender: "Male",
          diagnosis: "Diabetes"
        },
        {
          name: "Sneha Desai",
          age: 22,
          gender: "Female",
          diagnosis: "Anemia"
        }
      ])
      .returning();

    console.log("Patients inserted:", insertedPatients.length);


    // 4. READ: Fetch all patients
    console.log("\nFETCH ALL PATIENTS");

    const allPatients = await db
      .select()
      .from(patients);

    console.log(allPatients);


    // 5. READ: Fetch patient by ID
    console.log("\nFETCH PATIENT BY ID");

    const foundPatient = await db
      .select()
      .from(patients)
      .where(eq(patients.id, patient.id));

    console.log(foundPatient);


    // 6. UPDATE: Update patient details
    console.log("\nUPDATE PATIENT");

    const updatedPatient = await db
      .update(patients)
      .set({
        age: 26,
        diagnosis: "Recovered from Viral Fever"
      })
      .where(eq(patients.id, patient.id))
      .returning();

    console.log(updatedPatient);


    // 7. DELETE: Delete patient
    console.log("\nDELETE PATIENT");

    const deletedPatient = await db
      .delete(patients)
      .where(eq(patients.id, patient.id))
      .returning();

    console.log("Deleted:", deletedPatient[0]?.name);

  } catch (error) {
    console.error("Database operation failed:", error);
  } finally {
    // 8. Close connection pool
    await pool.end();
  }
}

main();
