import "reflect-metadata";
import "dotenv/config";

import { DataSource } from "typeorm";
import { Patient } from "./entities/Patient.js";

export const AppDataSource = new DataSource({
  type: "postgres",

  url: process.env.DATABASE_URL,

  entities: [Patient],

  migrations: ["src/migrations/*.ts"],

  synchronize: false,

  logging: true
});
