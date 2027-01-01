/*
 * Hand-written (2027-01-01), data only, no schema change. 20270101_141130_panel_yenilikleri linked projects to the
 * partners list but kept the partner names typed on the project pages, for the version of the site that was live
 * while it ran. Every site now reads the links, and a typed copy of a linked partner would show it twice as soon
 * as the partner is renamed. This removes those copies. Each language has its own list with its own numbering, so a
 * line goes only when its own text is a name of a partner linked to the same project: its current name in any
 * language, a former one kept in the partner's versions, or the name the earlier migration wrote. Others stay.
 */
import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DELETE FROM "projects_partners" l
  USING "projects_rels" r
  JOIN "partners" p ON p."id" = r."partners_id"
  WHERE r."parent_id" = l."_parent_id" AND r."path" = 'partnerOrgs'
    AND (
      EXISTS (SELECT 1 FROM "partners_locales" n WHERE n."_parent_id" = p."id" AND btrim(n."name") = btrim(l."text"))
      OR EXISTS (
        SELECT 1 FROM "_partners_v" v JOIN "_partners_v_locales" n ON n."_parent_id" = v."id"
        WHERE v."parent_id" = p."id" AND btrim(n."version_name") = btrim(l."text")
      )
      OR (p."slug", btrim(l."text")) IN (VALUES
        ('nar', '“Nar”'), ('nar', 'Nar'), ('nar', '«Nar»'),
        ('ada', 'ADA Universiteti'), ('ada', 'ADA University'), ('ada', 'Университет ADA'),
        ('riib', 'Regional İnkişaf İctimai Birliyi'), ('riib', 'Regional Development Public Union'),
        ('riib', 'Общественное объединение «Региональное развитие»'),
        ('umid-var', '“Ümid Var” İnklüziv Yaradıcılıq Birliyi'), ('umid-var', '“Ümid Var” Inclusive Creative Union'),
        ('umid-var', 'Инклюзивное творческое объединение «Ümid Var»')
      )
    );`)
}

// Writes the names of the linked partners back as typed lines, after any other typed line of the project
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  INSERT INTO "projects_partners" ("_order", "_parent_id", "_locale", "id", "text")
  SELECT
    COALESCE((SELECT max(o."_order") FROM "projects_partners" o WHERE o."_parent_id" = r."parent_id"), 0)
      + row_number() OVER (PARTITION BY r."parent_id", n."_locale" ORDER BY r."order"),
    r."parent_id", n."_locale", substr(md5(random()::text || r."id"::text || n."_locale"::text), 1, 24), n."name"
  FROM "projects_rels" r
  JOIN "partners_locales" n ON n."_parent_id" = r."partners_id"
  WHERE r."path" = 'partnerOrgs'
    AND NOT EXISTS (
      SELECT 1 FROM "projects_partners" t
      WHERE t."_parent_id" = r."parent_id" AND t."_locale" = n."_locale" AND btrim(t."text") = btrim(n."name")
    );`)
}
