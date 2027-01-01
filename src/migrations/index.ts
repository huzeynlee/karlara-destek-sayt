import * as migration_20261216_103604_initial from './20261216_103604_initial';
import * as migration_20261216_105007 from './20261216_105007';
import * as migration_20261218_075147_site_texts from './20261218_075147_site_texts';
import * as migration_20261218_084746_activities_gallery_news from './20261218_084746_activities_gallery_news';
import * as migration_20261218_090959_submissions_course from './20261218_090959_submissions_course';
import * as migration_20261218_095338_courses from './20261218_095338_courses';
import * as migration_20261220_124337_team_photo from './20261220_124337_team_photo';
import * as migration_20261220_135731_blob_fields from './20261220_135731_blob_fields';
import * as migration_20261221_100949_team_start_here from './20261221_100949_team_start_here';
import * as migration_20261221_111835_news_sort_date from './20261221_111835_news_sort_date';
import * as migration_20261221_115050_user_avatars from './20261221_115050_user_avatars';
import * as migration_20261221_120710_drafts_history from './20261221_120710_drafts_history';
import * as migration_20270101_120000_news_first_versions from './20270101_120000_news_first_versions';
import * as migration_20270101_141130_panel_yenilikleri from './20270101_141130_panel_yenilikleri';
import * as migration_20270101_210000_typed_partner_names from './20270101_210000_typed_partner_names';

export const migrations = [
  {
    up: migration_20261216_103604_initial.up,
    down: migration_20261216_103604_initial.down,
    name: '20261216_103604_initial',
  },
  {
    up: migration_20261216_105007.up,
    down: migration_20261216_105007.down,
    name: '20261216_105007',
  },
  {
    up: migration_20261218_075147_site_texts.up,
    down: migration_20261218_075147_site_texts.down,
    name: '20261218_075147_site_texts',
  },
  {
    up: migration_20261218_084746_activities_gallery_news.up,
    down: migration_20261218_084746_activities_gallery_news.down,
    name: '20261218_084746_activities_gallery_news',
  },
  {
    up: migration_20261218_090959_submissions_course.up,
    down: migration_20261218_090959_submissions_course.down,
    name: '20261218_090959_submissions_course',
  },
  {
    up: migration_20261218_095338_courses.up,
    down: migration_20261218_095338_courses.down,
    name: '20261218_095338_courses',
  },
  {
    up: migration_20261220_124337_team_photo.up,
    down: migration_20261220_124337_team_photo.down,
    name: '20261220_124337_team_photo',
  },
  {
    up: migration_20261220_135731_blob_fields.up,
    down: migration_20261220_135731_blob_fields.down,
    name: '20261220_135731_blob_fields',
  },
  {
    up: migration_20261221_100949_team_start_here.up,
    down: migration_20261221_100949_team_start_here.down,
    name: '20261221_100949_team_start_here',
  },
  {
    up: migration_20261221_111835_news_sort_date.up,
    down: migration_20261221_111835_news_sort_date.down,
    name: '20261221_111835_news_sort_date',
  },
  {
    up: migration_20261221_115050_user_avatars.up,
    down: migration_20261221_115050_user_avatars.down,
    name: '20261221_115050_user_avatars',
  },
  {
    up: migration_20261221_120710_drafts_history.up,
    down: migration_20261221_120710_drafts_history.down,
    name: '20261221_120710_drafts_history',
  },
  {
    up: migration_20270101_120000_news_first_versions.up,
    down: migration_20270101_120000_news_first_versions.down,
    name: '20270101_120000_news_first_versions',
  },
  {
    up: migration_20270101_141130_panel_yenilikleri.up,
    down: migration_20270101_141130_panel_yenilikleri.down,
    name: '20270101_141130_panel_yenilikleri',
  },
  {
    up: migration_20270101_210000_typed_partner_names.up,
    down: migration_20270101_210000_typed_partner_names.down,
    name: '20270101_210000_typed_partner_names'
  },
];
