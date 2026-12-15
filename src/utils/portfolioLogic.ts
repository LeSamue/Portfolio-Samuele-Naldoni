import {
  A4PageModel,
  Artwork,
  PortfolioData,
  SeriesFilter,
  SeriesId,
} from '../types/portfolio';

export const PORTFOLIO_STORAGE_KEY = 'samuele_naldoni_portfolio_2026_v4';

export function filterArtworks(artworks: Artwork[], filter: SeriesFilter): Artwork[] {
  if (filter === 'tutte') {
    return artworks;
  }
  return artworks.filter((artwork) => artwork.series === filter);
}

export function getSeriesLabel(series: SeriesId): string {
  return series === 'carta' ? 'Opere su carta' : 'Ricerca fotografica';
}

export function getAdjacentArtwork(
  artworks: Artwork[],
  currentId: string,
  direction: 'prev' | 'next'
): Artwork | null {
  if (artworks.length === 0) {
    return null;
  }
  const index = artworks.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return artworks[0];
  }
  if (direction === 'next') {
    return artworks[(index + 1) % artworks.length];
  }
  return artworks[(index - 1 + artworks.length) % artworks.length];
}

export function formatPageNumber(page: number): string {
  return String(page).padStart(2, '0');
}

export function buildA4Pages(data: PortfolioData): A4PageModel[] {
  const pages: A4PageModel[] = [];
  let pageCounter = 1;

  const pushPage = (build: (pageNumber: number, formattedPage: string) => A4PageModel) => {
    const pageNumber = pageCounter++;
    pages.push(build(pageNumber, formatPageNumber(pageNumber)));
  };

  pushPage((pageNumber, formattedPage) => ({
    kind: 'cover',
    pageNumber,
    formattedPage,
  }));

  pushPage((pageNumber, formattedPage) => ({
    kind: 'statement',
    pageNumber,
    formattedPage,
  }));

  for (const series of data.series) {
    const seriesArtworks = data.artworks.filter((a) => a.series === series.id);
    if (seriesArtworks.length === 0) {
      continue;
    }

    pushPage((pageNumber, formattedPage) => ({
      kind: 'series-intro',
      pageNumber,
      formattedPage,
      series,
      artworks: seriesArtworks,
    }));

    for (const artwork of seriesArtworks) {
      pushPage((pageNumber, formattedPage) => ({
        kind: 'artwork',
        pageNumber,
        formattedPage,
        series,
        artwork,
      }));
    }
  }

  pushPage((pageNumber, formattedPage) => ({
    kind: 'cv',
    pageNumber,
    formattedPage,
  }));

  pushPage((pageNumber, formattedPage) => ({
    kind: 'contacts',
    pageNumber,
    formattedPage,
  }));

  return pages;
}

export interface NewArtworkInput {
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  series: SeriesId;
  imageUrl: string;
  curatorialNote?: string;
}

export function validateArtworkInput(input: NewArtworkInput): {
  valid: boolean;
  error?: string;
} {
  if (!input.title.trim()) {
    return { valid: false, error: 'Inserisci il titolo dell’opera.' };
  }
  if (!input.year.trim()) {
    return { valid: false, error: 'Inserisci l’anno di realizzazione.' };
  }
  if (!input.medium.trim()) {
    return { valid: false, error: 'Specifica la tecnica e il supporto.' };
  }
  if (!input.dimensions.trim()) {
    return { valid: false, error: 'Inserisci le dimensioni (es. 50 × 70 cm).' };
  }
  if (!input.imageUrl.trim()) {
    return { valid: false, error: 'Carica un’immagine o mantieni un’anteprima valida.' };
  }
  return { valid: true };
}

export function parsePortfolioStorage(
  raw: string | null,
  fallback: PortfolioData
): PortfolioData {
  if (!raw) {
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof parsed.artistName !== 'string' ||
      !Array.isArray(parsed.artworks) ||
      !Array.isArray(parsed.statementParagraphs) ||
      !Array.isArray(parsed.cvCategories)
    ) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      series: Array.isArray(parsed.series) && parsed.series.length > 0 ? parsed.series : fallback.series,
    };
  } catch {
    return fallback;
  }
}

export function serializePortfolioStorage(data: PortfolioData): string {
  return JSON.stringify(data);
}
