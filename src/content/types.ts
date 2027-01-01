/**
 * Content model. Every page reads content through src/lib/content.ts, so this
 * shape is what a CMS (Sanity, Strapi, Payload, Directus...) must return later.
 *
 * `status`:
 *  - 'verified'        the fact is published by the organization or a named source (see `sources`)
 *  - 'needs-approval'  wording written for the site from public facts; the organization must confirm it
 */
export type ReviewStatus = 'verified' | 'needs-approval';

export type Source = { label: string; url: string; accessed: string };

export type Locale = 'az' | 'en' | 'ru';

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Where the original came from (always the organization's own channel) */
  source?: Source;
  /** Object position for cropping, e.g. '50% 30%' */
  focus?: string;
  /** Where and when the photo was taken, shown under large photos so it never implies another project */
  context?: string;
};

export type ContactChannel = {
  kind: 'instagram' | 'web' | 'phone' | 'whatsapp' | 'email';
  label: string;
  value: string;
  href: string;
  /** Whose channel this is: the organization itself or one of its projects. A key, not display text. */
  owner: 'birlik' | 'jestdili';
  status: ReviewStatus;
  sources: Source[];
};

export type Activity = {
  slug: string;
  title: string;
  /** One line for lists */
  summary: string;
  /** Long description, paragraphs */
  body: string[];
  offers: string[];
  audience: string[];
  cover: Media;
  /** More photos of the activity, shown under the description */
  gallery?: Media[];
  relatedProjects: string[];
  /** News slugs shown on the activity page, with the related projects' news */
  relatedNews?: string[];
  cta: { label: string; href: string };
  status: ReviewStatus;
  sources: Source[];
};

export type Milestone = {
  date: string; // ISO
  dateLabel: string;
  title: string;
  text: string;
  source: Source;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  body: string[];
  period: string;
  projectStatus: 'davam edir' | 'başa çatıb' | 'iştirak';
  flagship?: boolean;
  role: string;
  /** Slugs of partners in the partners list (PartnerOrg): the page shows their current name and logo */
  partnerOrgs?: string[];
  /** Names of organisations that are not in the partners list */
  partners: string[];
  cover: Media;
  gallery: Media[];
  milestones: Milestone[];
  facts: { value: string; label: string; source: Source }[];
  externalUrl?: string;
  status: ReviewStatus;
  sources: Source[];
};

export type NewsCategory = 'layihe' | 'tedbir' | 'media' | 'emekdasliq' | 'taninma';

export type NewsItem = {
  slug: string;
  title: string;
  /** ISO date; '' when no published source gives the date (shown as "Tarix dəqiqləşdirilir", sorted last) */
  date: string;
  category: NewsCategory;
  excerpt: string;
  body: string[];
  cover?: Media;
  gallery: Media[];
  featured?: boolean;
  relatedProject?: string;
  sources: Source[];
  /** Where the text came from when it is not (or no longer) online, e.g. the organization's own archive */
  origin?: string;
  status: ReviewStatus;
};

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  place: string;
  organizer: string;
  text: string;
  newsSlug?: string;
  sources: Source[];
};

export type Person = {
  name: string;
  role: string;
  note?: string;
  /** Portrait, cropped to a square on the site (focus: where the face is); set in the admin panel */
  photo?: Media;
  /** The About page carousel opens on this person (the first ticked one); set in the admin panel */
  startHere?: boolean;
  status: ReviewStatus;
  sources: Source[];
};

export type PartnerGroup = 'sponsor' | 'company' | 'education' | 'state' | 'sport' | 'ngo';

export type PartnerOrg = {
  slug: string;
  name: string;
  group: PartnerGroup;
  url?: string;
  /** Shown on a white plate (components/ui/PartnerLogo); without one the initials of the name stand there */
  logo?: Media;
  /** One or two sentences: what the organisation does together with the Association */
  summary: string;
  /** A few words for compact lists (home page), e.g. what a sponsor funded */
  short?: string;
  /** Shown on the home page: sponsors as cards, others as names (keep it to a few). Not set: sponsors yes, others no */
  onHome?: boolean;
  /** Shown on the About page; not set means yes */
  onAbout?: boolean;
  /** Dated steps of the cooperation, newest last */
  highlights: { dateLabel: string; text: string }[];
  status: ReviewStatus;
  sources: Source[];
};

/** A digital platform shown as a "portal" block on /layiheler. theme picks the look that echoes the platform's own site. */
export type Platform = {
  slug: string;
  name: string;
  theme: 'jestdili' | 'chevir' | 'jestplus';
  url: string;
  /** Short line in the platform's own spirit (shown large) */
  tagline: string;
  summary: string;
  /** What the Association does in it */
  relation: string;
  features: string[];
  /** Named people and their roles, filled in by the Association (later through the backend). Empty = not shown. */
  people?: { name: string; role: string }[];
  linkLabel: string;
  /** A second outbound link, e.g. the other app store */
  secondaryLink?: { label: string; url: string };
  status: ReviewStatus;
  sources: Source[];
};

export type FaqItem = { q: string; a: string; sources?: Source[] };

/** A sign language course group with paid registration (announcement on the home page and the sign language page) */
export type Course = {
  slug: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  format: 'in-person' | 'online';
  place: string;
  /** ISO date of the first lesson */
  start: string;
  /** ISO date registration closes */
  deadline: string;
  schedule: string;
  duration: string;
  seatsTotal: number;
  seatsLeft: number;
  price: string;
  summary: string;
  learn: string[];
  /** wa.me number for questions, digits only */
  whatsapp: string;
};
