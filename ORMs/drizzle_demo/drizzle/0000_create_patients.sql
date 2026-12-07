CREATE TABLE "patients" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"age" integer NOT NULL,
	"gender" varchar(20) NOT NULL,
	"diagnosis" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
