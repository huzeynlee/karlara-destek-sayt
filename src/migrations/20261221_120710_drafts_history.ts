/*
 * Hand-corrected (2026-12-21): News keeps its own review status ("status", now type enum_news_review) and
 * gets Payload's draft status ("_status"). Both used to map to the type name enum_news_status, and the
 * generated SQL changed "_status" before the column existed. Order here: move "status" to its new type,
 * reuse the old type name for draft/published, add "_status" and mark every existing news item published.
 */
import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_news_review" AS ENUM('verified', 'needs-approval');
  CREATE TYPE "public"."enum__news_v_version_category" AS ENUM('layihe', 'tedbir', 'media', 'emekdasliq', 'taninma');
  CREATE TYPE "public"."enum__news_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_published_locale" AS ENUM('az', 'en', 'ru');
  CREATE TYPE "public"."enum__projects_v_version_project_status" AS ENUM('davam edir', 'başa çatıb', 'iştirak');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('verified', 'needs-approval');
  CREATE TYPE "public"."enum__activities_v_version_status" AS ENUM('verified', 'needs-approval');
  CREATE TYPE "public"."enum__courses_v_version_level" AS ENUM('beginner', 'intermediate', 'advanced');
  CREATE TYPE "public"."enum__courses_v_version_format" AS ENUM('in-person', 'online');
  CREATE TYPE "public"."enum__partners_v_version_group" AS ENUM('sponsor', 'education', 'state', 'sport', 'ngo');
  CREATE TYPE "public"."enum__partners_v_version_status" AS ENUM('verified', 'needs-approval');
  CREATE TYPE "public"."enum__platforms_v_version_theme" AS ENUM('jestdili', 'chevir', 'jestplus');
  CREATE TYPE "public"."enum__platforms_v_version_status" AS ENUM('verified', 'needs-approval');
  CREATE TYPE "public"."enum__team_v_version_status" AS ENUM('verified', 'needs-approval');
  CREATE TYPE "public"."enum__texts_v_version_group" AS ENUM('nav', 'home', 'about', 'activities', 'projects', 'partners', 'news', 'events', 'courses', 'contact', 'joinPage', 'join', 'forms', 'cta', 'footer', 'common', 'brand', 'language', 'breadcrumbs', 'a11y', 'notFound', 'error', 'siteDescription', 'skipToContent');
  CREATE TYPE "public"."enum__site_v_version_contact_channels_kind" AS ENUM('instagram', 'web', 'phone', 'whatsapp', 'email');
  CREATE TYPE "public"."enum__site_v_version_contact_channels_owner" AS ENUM('birlik', 'jestdili');
  CREATE TYPE "public"."enum__site_v_version_contact_channels_status" AS ENUM('verified', 'needs-approval');
  CREATE TABLE "_news_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_news_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_date" timestamp(3) with time zone,
  	"version_category" "enum__news_v_version_category",
  	"version_sort_date" timestamp(3) with time zone,
  	"version_featured" boolean,
  	"version_publish_at" timestamp(3) with time zone,
  	"version_edited_by" varchar,
  	"version_cover_id" integer,
  	"version_slug" varchar,
  	"version_status" "enum_news_review" DEFAULT 'verified',
  	"version_related_project" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__news_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__news_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_news_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_body" varchar,
  	"version_origin" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_projects_v_version_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_milestones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"date_label" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"source_label" varchar NOT NULL,
  	"source_url" varchar NOT NULL,
  	"source_accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"source_label" varchar NOT NULL,
  	"source_url" varchar NOT NULL,
  	"source_accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_project_status" "enum__projects_v_version_project_status" NOT NULL,
  	"version_flagship" boolean,
  	"version_external_url" varchar,
  	"version_cover_id" integer NOT NULL,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_status" "enum__projects_v_version_status" DEFAULT 'verified' NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_projects_v_locales" (
  	"version_title" varchar NOT NULL,
  	"version_subtitle" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_period" varchar NOT NULL,
  	"version_role" varchar NOT NULL,
  	"version_body" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_activities_v_version_related_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_related_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_offers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_audience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_cta_href" varchar NOT NULL,
  	"version_cover_id" integer NOT NULL,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_status" "enum__activities_v_version_status" DEFAULT 'verified' NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_activities_v_locales" (
  	"version_title" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_cta_label" varchar NOT NULL,
  	"version_body" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_activities_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_courses_v_version_learn" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_courses_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_start" timestamp(3) with time zone NOT NULL,
  	"version_deadline" timestamp(3) with time zone NOT NULL,
  	"version_seats_total" numeric NOT NULL,
  	"version_seats_left" numeric NOT NULL,
  	"version_level" "enum__courses_v_version_level" DEFAULT 'beginner' NOT NULL,
  	"version_format" "enum__courses_v_version_format" DEFAULT 'in-person' NOT NULL,
  	"version_whatsapp" varchar,
  	"version_slug" varchar,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_courses_v_locales" (
  	"version_title" varchar NOT NULL,
  	"version_price" varchar NOT NULL,
  	"version_place" varchar NOT NULL,
  	"version_schedule" varchar NOT NULL,
  	"version_duration" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_date" timestamp(3) with time zone NOT NULL,
  	"version_news_slug" varchar,
  	"version_slug" varchar,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_events_v_locales" (
  	"version_title" varchar NOT NULL,
  	"version_place" varchar NOT NULL,
  	"version_organizer" varchar NOT NULL,
  	"version_text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_partners_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date_label" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_partners_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_partners_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_group" "enum__partners_v_version_group" NOT NULL,
  	"version_on_home" boolean,
  	"version_url" varchar,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_status" "enum__partners_v_version_status" DEFAULT 'verified' NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_partners_v_locales" (
  	"version_name" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_short" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_platforms_v_version_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v_version_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_platforms_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_theme" "enum__platforms_v_version_theme" NOT NULL,
  	"version_url" varchar NOT NULL,
  	"version_secondary_link_url" varchar,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 100,
  	"version_status" "enum__platforms_v_version_status" DEFAULT 'verified' NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_platforms_v_locales" (
  	"version_tagline" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_relation" varchar NOT NULL,
  	"version_link_label" varchar NOT NULL,
  	"version_secondary_link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_faq_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_faq_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_order" numeric DEFAULT 100,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_faq_v_locales" (
  	"version_q" varchar NOT NULL,
  	"version_a" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_team_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_team_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_start_here" boolean DEFAULT false,
  	"version_photo_id" integer,
  	"version_order" numeric DEFAULT 100,
  	"version_status" "enum__team_v_version_status" DEFAULT 'verified' NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_team_v_locales" (
  	"version_name" varchar NOT NULL,
  	"version_role" varchar NOT NULL,
  	"version_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_history_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_date" timestamp(3) with time zone NOT NULL,
  	"version_source_label" varchar NOT NULL,
  	"version_source_url" varchar NOT NULL,
  	"version_source_accessed" varchar,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_history_v_locales" (
  	"version_title" varchar NOT NULL,
  	"version_text" varchar NOT NULL,
  	"version_date_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_texts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_group" "enum__texts_v_version_group",
  	"version_key" varchar NOT NULL,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_texts_v_locales" (
  	"version_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_v_version_focus_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_contact_channels_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"accessed" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_contact_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__site_v_version_contact_channels_kind" NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"owner" "enum__site_v_version_contact_channels_owner" NOT NULL,
  	"status" "enum__site_v_version_contact_channels_status" DEFAULT 'verified' NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"handle" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_english_name" varchar,
  	"version_address_street" varchar,
  	"version_address_district" varchar,
  	"version_address_city" varchar,
  	"version_address_lat" numeric,
  	"version_address_lng" numeric,
  	"version_hero_large_id" integer,
  	"version_hero_small_id" integer,
  	"version_about_photo_id" integer,
  	"version_projects_flagship_id" integer,
  	"version_flagship_hero_id" integer,
  	"version_join_photo_id" integer,
  	"version_edited_by" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_site_v_locales" (
  	"version_legal_name" varchar NOT NULL,
  	"version_name" varchar NOT NULL,
  	"version_short_name" varchar NOT NULL,
  	"version_message" varchar NOT NULL,
  	"version_mission" varchar NOT NULL,
  	"version_narrative" varchar NOT NULL,
  	"version_vision" varchar NOT NULL,
  	"version_social_line" varchar NOT NULL,
  	"version_history_intro_title" varchar NOT NULL,
  	"version_history_intro_lead" varchar NOT NULL,
  	"version_history_intro_note" varchar NOT NULL,
  	"version_history_intro_all_news" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "news_sources" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "news_sources" ALTER COLUMN "url" DROP NOT NULL;
  ALTER TABLE "news" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "news" ALTER COLUMN "status" DROP DEFAULT;
  ALTER TABLE "news" ALTER COLUMN "status" SET DATA TYPE "public"."enum_news_review" USING "status"::text::"public"."enum_news_review";
  ALTER TABLE "news" ALTER COLUMN "status" SET DEFAULT 'verified';
  ALTER TABLE "news" ALTER COLUMN "status" DROP NOT NULL;
  -- the old type is no longer used by "status": it becomes the draft/published type
  DROP TYPE "public"."enum_news_status";
  CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
  ALTER TABLE "news_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "news_locales" ALTER COLUMN "excerpt" DROP NOT NULL;
  ALTER TABLE "news_locales" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "news" ADD COLUMN "publish_at" timestamp(3) with time zone;
  ALTER TABLE "news" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "news" ADD COLUMN "_status" "enum_news_status" DEFAULT 'draft';
  -- every news item that exists today is on the site: it stays published
  UPDATE "news" SET "_status" = 'published';
  ALTER TABLE "projects" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "activities" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "courses" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "events" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "partners" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "platforms" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "faq" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "team" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "history" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "texts" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "site" ADD COLUMN "edited_by" varchar;
  ALTER TABLE "_news_v_version_sources" ADD CONSTRAINT "_news_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_parent_id_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_locales" ADD CONSTRAINT "_news_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_rels" ADD CONSTRAINT "_news_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_rels" ADD CONSTRAINT "_news_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_partners" ADD CONSTRAINT "_projects_v_version_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_milestones" ADD CONSTRAINT "_projects_v_version_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_facts" ADD CONSTRAINT "_projects_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_sources" ADD CONSTRAINT "_projects_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_related_projects" ADD CONSTRAINT "_activities_v_version_related_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_related_news" ADD CONSTRAINT "_activities_v_version_related_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_offers" ADD CONSTRAINT "_activities_v_version_offers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_audience" ADD CONSTRAINT "_activities_v_version_audience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_sources" ADD CONSTRAINT "_activities_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v" ADD CONSTRAINT "_activities_v_parent_id_activities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."activities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v" ADD CONSTRAINT "_activities_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_locales" ADD CONSTRAINT "_activities_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v_version_learn" ADD CONSTRAINT "_courses_v_version_learn_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v" ADD CONSTRAINT "_courses_v_parent_id_courses_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_courses_v_locales" ADD CONSTRAINT "_courses_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_courses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_sources" ADD CONSTRAINT "_events_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_partners_v_version_highlights" ADD CONSTRAINT "_partners_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_partners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_partners_v_version_sources" ADD CONSTRAINT "_partners_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_partners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_parent_id_partners_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."partners"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v_locales" ADD CONSTRAINT "_partners_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_partners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_features" ADD CONSTRAINT "_platforms_v_version_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_people" ADD CONSTRAINT "_platforms_v_version_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v_version_sources" ADD CONSTRAINT "_platforms_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_platforms_v" ADD CONSTRAINT "_platforms_v_parent_id_platforms_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."platforms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_platforms_v_locales" ADD CONSTRAINT "_platforms_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_platforms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faq_v_version_sources" ADD CONSTRAINT "_faq_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faq_v" ADD CONSTRAINT "_faq_v_parent_id_faq_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faq"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faq_v_locales" ADD CONSTRAINT "_faq_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faq_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_v_version_sources" ADD CONSTRAINT "_team_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_v" ADD CONSTRAINT "_team_v_parent_id_team_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_v" ADD CONSTRAINT "_team_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_v_locales" ADD CONSTRAINT "_team_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_history_v" ADD CONSTRAINT "_history_v_parent_id_history_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."history"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_history_v_locales" ADD CONSTRAINT "_history_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_history_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_texts_v" ADD CONSTRAINT "_texts_v_parent_id_texts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."texts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_texts_v_locales" ADD CONSTRAINT "_texts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_texts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_focus_areas" ADD CONSTRAINT "_site_v_version_focus_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_values" ADD CONSTRAINT "_site_v_version_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_contact_channels_sources" ADD CONSTRAINT "_site_v_version_contact_channels_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v_version_contact_channels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_contact_channels" ADD CONSTRAINT "_site_v_version_contact_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_socials" ADD CONSTRAINT "_site_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_hero_large_id_media_id_fk" FOREIGN KEY ("version_hero_large_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_hero_small_id_media_id_fk" FOREIGN KEY ("version_hero_small_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_about_photo_id_media_id_fk" FOREIGN KEY ("version_about_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_projects_flagship_id_media_id_fk" FOREIGN KEY ("version_projects_flagship_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_flagship_hero_id_media_id_fk" FOREIGN KEY ("version_flagship_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_join_photo_id_media_id_fk" FOREIGN KEY ("version_join_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_locales" ADD CONSTRAINT "_site_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_news_v_version_sources_order_idx" ON "_news_v_version_sources" USING btree ("_order");
  CREATE INDEX "_news_v_version_sources_parent_id_idx" ON "_news_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_news_v_parent_idx" ON "_news_v" USING btree ("parent_id");
  CREATE INDEX "_news_v_version_version_sort_date_idx" ON "_news_v" USING btree ("version_sort_date");
  CREATE INDEX "_news_v_version_version_cover_idx" ON "_news_v" USING btree ("version_cover_id");
  CREATE INDEX "_news_v_version_version_slug_idx" ON "_news_v" USING btree ("version_slug");
  CREATE INDEX "_news_v_version_version_updated_at_idx" ON "_news_v" USING btree ("version_updated_at");
  CREATE INDEX "_news_v_version_version_created_at_idx" ON "_news_v" USING btree ("version_created_at");
  CREATE INDEX "_news_v_version_version__status_idx" ON "_news_v" USING btree ("version__status");
  CREATE INDEX "_news_v_created_at_idx" ON "_news_v" USING btree ("created_at");
  CREATE INDEX "_news_v_updated_at_idx" ON "_news_v" USING btree ("updated_at");
  CREATE INDEX "_news_v_snapshot_idx" ON "_news_v" USING btree ("snapshot");
  CREATE INDEX "_news_v_published_locale_idx" ON "_news_v" USING btree ("published_locale");
  CREATE INDEX "_news_v_latest_idx" ON "_news_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_news_v_locales_locale_parent_id_unique" ON "_news_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_news_v_locales_parent_id_idx" ON "_news_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_news_v_rels_order_idx" ON "_news_v_rels" USING btree ("order");
  CREATE INDEX "_news_v_rels_parent_idx" ON "_news_v_rels" USING btree ("parent_id");
  CREATE INDEX "_news_v_rels_path_idx" ON "_news_v_rels" USING btree ("path");
  CREATE INDEX "_news_v_rels_media_id_idx" ON "_news_v_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_partners_order_idx" ON "_projects_v_version_partners" USING btree ("_order");
  CREATE INDEX "_projects_v_version_partners_parent_id_idx" ON "_projects_v_version_partners" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_partners_locale_idx" ON "_projects_v_version_partners" USING btree ("_locale");
  CREATE INDEX "_projects_v_version_milestones_order_idx" ON "_projects_v_version_milestones" USING btree ("_order");
  CREATE INDEX "_projects_v_version_milestones_parent_id_idx" ON "_projects_v_version_milestones" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_milestones_locale_idx" ON "_projects_v_version_milestones" USING btree ("_locale");
  CREATE INDEX "_projects_v_version_facts_order_idx" ON "_projects_v_version_facts" USING btree ("_order");
  CREATE INDEX "_projects_v_version_facts_parent_id_idx" ON "_projects_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_facts_locale_idx" ON "_projects_v_version_facts" USING btree ("_locale");
  CREATE INDEX "_projects_v_version_sources_order_idx" ON "_projects_v_version_sources" USING btree ("_order");
  CREATE INDEX "_projects_v_version_sources_parent_id_idx" ON "_projects_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_cover_idx" ON "_projects_v" USING btree ("version_cover_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_locales_parent_id_idx" ON "_projects_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "_activities_v_version_related_projects_order_idx" ON "_activities_v_version_related_projects" USING btree ("_order");
  CREATE INDEX "_activities_v_version_related_projects_parent_id_idx" ON "_activities_v_version_related_projects" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_related_news_order_idx" ON "_activities_v_version_related_news" USING btree ("_order");
  CREATE INDEX "_activities_v_version_related_news_parent_id_idx" ON "_activities_v_version_related_news" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_offers_order_idx" ON "_activities_v_version_offers" USING btree ("_order");
  CREATE INDEX "_activities_v_version_offers_parent_id_idx" ON "_activities_v_version_offers" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_offers_locale_idx" ON "_activities_v_version_offers" USING btree ("_locale");
  CREATE INDEX "_activities_v_version_audience_order_idx" ON "_activities_v_version_audience" USING btree ("_order");
  CREATE INDEX "_activities_v_version_audience_parent_id_idx" ON "_activities_v_version_audience" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_audience_locale_idx" ON "_activities_v_version_audience" USING btree ("_locale");
  CREATE INDEX "_activities_v_version_sources_order_idx" ON "_activities_v_version_sources" USING btree ("_order");
  CREATE INDEX "_activities_v_version_sources_parent_id_idx" ON "_activities_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_parent_idx" ON "_activities_v" USING btree ("parent_id");
  CREATE INDEX "_activities_v_version_version_cover_idx" ON "_activities_v" USING btree ("version_cover_id");
  CREATE INDEX "_activities_v_version_version_slug_idx" ON "_activities_v" USING btree ("version_slug");
  CREATE INDEX "_activities_v_version_version_updated_at_idx" ON "_activities_v" USING btree ("version_updated_at");
  CREATE INDEX "_activities_v_version_version_created_at_idx" ON "_activities_v" USING btree ("version_created_at");
  CREATE INDEX "_activities_v_created_at_idx" ON "_activities_v" USING btree ("created_at");
  CREATE INDEX "_activities_v_updated_at_idx" ON "_activities_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_activities_v_locales_locale_parent_id_unique" ON "_activities_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_activities_v_locales_parent_id_idx" ON "_activities_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_rels_order_idx" ON "_activities_v_rels" USING btree ("order");
  CREATE INDEX "_activities_v_rels_parent_idx" ON "_activities_v_rels" USING btree ("parent_id");
  CREATE INDEX "_activities_v_rels_path_idx" ON "_activities_v_rels" USING btree ("path");
  CREATE INDEX "_activities_v_rels_media_id_idx" ON "_activities_v_rels" USING btree ("media_id");
  CREATE INDEX "_courses_v_version_learn_order_idx" ON "_courses_v_version_learn" USING btree ("_order");
  CREATE INDEX "_courses_v_version_learn_parent_id_idx" ON "_courses_v_version_learn" USING btree ("_parent_id");
  CREATE INDEX "_courses_v_version_learn_locale_idx" ON "_courses_v_version_learn" USING btree ("_locale");
  CREATE INDEX "_courses_v_parent_idx" ON "_courses_v" USING btree ("parent_id");
  CREATE INDEX "_courses_v_version_version_slug_idx" ON "_courses_v" USING btree ("version_slug");
  CREATE INDEX "_courses_v_version_version_updated_at_idx" ON "_courses_v" USING btree ("version_updated_at");
  CREATE INDEX "_courses_v_version_version_created_at_idx" ON "_courses_v" USING btree ("version_created_at");
  CREATE INDEX "_courses_v_created_at_idx" ON "_courses_v" USING btree ("created_at");
  CREATE INDEX "_courses_v_updated_at_idx" ON "_courses_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_courses_v_locales_locale_parent_id_unique" ON "_courses_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_courses_v_locales_parent_id_idx" ON "_courses_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_sources_order_idx" ON "_events_v_version_sources" USING btree ("_order");
  CREATE INDEX "_events_v_version_sources_parent_id_idx" ON "_events_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_events_v_locales_locale_parent_id_unique" ON "_events_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_locales_parent_id_idx" ON "_events_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_partners_v_version_highlights_order_idx" ON "_partners_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_partners_v_version_highlights_parent_id_idx" ON "_partners_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_partners_v_version_highlights_locale_idx" ON "_partners_v_version_highlights" USING btree ("_locale");
  CREATE INDEX "_partners_v_version_sources_order_idx" ON "_partners_v_version_sources" USING btree ("_order");
  CREATE INDEX "_partners_v_version_sources_parent_id_idx" ON "_partners_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_partners_v_parent_idx" ON "_partners_v" USING btree ("parent_id");
  CREATE INDEX "_partners_v_version_version_slug_idx" ON "_partners_v" USING btree ("version_slug");
  CREATE INDEX "_partners_v_version_version_updated_at_idx" ON "_partners_v" USING btree ("version_updated_at");
  CREATE INDEX "_partners_v_version_version_created_at_idx" ON "_partners_v" USING btree ("version_created_at");
  CREATE INDEX "_partners_v_created_at_idx" ON "_partners_v" USING btree ("created_at");
  CREATE INDEX "_partners_v_updated_at_idx" ON "_partners_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_partners_v_locales_locale_parent_id_unique" ON "_partners_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_partners_v_locales_parent_id_idx" ON "_partners_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_features_order_idx" ON "_platforms_v_version_features" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_features_parent_id_idx" ON "_platforms_v_version_features" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_features_locale_idx" ON "_platforms_v_version_features" USING btree ("_locale");
  CREATE INDEX "_platforms_v_version_people_order_idx" ON "_platforms_v_version_people" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_people_parent_id_idx" ON "_platforms_v_version_people" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_version_people_locale_idx" ON "_platforms_v_version_people" USING btree ("_locale");
  CREATE INDEX "_platforms_v_version_sources_order_idx" ON "_platforms_v_version_sources" USING btree ("_order");
  CREATE INDEX "_platforms_v_version_sources_parent_id_idx" ON "_platforms_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_platforms_v_parent_idx" ON "_platforms_v" USING btree ("parent_id");
  CREATE INDEX "_platforms_v_version_version_slug_idx" ON "_platforms_v" USING btree ("version_slug");
  CREATE INDEX "_platforms_v_version_version_updated_at_idx" ON "_platforms_v" USING btree ("version_updated_at");
  CREATE INDEX "_platforms_v_version_version_created_at_idx" ON "_platforms_v" USING btree ("version_created_at");
  CREATE INDEX "_platforms_v_created_at_idx" ON "_platforms_v" USING btree ("created_at");
  CREATE INDEX "_platforms_v_updated_at_idx" ON "_platforms_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_platforms_v_locales_locale_parent_id_unique" ON "_platforms_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_platforms_v_locales_parent_id_idx" ON "_platforms_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_faq_v_version_sources_order_idx" ON "_faq_v_version_sources" USING btree ("_order");
  CREATE INDEX "_faq_v_version_sources_parent_id_idx" ON "_faq_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_faq_v_parent_idx" ON "_faq_v" USING btree ("parent_id");
  CREATE INDEX "_faq_v_version_version_updated_at_idx" ON "_faq_v" USING btree ("version_updated_at");
  CREATE INDEX "_faq_v_version_version_created_at_idx" ON "_faq_v" USING btree ("version_created_at");
  CREATE INDEX "_faq_v_created_at_idx" ON "_faq_v" USING btree ("created_at");
  CREATE INDEX "_faq_v_updated_at_idx" ON "_faq_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_faq_v_locales_locale_parent_id_unique" ON "_faq_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_faq_v_locales_parent_id_idx" ON "_faq_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_team_v_version_sources_order_idx" ON "_team_v_version_sources" USING btree ("_order");
  CREATE INDEX "_team_v_version_sources_parent_id_idx" ON "_team_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_team_v_parent_idx" ON "_team_v" USING btree ("parent_id");
  CREATE INDEX "_team_v_version_version_photo_idx" ON "_team_v" USING btree ("version_photo_id");
  CREATE INDEX "_team_v_version_version_updated_at_idx" ON "_team_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_v_version_version_created_at_idx" ON "_team_v" USING btree ("version_created_at");
  CREATE INDEX "_team_v_created_at_idx" ON "_team_v" USING btree ("created_at");
  CREATE INDEX "_team_v_updated_at_idx" ON "_team_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_team_v_locales_locale_parent_id_unique" ON "_team_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_team_v_locales_parent_id_idx" ON "_team_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_history_v_parent_idx" ON "_history_v" USING btree ("parent_id");
  CREATE INDEX "_history_v_version_version_updated_at_idx" ON "_history_v" USING btree ("version_updated_at");
  CREATE INDEX "_history_v_version_version_created_at_idx" ON "_history_v" USING btree ("version_created_at");
  CREATE INDEX "_history_v_created_at_idx" ON "_history_v" USING btree ("created_at");
  CREATE INDEX "_history_v_updated_at_idx" ON "_history_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_history_v_locales_locale_parent_id_unique" ON "_history_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_history_v_locales_parent_id_idx" ON "_history_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_texts_v_parent_idx" ON "_texts_v" USING btree ("parent_id");
  CREATE INDEX "_texts_v_version_version_key_idx" ON "_texts_v" USING btree ("version_key");
  CREATE INDEX "_texts_v_version_version_updated_at_idx" ON "_texts_v" USING btree ("version_updated_at");
  CREATE INDEX "_texts_v_version_version_created_at_idx" ON "_texts_v" USING btree ("version_created_at");
  CREATE INDEX "_texts_v_created_at_idx" ON "_texts_v" USING btree ("created_at");
  CREATE INDEX "_texts_v_updated_at_idx" ON "_texts_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_texts_v_locales_locale_parent_id_unique" ON "_texts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_texts_v_locales_parent_id_idx" ON "_texts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_focus_areas_order_idx" ON "_site_v_version_focus_areas" USING btree ("_order");
  CREATE INDEX "_site_v_version_focus_areas_parent_id_idx" ON "_site_v_version_focus_areas" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_focus_areas_locale_idx" ON "_site_v_version_focus_areas" USING btree ("_locale");
  CREATE INDEX "_site_v_version_values_order_idx" ON "_site_v_version_values" USING btree ("_order");
  CREATE INDEX "_site_v_version_values_parent_id_idx" ON "_site_v_version_values" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_values_locale_idx" ON "_site_v_version_values" USING btree ("_locale");
  CREATE INDEX "_site_v_version_contact_channels_sources_order_idx" ON "_site_v_version_contact_channels_sources" USING btree ("_order");
  CREATE INDEX "_site_v_version_contact_channels_sources_parent_id_idx" ON "_site_v_version_contact_channels_sources" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_contact_channels_sources_locale_idx" ON "_site_v_version_contact_channels_sources" USING btree ("_locale");
  CREATE INDEX "_site_v_version_contact_channels_order_idx" ON "_site_v_version_contact_channels" USING btree ("_order");
  CREATE INDEX "_site_v_version_contact_channels_parent_id_idx" ON "_site_v_version_contact_channels" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_contact_channels_locale_idx" ON "_site_v_version_contact_channels" USING btree ("_locale");
  CREATE INDEX "_site_v_version_socials_order_idx" ON "_site_v_version_socials" USING btree ("_order");
  CREATE INDEX "_site_v_version_socials_parent_id_idx" ON "_site_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_version_hero_large_idx" ON "_site_v" USING btree ("version_hero_large_id");
  CREATE INDEX "_site_v_version_version_hero_small_idx" ON "_site_v" USING btree ("version_hero_small_id");
  CREATE INDEX "_site_v_version_version_about_photo_idx" ON "_site_v" USING btree ("version_about_photo_id");
  CREATE INDEX "_site_v_version_version_projects_flagship_idx" ON "_site_v" USING btree ("version_projects_flagship_id");
  CREATE INDEX "_site_v_version_version_flagship_hero_idx" ON "_site_v" USING btree ("version_flagship_hero_id");
  CREATE INDEX "_site_v_version_version_join_photo_idx" ON "_site_v" USING btree ("version_join_photo_id");
  CREATE INDEX "_site_v_created_at_idx" ON "_site_v" USING btree ("created_at");
  CREATE INDEX "_site_v_updated_at_idx" ON "_site_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_site_v_locales_locale_parent_id_unique" ON "_site_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_v_locales_parent_id_idx" ON "_site_v_locales" USING btree ("_parent_id");
  CREATE INDEX "news__status_idx" ON "news" USING btree ("_status");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_news_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_partners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_milestones" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_related_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_related_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_offers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_audience" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_version_learn" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_courses_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v_version_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_version_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_version_people" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_platforms_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faq_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faq_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faq_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_team_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_history_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_history_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_texts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_texts_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_focus_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_contact_channels_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_contact_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_socials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_news_v_version_sources" CASCADE;
  DROP TABLE "_news_v" CASCADE;
  DROP TABLE "_news_v_locales" CASCADE;
  DROP TABLE "_news_v_rels" CASCADE;
  DROP TABLE "_projects_v_version_partners" CASCADE;
  DROP TABLE "_projects_v_version_milestones" CASCADE;
  DROP TABLE "_projects_v_version_facts" CASCADE;
  DROP TABLE "_projects_v_version_sources" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_locales" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "_activities_v_version_related_projects" CASCADE;
  DROP TABLE "_activities_v_version_related_news" CASCADE;
  DROP TABLE "_activities_v_version_offers" CASCADE;
  DROP TABLE "_activities_v_version_audience" CASCADE;
  DROP TABLE "_activities_v_version_sources" CASCADE;
  DROP TABLE "_activities_v" CASCADE;
  DROP TABLE "_activities_v_locales" CASCADE;
  DROP TABLE "_activities_v_rels" CASCADE;
  DROP TABLE "_courses_v_version_learn" CASCADE;
  DROP TABLE "_courses_v" CASCADE;
  DROP TABLE "_courses_v_locales" CASCADE;
  DROP TABLE "_events_v_version_sources" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_locales" CASCADE;
  DROP TABLE "_partners_v_version_highlights" CASCADE;
  DROP TABLE "_partners_v_version_sources" CASCADE;
  DROP TABLE "_partners_v" CASCADE;
  DROP TABLE "_partners_v_locales" CASCADE;
  DROP TABLE "_platforms_v_version_features" CASCADE;
  DROP TABLE "_platforms_v_version_people" CASCADE;
  DROP TABLE "_platforms_v_version_sources" CASCADE;
  DROP TABLE "_platforms_v" CASCADE;
  DROP TABLE "_platforms_v_locales" CASCADE;
  DROP TABLE "_faq_v_version_sources" CASCADE;
  DROP TABLE "_faq_v" CASCADE;
  DROP TABLE "_faq_v_locales" CASCADE;
  DROP TABLE "_team_v_version_sources" CASCADE;
  DROP TABLE "_team_v" CASCADE;
  DROP TABLE "_team_v_locales" CASCADE;
  DROP TABLE "_history_v" CASCADE;
  DROP TABLE "_history_v_locales" CASCADE;
  DROP TABLE "_texts_v" CASCADE;
  DROP TABLE "_texts_v_locales" CASCADE;
  DROP TABLE "_site_v_version_focus_areas" CASCADE;
  DROP TABLE "_site_v_version_values" CASCADE;
  DROP TABLE "_site_v_version_contact_channels_sources" CASCADE;
  DROP TABLE "_site_v_version_contact_channels" CASCADE;
  DROP TABLE "_site_v_version_socials" CASCADE;
  DROP TABLE "_site_v" CASCADE;
  DROP TABLE "_site_v_locales" CASCADE;
  ALTER TABLE "news" DROP COLUMN "_status";
  DROP TYPE "public"."enum_news_status";
  CREATE TYPE "public"."enum_news_status" AS ENUM('verified', 'needs-approval');
  DROP INDEX IF EXISTS "news__status_idx";
  ALTER TABLE "news_sources" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "news_sources" ALTER COLUMN "url" SET NOT NULL;
  ALTER TABLE "news" ALTER COLUMN "category" SET NOT NULL;
  ALTER TABLE "news" ALTER COLUMN "status" DROP DEFAULT;
  ALTER TABLE "news" ALTER COLUMN "status" SET DATA TYPE "public"."enum_news_status" USING "status"::text::"public"."enum_news_status";
  ALTER TABLE "news" ALTER COLUMN "status" SET DEFAULT 'verified';
  ALTER TABLE "news" ALTER COLUMN "status" SET NOT NULL;
  ALTER TABLE "news_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "news_locales" ALTER COLUMN "excerpt" SET NOT NULL;
  ALTER TABLE "news_locales" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "news" DROP COLUMN "publish_at";
  ALTER TABLE "news" DROP COLUMN "edited_by";
  ALTER TABLE "projects" DROP COLUMN "edited_by";
  ALTER TABLE "activities" DROP COLUMN "edited_by";
  ALTER TABLE "courses" DROP COLUMN "edited_by";
  ALTER TABLE "events" DROP COLUMN "edited_by";
  ALTER TABLE "partners" DROP COLUMN "edited_by";
  ALTER TABLE "platforms" DROP COLUMN "edited_by";
  ALTER TABLE "faq" DROP COLUMN "edited_by";
  ALTER TABLE "team" DROP COLUMN "edited_by";
  ALTER TABLE "history" DROP COLUMN "edited_by";
  ALTER TABLE "texts" DROP COLUMN "edited_by";
  ALTER TABLE "site" DROP COLUMN "edited_by";
  DROP TYPE "public"."enum_news_review";
  DROP TYPE "public"."enum__news_v_version_category";
  DROP TYPE "public"."enum__news_v_version_status";
  DROP TYPE "public"."enum__news_v_published_locale";
  DROP TYPE "public"."enum__projects_v_version_project_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum__activities_v_version_status";
  DROP TYPE "public"."enum__courses_v_version_level";
  DROP TYPE "public"."enum__courses_v_version_format";
  DROP TYPE "public"."enum__partners_v_version_group";
  DROP TYPE "public"."enum__partners_v_version_status";
  DROP TYPE "public"."enum__platforms_v_version_theme";
  DROP TYPE "public"."enum__platforms_v_version_status";
  DROP TYPE "public"."enum__team_v_version_status";
  DROP TYPE "public"."enum__texts_v_version_group";
  DROP TYPE "public"."enum__site_v_version_contact_channels_kind";
  DROP TYPE "public"."enum__site_v_version_contact_channels_owner";
  DROP TYPE "public"."enum__site_v_version_contact_channels_status";`)
}
