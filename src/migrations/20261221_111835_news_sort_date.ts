import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "news" ADD COLUMN "sort_date" timestamp(3) with time zone;
  CREATE INDEX "news_sort_date_idx" ON "news" USING btree ("sort_date");
  -- existing items: the date, or 1 January 1970 when there is none (undated items last, as on the site)
  UPDATE "news" SET "sort_date" = COALESCE("date", '1970-01-01T00:00:00Z');
  -- the news list remembers each editor's sort; drop the remembered old default so the new one applies
  UPDATE "payload_preferences" SET "value" = "value" - 'sort' WHERE "key" = 'collection-news' AND "value"->>'sort' = '-date';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "news_sort_date_idx";
  ALTER TABLE "news" DROP COLUMN "sort_date";`)
}
