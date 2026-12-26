export type Lang = "en" | "fr" | "ru" | "pt";

export const LANGS: Lang[] = ["en", "fr", "ru", "pt"];

export type RouteKey = "opening" | "family" | "work" | "books" | "arc" | "press" | "contact";

export type PhotoId =
  | "p02"
  | "p03"
  | "p04"
  | "p05"
  | "p06"
  | "p07"
  | "p08"
  | "p09"
  | "p10"
  | "p11"
  | "p12"
  | "p13"
  | "p14"
  | "p15"
  | "p16"
  | "p17"
  | "p18"
  | "p19"
  | "library";

export interface GeoGroup {
  region: string;
  places: string;
}

export interface Figure {
  photo: PhotoId;
  caption: string;
}

export interface FamilyMember {
  number: string;
  name: string;
  role: string;
  bio: string[];
}

export interface BookItem {
  number: string;
  photo: PhotoId;
  /** Titles exactly as printed / as given, kept in their original language in every version. */
  titles: string[];
  buyLabel?: string;
}

export interface ArcCode {
  code: string;
  name: string;
  text: string;
}

export interface PressItem {
  number: string;
  photo: PhotoId;
  headline: string;
  /** Translation of the original Portuguese headline; null in Portuguese. */
  translation: string | null;
  caption: string;
}

export interface Dictionary {
  lang: Lang;
  nav: Record<RouteKey, string>;
  metaTitle: Record<RouteKey, string>;
  description: Record<RouteKey, string>;
  header: {
    home: string;
    menu: string;
    close: string;
    language: string;
  };
  geo: GeoGroup[];
  opening: {
    title: string;
    places: string;
    caption: string;
  };
  family: {
    heading: string;
    members: FamilyMember[];
    closing: string[];
  };
  work: {
    heading: string;
    mungassa: {
      number: string;
      title: string;
      paragraphs: string[];
      figures: Figure[];
    };
    vila: {
      number: string;
      title: string;
      paragraphs: string[];
      figure: Figure;
    };
    library: {
      number: string;
      title: string;
      paragraphs: string[];
      figure: Figure;
    };
    education: {
      number: string;
      title: string;
      paragraphs: string[];
    };
    hospital: {
      number: string;
      title: string;
      lead: string;
      line: string;
      figure: Figure;
    };
  };
  books: {
    heading: string;
    items: BookItem[];
    statement: string[];
    youtubeLabel: string;
  };
  arc: {
    title: string;
    subtitle: string;
    support: string;
    intro: string[];
    statusesHeading: string;
    statuses: ArcCode[];
    contoursHeading: string;
    contours: ArcCode[];
    cycleHeading: string;
    steps: string[];
    centred: string;
    researchHeading: string;
    research: string[];
    course: string;
  };
  press: {
    heading: string;
    items: PressItem[];
    youtubeLabel: string;
  };
  contact: {
    heading: string;
    line: string;
    finalPlaces: string;
  };
  footer: {
    fundingStatement: string;
    copyright: string;
    links: string;
    videoArchiveLabel: string;
    youtubeChannelLabel: string;
    videoLabel: string;
  };
}
