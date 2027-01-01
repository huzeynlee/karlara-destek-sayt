/*
 * 2027-01-01: the social media plan (social_posts) and its calendar, logos and visibility switches for partners,
 * the partner group "company", and projects linked to the partners list. Generated, then two data steps added by
 * hand at the end of up(). "company" itself cannot be used in here: Postgres allows a new enum value only after commit.
 */
import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_social_posts_format" AS ENUM('post', 'carousel', 'reel', 'story');
  CREATE TYPE "public"."enum_social_posts_status" AS ENUM('idea', 'making', 'ready', 'posted');
  CREATE TYPE "public"."enum_social_posts_pillar" AS ENUM('isare-dili', 'maarif', 'insan', 'is', 'terefdas', 'ozel-gun', 'icma');
  CREATE TYPE "public"."enum_calendar_moving_day" AS ENUM('ramazan', 'qurban');
  CREATE TYPE "public"."enum__calendar_v_version_moving_day" AS ENUM('ramazan', 'qurban');
  ALTER TYPE "public"."enum_partners_group" ADD VALUE 'company' BEFORE 'education';
  ALTER TYPE "public"."enum__partners_v_version_group" ADD VALUE 'company' BEFORE 'education';
  CREATE TABLE "social_posts_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "social_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"caption" varchar,
  	"hashtags" varchar,
  	"visual" varchar,
  	"date" timestamp(3) with time zone NOT NULL,
  	"format" "enum_social_posts_format" DEFAULT 'post' NOT NULL,
  	"status" "enum_social_posts_status" DEFAULT 'idea' NOT NULL,
  	"pillar" "enum_social_posts_pillar",
  	"assignee_id" integer,
  	"link" varchar,
  	"occasion" varchar,
  	"plan_key" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "social_posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "calendar_moving" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"day" "enum_calendar_moving_day" NOT NULL,
  	"start" timestamp(3) with time zone NOT NULL,
  	"end" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "calendar_own" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"yearly" boolean DEFAULT true,
  	"note" varchar
  );
  
  CREATE TABLE "calendar" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"edited_by" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_calendar_v_version_moving" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"day" "enum__calendar_v_version_moving_day" NOT NULL,
  	"start" timestamp(3) with time zone NOT NULL,
  	"end" timestamp(3) with time zone NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_calendar_v_version_own" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"yearly" boolean DEFAULT true,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_calendar_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "projects_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "_projects_v_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "partners" ADD COLUMN "on_about" boolean DEFAULT true;
  ALTER TABLE "partners" ADD COLUMN "hidden" boolean DEFAULT false;
  ALTER TABLE "partners" ADD COLUMN "logo_id" integer;
  ALTER TABLE "_partners_v" ADD COLUMN "version_on_about" boolean DEFAULT true;
  ALTER TABLE "_partners_v" ADD COLUMN "version_hidden" boolean DEFAULT false;
  ALTER TABLE "_partners_v" ADD COLUMN "version_logo_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "social_posts_id" integer;
  ALTER TABLE "social_posts_steps" ADD CONSTRAINT "social_posts_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "social_posts" ADD CONSTRAINT "social_posts_assignee_id_users_id_fk" FOREIGN KEY ("assignee_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "social_posts_rels" ADD CONSTRAINT "social_posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "social_posts_rels" ADD CONSTRAINT "social_posts_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "calendar_moving" ADD CONSTRAINT "calendar_moving_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "calendar_own" ADD CONSTRAINT "calendar_own_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_calendar_v_version_moving" ADD CONSTRAINT "_calendar_v_version_moving_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_calendar_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_calendar_v_version_own" ADD CONSTRAINT "_calendar_v_version_own_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_calendar_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "social_posts_steps_order_idx" ON "social_posts_steps" USING btree ("_order");
  CREATE INDEX "social_posts_steps_parent_id_idx" ON "social_posts_steps" USING btree ("_parent_id");
  CREATE INDEX "social_posts_date_idx" ON "social_posts" USING btree ("date");
  CREATE INDEX "social_posts_status_idx" ON "social_posts" USING btree ("status");
  CREATE INDEX "social_posts_assignee_idx" ON "social_posts" USING btree ("assignee_id");
  CREATE INDEX "social_posts_occasion_idx" ON "social_posts" USING btree ("occasion");
  CREATE UNIQUE INDEX "social_posts_plan_key_idx" ON "social_posts" USING btree ("plan_key");
  CREATE INDEX "social_posts_updated_at_idx" ON "social_posts" USING btree ("updated_at");
  CREATE INDEX "social_posts_created_at_idx" ON "social_posts" USING btree ("created_at");
  CREATE INDEX "social_posts_rels_order_idx" ON "social_posts_rels" USING btree ("order");
  CREATE INDEX "social_posts_rels_parent_idx" ON "social_posts_rels" USING btree ("parent_id");
  CREATE INDEX "social_posts_rels_path_idx" ON "social_posts_rels" USING btree ("path");
  CREATE INDEX "social_posts_rels_media_id_idx" ON "social_posts_rels" USING btree ("media_id");
  CREATE INDEX "calendar_moving_order_idx" ON "calendar_moving" USING btree ("_order");
  CREATE INDEX "calendar_moving_parent_id_idx" ON "calendar_moving" USING btree ("_parent_id");
  CREATE INDEX "calendar_own_order_idx" ON "calendar_own" USING btree ("_order");
  CREATE INDEX "calendar_own_parent_id_idx" ON "calendar_own" USING btree ("_parent_id");
  CREATE INDEX "_calendar_v_version_moving_order_idx" ON "_calendar_v_version_moving" USING btree ("_order");
  CREATE INDEX "_calendar_v_version_moving_parent_id_idx" ON "_calendar_v_version_moving" USING btree ("_parent_id");
  CREATE INDEX "_calendar_v_version_own_order_idx" ON "_calendar_v_version_own" USING btree ("_order");
  CREATE INDEX "_calendar_v_version_own_parent_id_idx" ON "_calendar_v_version_own" USING btree ("_parent_id");
  CREATE INDEX "_calendar_v_created_at_idx" ON "_calendar_v" USING btree ("created_at");
  CREATE INDEX "_calendar_v_updated_at_idx" ON "_calendar_v" USING btree ("updated_at");
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_social_posts_fk" FOREIGN KEY ("social_posts_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_rels_partners_id_idx" ON "projects_rels" USING btree ("partners_id");
  CREATE INDEX "_projects_v_rels_partners_id_idx" ON "_projects_v_rels" USING btree ("partners_id");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "_partners_v_version_version_logo_idx" ON "_partners_v" USING btree ("version_logo_id");
  CREATE INDEX "payload_locked_documents_rels_social_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("social_posts_id");`)

  // Sponsors always showed on the home page; now the "Ana səhifədə göstər" switch decides, so turn it on for them
  await db.execute(sql`
  UPDATE "partners" SET "on_home" = true WHERE "group" = 'sponsor';
  UPDATE "_partners_v" SET "version_on_home" = true WHERE "version_group" = 'sponsor';`)

  // The search description of /terefdaslar named partners, which may since be renamed or hidden. Where it is still the
  // original wording it becomes the new built-in one; the page then adds the names from the list itself.
  await db.execute(sql`
  UPDATE "texts_locales" l SET "text" = v.new
  FROM "texts" x, (VALUES
    ('Karlara Dəstək İctimai Birliyinin sponsorları və tərəfdaşları: “Nar”, bp, Regional İnkişaf İB, ADA Universiteti, dövlət qurumları və ictimai birliklər.', 'Karlara Dəstək İctimai Birliyinin sponsorları və tərəfdaşları: şirkətlər, təhsil ocaqları, dövlət qurumları və ictimai birliklər.'),
    ('Sponsors and partners of the Karlara Dəstək Public Union: Nar, bp, the Regional Development Public Union, ADA University, state bodies and NGOs.', 'Sponsors and partners of the Karlara Dəstək Public Union: companies, educational institutions, state bodies and NGOs.'),
    ('Спонсоры и партнёры Общественного объединения Karlara Dəstək: «Nar», bp, ОО «Региональное развитие», Университет ADA, госорганы и НКО.', 'Спонсоры и партнёры Общественного объединения Karlara Dəstək: компании, учебные заведения, госорганы и НКО.')
  ) AS v(old, new)
  WHERE x."id" = l."_parent_id" AND x."key" = 'partners.metaDescription' AND l."text" = v.old;`)

  // Project pages: partner names typed as plain text also become links to the partners list, in the same order
  // (one old short name is matched by hand). The typed lines stay, with the partner's current name: the version
  // of the site that is live while this runs still reads them. A later migration takes them out.
  await db.execute(sql`
  WITH matched AS (
    SELECT DISTINCT ON (l."_parent_id", l."_order") l."_parent_id" AS project, l."_order" AS pos, p."id" AS partner
    FROM "projects_partners" l
    JOIN "partners_locales" n ON n."_locale" = 'az'
    JOIN "partners" p ON p."id" = n."_parent_id"
    WHERE l."_locale" = 'az'
      AND (btrim(l."text") = btrim(n."name") OR (btrim(l."text") = 'Regional İnkişaf İB' AND p."slug" = 'riib'))
    ORDER BY l."_parent_id", l."_order", p."id"
  ), linked AS (
    INSERT INTO "projects_rels" ("order", "parent_id", "path", "partners_id")
    SELECT pos, project, 'partnerOrgs', partner FROM matched
    RETURNING "parent_id"
  )
  UPDATE "projects_partners" l SET "text" = n."name"
  FROM matched m JOIN "partners_locales" n ON n."_parent_id" = m.partner
  WHERE l."_parent_id" = m.project AND l."_order" = m.pos AND n."_locale" = l."_locale";

  UPDATE "_projects_v_version_partners" l SET "text" = n."name"
  FROM "_projects_v_version_partners" s
  JOIN "partners" p ON p."slug" = 'riib'
  JOIN "partners_locales" n ON n."_parent_id" = p."id"
  WHERE s."_locale" = 'az' AND btrim(s."text") = 'Regional İnkişaf İB'
    AND l."_parent_id" = s."_parent_id" AND l."_order" = s."_order" AND n."_locale" = l."_locale";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // What the old schema cannot hold: links to partners, and the group "Şirkətlər"
  await db.execute(sql`
  DELETE FROM "projects_rels" WHERE "path" = 'partnerOrgs';
  DELETE FROM "_projects_v_rels" WHERE "path" = 'version.partnerOrgs';
  UPDATE "partners" SET "group" = 'ngo' WHERE "group" = 'company';
  UPDATE "_partners_v" SET "version_group" = 'ngo' WHERE "version_group" = 'company';`)
  await db.execute(sql`
   ALTER TABLE "social_posts_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "social_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "social_posts_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "calendar_moving" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "calendar_own" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_calendar_v_version_moving" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_calendar_v_version_own" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_calendar_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "social_posts_steps" CASCADE;
  DROP TABLE "social_posts" CASCADE;
  DROP TABLE "social_posts_rels" CASCADE;
  DROP TABLE "calendar_moving" CASCADE;
  DROP TABLE "calendar_own" CASCADE;
  DROP TABLE "calendar" CASCADE;
  DROP TABLE "_calendar_v_version_moving" CASCADE;
  DROP TABLE "_calendar_v_version_own" CASCADE;
  DROP TABLE "_calendar_v" CASCADE;
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_partners_fk";
  
  ALTER TABLE "_projects_v_rels" DROP CONSTRAINT "_projects_v_rels_partners_fk";
  
  ALTER TABLE "partners" DROP CONSTRAINT "partners_logo_id_media_id_fk";
  
  ALTER TABLE "_partners_v" DROP CONSTRAINT "_partners_v_version_logo_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_social_posts_fk";
  
  ALTER TABLE "partners" ALTER COLUMN "group" SET DATA TYPE text;
  DROP TYPE "public"."enum_partners_group";
  CREATE TYPE "public"."enum_partners_group" AS ENUM('sponsor', 'education', 'state', 'sport', 'ngo');
  ALTER TABLE "partners" ALTER COLUMN "group" SET DATA TYPE "public"."enum_partners_group" USING "group"::"public"."enum_partners_group";
  ALTER TABLE "_partners_v" ALTER COLUMN "version_group" SET DATA TYPE text;
  DROP TYPE "public"."enum__partners_v_version_group";
  CREATE TYPE "public"."enum__partners_v_version_group" AS ENUM('sponsor', 'education', 'state', 'sport', 'ngo');
  ALTER TABLE "_partners_v" ALTER COLUMN "version_group" SET DATA TYPE "public"."enum__partners_v_version_group" USING "version_group"::"public"."enum__partners_v_version_group";
  DROP INDEX "projects_rels_partners_id_idx";
  DROP INDEX "_projects_v_rels_partners_id_idx";
  DROP INDEX "partners_logo_idx";
  DROP INDEX "_partners_v_version_version_logo_idx";
  DROP INDEX "payload_locked_documents_rels_social_posts_id_idx";
  ALTER TABLE "projects_rels" DROP COLUMN "partners_id";
  ALTER TABLE "_projects_v_rels" DROP COLUMN "partners_id";
  ALTER TABLE "partners" DROP COLUMN "on_about";
  ALTER TABLE "partners" DROP COLUMN "hidden";
  ALTER TABLE "partners" DROP COLUMN "logo_id";
  ALTER TABLE "_partners_v" DROP COLUMN "version_on_about";
  ALTER TABLE "_partners_v" DROP COLUMN "version_hidden";
  ALTER TABLE "_partners_v" DROP COLUMN "version_logo_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "social_posts_id";
  DROP TYPE "public"."enum_social_posts_format";
  DROP TYPE "public"."enum_social_posts_status";
  DROP TYPE "public"."enum_social_posts_pillar";
  DROP TYPE "public"."enum_calendar_moving_day";
  DROP TYPE "public"."enum__calendar_v_version_moving_day";`)
}
