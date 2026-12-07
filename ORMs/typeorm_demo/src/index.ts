import "reflect-metadata";
import { AppDataSource } from "./data-source.js";
import { Patient } from "./entities/Patient.js";

async function main() {
  try {
    // 1. Initialize database connection
    await AppDataSource.initialize();

    console.log("Database connected successfully!");

    // Get Patient repository
    const patientRepository = AppDataSource.getRepository(Patient);


    // 2. CREATE: Insert one patient
    console.log("\n--- CREATE ONE PATIENT ---");

    const patient = patientRepository.create({
      name: "Rahul Sharma",
      age: 25,
      gender: "Male",
      diagnosis: "Viral Fever"
    });

    await patientRepository.save(patient);

    console.log(patient);


    // 3. CREATE MANY: Insert multiple patients
    console.log("\n--- CREATE MULTIPLE PATIENTS ---");

    const newPatients = patientRepository.create([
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
    ]);

    await patientRepository.save(newPatients);

    console.log("Patients inserted:", newPatients.length);


    // 4. READ: Fetch all patients
    console.log("\n--- FETCH ALL PATIENTS ---");

    const allPatients = await patientRepository.find();

    console.log(allPatients);


    // 5. READ: Fetch patient by ID
    console.log("\n--- FETCH PATIENT BY ID ---");

    const foundPatient = await patientRepository.findOneBy({
      id: patient.id
    });

    console.log(foundPatient);


    // 6. UPDATE: Update patient details
    console.log("\n--- UPDATE PATIENT ---");

    await patientRepository.update(patient.id, {
      age: 26,
      diagnosis: "Recovered from Viral Fever"
    });

    const updatedPatient = await patientRepository.findOneBy({
      id: patient.id
    });

    console.log(updatedPatient);


    // 7. DELETE: Delete patient
    console.log("\n--- DELETE PATIENT ---");

    await patientRepository.delete(patient.id);

    console.log("Patient deleted successfully!");

  } catch (error) {
    console.error("Database operation failed:", error);
  } finally {
    // 8. Close database connection
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

main();
