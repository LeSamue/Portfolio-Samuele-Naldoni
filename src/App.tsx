import { useEffect, useState } from 'react';
import { A4MonographView } from './components/A4MonographView';
import { GalleryView } from './components/GalleryView';
import { LightboxModal } from './components/LightboxModal';
import { StudioEditorDrawer } from './components/StudioEditorDrawer';
import { TopBar } from './components/TopBar';
import { DEFAULT_PORTFOLIO_DATA } from './data/defaultPortfolio';
import { Artwork, PortfolioData, SeriesFilter, ViewMode } from './types/portfolio';
import {
  PORTFOLIO_STORAGE_KEY,
  filterArtworks,
  getAdjacentArtwork,
  parsePortfolioStorage,
  serializePortfolioStorage,
} from './utils/portfolioLogic';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => {
    if (typeof window === 'undefined') {
      return DEFAULT_PORTFOLIO_DATA;
    }
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    return parsePortfolioStorage(raw, DEFAULT_PORTFOLIO_DATA);
  });

  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    if (typeof window === 'undefined') {
      return 'gallery';
    }
    const params = new URLSearchParams(window.location.search);
    return params.get('view') === 'a4' ? 'a4' : 'gallery';
  });

  const [activeFilter, setActiveFilter] = useState<SeriesFilter>('tutte');
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PORTFOLIO_STORAGE_KEY,
        serializePortfolioStorage(data)
      );
    } catch {
      // Ignore quota errors on large embedded local uploads
    }
  }, [data]);

  const filteredArtworks = filterArtworks(data.artworks, activeFilter);
  const lightboxPool =
    filteredArtworks.length > 0 ? filteredArtworks : data.artworks;
  const selectedArtwork =
    selectedArtworkId !== null
      ? data.artworks.find((item) => item.id === selectedArtworkId) ?? null
      : null;

  const selectedIndex = selectedArtwork
    ? Math.max(
        0,
        lightboxPool.findIndex((item) => item.id === selectedArtwork.id)
      )
    : 0;

  const handleSelectSection = (sectionId: string, filter?: SeriesFilter) => {
    if (filter) {
      setActiveFilter(filter);
    }
    setViewMode('gallery');
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleOpenArtwork = (artwork: Artwork) => {
    setSelectedArtworkId(artwork.id);
  };

  const handleStepLightbox = (direction: 'prev' | 'next') => {
    if (!selectedArtwork) {
      return;
    }
    const nextItem = getAdjacentArtwork(lightboxPool, selectedArtwork.id, direction);
    if (nextItem) {
      setSelectedArtworkId(nextItem.id);
    }
  };

  const handleResetDefaults = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <div className="min-h-screen">
      {viewMode === 'gallery' ? (
        <>
          <TopBar
            artistName={data.artistName}
            onSelectSection={handleSelectSection}
            onOpenA4={() => {
              setViewMode('a4');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
          />

          <GalleryView
            data={data}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onOpenArtwork={handleOpenArtwork}
            onOpenA4={() => {
              setViewMode('a4');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onOpenEditor={() => setEditorOpen(true)}
          />
        </>
      ) : (
        <A4MonographView
          data={data}
          onBackToGallery={() => {
            setViewMode('gallery');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onOpenEditor={() => setEditorOpen(true)}
        />
      )}

      <LightboxModal
        artwork={selectedArtwork}
        currentIndex={selectedIndex}
        totalCount={lightboxPool.length}
        onClose={() => setSelectedArtworkId(null)}
        onPrev={() => handleStepLightbox('prev')}
        onNext={() => handleStepLightbox('next')}
      />

      <StudioEditorDrawer
        open={editorOpen}
        data={data}
        onClose={() => setEditorOpen(false)}
        onUpdateData={setData}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
