import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePatients1796300961141 implements MigrationInterface {
    name = 'CreatePatients1796300961141'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "patients" ("id" SERIAL NOT NULL, "name" character varying(255) NOT NULL, "age" integer NOT NULL, "gender" character varying(20) NOT NULL, "diagnosis" character varying(255) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a7f0b9fcbb3469d5ec0b0aceaa7" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "patients"`);
    }

}
