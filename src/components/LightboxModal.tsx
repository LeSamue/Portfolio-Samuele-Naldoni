import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Artwork } from '../types/portfolio';
import { getSeriesLabel } from '../utils/portfolioLogic';
import { ArtworkImage } from './ArtworkImage';

interface LightboxModalProps {
  artwork: Artwork | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  artwork,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose, onPrev, onNext]);

  if (!artwork) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Scheda opera: ${artwork.title}`}
      className="fixed inset-0 z-50 bg-[#FFFFFF] flex flex-col no-print"
      data-testid="artwork-lightbox"
    >
      {/* Top toolbar */}
      <div className="h-14 sm:h-16 px-5 sm:px-8 border-b border-[#E4E4E4] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 text-xs text-[#6B6B6B] tabular-nums">
          <span>{artwork.accessionNumber}</span>
          <span aria-hidden="true">·</span>
          <span>
            {currentIndex + 1} / {totalCount}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-label={zoomed ? 'Adatta allo schermo' : 'Ingrandisci opera'}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs text-[#161616] border border-[#E4E4E4] hover:bg-[#F5F4F0] transition-colors cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Adatta</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ingrandisci</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda opera"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#161616] text-white hover:bg-[#2E2E2E] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Chiudi</span>
          </button>
        </div>
      </div>

      {/* Main split inspection area */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {/* Artwork image viewport */}
        <div className="lg:col-span-8 bg-[#F4F3EF] flex items-center justify-center p-6 sm:p-10 min-h-[340px] lg:h-full overflow-auto">
          <div
            className={`transition-transform duration-200 ${
              zoomed ? 'scale-125 sm:scale-150 cursor-zoom-out' : 'max-w-full max-h-full cursor-zoom-in'
            }`}
            onClick={() => setZoomed((prev) => !prev)}
          >
            <ArtworkImage
              src={artwork.imageUrl}
              alt={`${artwork.title} — ${artwork.medium}`}
              title={artwork.title}
              subtitle={artwork.medium}
              className="max-h-[70vh] w-auto max-w-full object-contain shadow-sm"
            />
          </div>
        </div>

        {/* Curatorial & accession panel */}
        <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E4E4E4] p-6 sm:p-8 flex flex-col justify-between bg-white lg:overflow-y-auto">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-2">
              {getSeriesLabel(artwork.series)}
            </p>
            <h2 className="font-serif italic text-3xl font-normal text-[#161616] leading-tight mb-6">
              {artwork.title}
            </h2>

            <dl className="divide-y divide-[#E4E4E4] border-t border-b border-[#E4E4E4] text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B6B6B]">Anno</dt>
                <dd className="text-[#161616] tabular-nums text-right">{artwork.year}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B6B6B] shrink-0">Tecnica</dt>
                <dd className="text-[#161616] text-right">{artwork.medium}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B6B6B] shrink-0">Dimensioni</dt>
                <dd className="text-[#161616] tabular-nums text-right">{artwork.dimensions}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6B6B6B] shrink-0">Archivio</dt>
                <dd className="text-[#161616] tabular-nums text-right">{artwork.accessionNumber}</dd>
              </div>
            </dl>

            {artwork.curatorialNote && (
              <div className="mt-6">
                <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-2">
                  Nota dell’opera
                </p>
                <p className="text-sm font-light leading-relaxed text-[#262626]">
                  {artwork.curatorialNote}
                </p>
              </div>
            )}
          </div>

          {/* Prev / Next footer controls */}
          <div className="pt-8 mt-8 border-t border-[#E4E4E4] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#E4E4E4] text-[#161616] hover:bg-[#F5F4F0] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Precedente</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#E4E4E4] text-[#161616] hover:bg-[#F5F4F0] transition-colors cursor-pointer"
            >
              <span>Successiva</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
