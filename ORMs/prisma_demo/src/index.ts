
import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL!;

const adapter = new PrismaPg({
  connectionString
});

const prisma = new PrismaClient({
  adapter
});

async function main() {
  try {
    console.log("\nCREATE ONE PATIENT");

    const patient = await prisma.patient.create({
      data: {
        name: "Rohit Sharma",
        age: 25,
        gender: "Male",
        diagnosis: "Viral Fever"
      }
    });

    console.log(patient);

    console.log("\nCREATE MULTIPLE PATIENTS");

    const result = await prisma.patient.createMany({
      data: [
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
      ]
    });

    console.log("Patients inserted:", result.count);


    console.log("\nFETCH ALL PATIENTS");

    const patients = await prisma.patient.findMany();

    console.log(patients);


    console.log("\nFETCH PATIENT BY ID");

    const foundPatient = await prisma.patient.findUnique({
      where: {
        id: patient.id
      }
    });

    console.log(foundPatient);



    console.log("\nUPDATE PATIENT");

    const updatedPatient = await prisma.patient.update({
      where: {
        id: patient.id
      },
      data: {
        age: 26,
        diagnosis: "Recovered from Viral Fever"
      }
    });

    console.log(updatedPatient);


    console.log("\nDELETE PATIENT");
    const deletedPatient = await prisma.patient.delete({
      where: {
        id: patient.id
      }
    });

    console.log("Deleted:", deletedPatient.name);

  } catch (error) {
    console.error("Database operation failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
