/*
 * Hand-written (2027-01-01), data only, no schema change. With drafts on, the admin panel's news list reads
 * the version tables (_news_v), not "news". 20261221_120710_drafts_history created them empty, so every news
 * item saved before it was missing from the panel (the site, which reads "news", still showed them). This
 * gives each item without any version its first one: a copy of its current content, in its current state.
 * Items that already have a version are left alone, so running it on any database is safe.
 */
import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  WITH v AS (
    INSERT INTO "_news_v" (
      "parent_id", "version_slug", "version_date", "version_category", "version_sort_date", "version_featured",
      "version_publish_at", "version_edited_by", "version_cover_id", "version_status", "version_related_project",
      "version_updated_at", "version_created_at", "version__status", "created_at", "updated_at", "latest"
    )
    SELECT
      n."id", n."slug", n."date", n."category"::text::"enum__news_v_version_category", n."sort_date", n."featured",
      n."publish_at", n."edited_by", n."cover_id", n."status", n."related_project",
      n."updated_at", n."created_at", n."_status"::text::"enum__news_v_version_status", n."updated_at", n."updated_at", true
    FROM "news" n
    WHERE NOT EXISTS (SELECT 1 FROM "_news_v" old WHERE old."parent_id" = n."id")
    ORDER BY n."id"
    RETURNING "id", "parent_id"
  ), texts AS (
    INSERT INTO "_news_v_locales" ("version_title", "version_excerpt", "version_body", "version_origin", "_locale", "_parent_id")
    SELECT l."title", l."excerpt", l."body", l."origin", l."_locale", v."id"
    FROM v JOIN "news_locales" l ON l."_parent_id" = v."parent_id"
  ), sources AS (
    INSERT INTO "_news_v_version_sources" ("_order", "_parent_id", "label", "url", "accessed", "_uuid")
    SELECT s."_order", v."id", s."label", s."url", s."accessed", s."id"
    FROM v JOIN "news_sources" s ON s."_parent_id" = v."parent_id"
  )
  INSERT INTO "_news_v_rels" ("order", "parent_id", "path", "media_id")
  SELECT r."order", v."id", 'version.' || r."path", r."media_id"
  FROM v JOIN "news_rels" r ON r."parent_id" = v."parent_id";`)
}

// Nothing to undo: the versions are copies of content that stays in "news", and editors may have built on them
export async function down(_args: MigrateDownArgs): Promise<void> {}
