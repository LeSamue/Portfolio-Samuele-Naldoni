export type SeriesId = 'carta' | 'fotografia';

export type SeriesFilter = 'tutte' | SeriesId;

export type ViewMode = 'gallery' | 'a4';

export interface Artwork {
  id: string;
  accessionNumber: string;
  series: SeriesId;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  imageUrl: string;
  curatorialNote: string;
  featured?: boolean;
}

export interface SeriesMeta {
  id: SeriesId;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CvEntry {
  id: string;
  year: string;
  title: string;
  institution: string;
}

export interface CvCategory {
  id: string;
  title: string;
  entries: CvEntry[];
}

export interface PortfolioData {
  artistName: string;
  portfolioYear: string;
  subtitle: string;
  location: string;
  instagramHandle: string;
  email: string;
  phone?: string;
  saatchiArtUrl?: string;
  bookTitle?: string;
  bookUrl?: string;
  website: string;
  statementTitle: string;
  statementParagraphs: string[];
  biographyParagraphs: string[];
  series: SeriesMeta[];
  artworks: Artwork[];
  cvCategories: CvCategory[];
}

export type A4PageModel =
  | {
      kind: 'cover';
      pageNumber: number;
      formattedPage: string;
    }
  | {
      kind: 'statement';
      pageNumber: number;
      formattedPage: string;
    }
  | {
      kind: 'series-intro';
      pageNumber: number;
      formattedPage: string;
      series: SeriesMeta;
      artworks: Artwork[];
    }
  | {
      kind: 'artwork';
      pageNumber: number;
      formattedPage: string;
      series: SeriesMeta;
      artwork: Artwork;
    }
  | {
      kind: 'cv';
      pageNumber: number;
      formattedPage: string;
    }
  | {
      kind: 'contacts';
      pageNumber: number;
      formattedPage: string;
    };
