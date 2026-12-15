import React, { useState } from 'react';
import { ArrowRight, Check, Copy, FileText } from 'lucide-react';
import { Artwork, PortfolioData, SeriesFilter } from '../types/portfolio';
import { filterArtworks, getSeriesLabel } from '../utils/portfolioLogic';
import { ArtworkImage } from './ArtworkImage';

interface GalleryViewProps {
  data: PortfolioData;
  activeFilter: SeriesFilter;
  onFilterChange: (filter: SeriesFilter) => void;
  onOpenArtwork: (artwork: Artwork) => void;
  onOpenA4: () => void;
  onOpenEditor: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  data,
  activeFilter,
  onFilterChange,
  onOpenArtwork,
  onOpenA4,
  onOpenEditor,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const featuredArtwork =
    data.artworks.find((item) => item.featured) ?? data.artworks[0] ?? null;

  const visibleArtworks = filterArtworks(data.artworks, activeFilter);
  const activeSeriesMeta =
    activeFilter === 'tutte'
      ? null
      : data.series.find((s) => s.id === activeFilter) ?? null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main className="bg-[#F8F7F4] text-[#161616]">
      {/* HERO / COPERTINA EDITORIALE */}
      <section
        id="copertina"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-[#E4E4E4]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mb-6">
                Portfolio {data.portfolioYear} · {data.location}
              </p>

              <h1
                className="font-serif font-normal text-[#161616] tracking-[-0.01em] leading-[1.03] mb-6"
                style={{
                  fontSize: 'clamp(2.75rem, 5vw, 4.5rem)',
                  textWrap: 'balance',
                }}
              >
                {data.artistName}
              </h1>

              <div className="w-16 h-[1px] bg-[#161616] mb-6" aria-hidden="true" />

              <p className="text-sm sm:text-base tracking-[0.12em] uppercase text-[#5A5A5A] font-light mb-8">
                {data.subtitle}
              </p>

              <p className="text-[15px] sm:text-base font-light leading-[1.7] text-[#262626] max-w-[52ch]">
                {data.statementParagraphs[0]}
              </p>
            </div>

            <div className="pt-10 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wide bg-[#161616] text-white hover:bg-[#2E2E2E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Esplora il catalogo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenA4}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-wide border border-[#161616] text-[#161616] hover:bg-[#ECEAE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sfoglia monografia A4</span>
              </button>
            </div>
          </div>

          {/* Right featured artwork plate */}
          <div className="lg:col-span-6 flex flex-col">
            {featuredArtwork && (
              <button
                type="button"
                onClick={() => onOpenArtwork(featuredArtwork)}
                aria-label={`Apri scheda opera: ${featuredArtwork.title}`}
                className="group text-left flex-1 flex flex-col bg-white border border-[#E4E4E4] p-4 sm:p-6 hover:border-[#161616]/40 transition-colors cursor-pointer"
              >
                <div className="flex-1 bg-[#F4F3EF] flex items-center justify-center p-4 sm:p-6 min-h-[340px] lg:min-h-[460px] overflow-hidden">
                  <ArtworkImage
                    src={featuredArtwork.imageUrl}
                    alt={`${featuredArtwork.title} — ${featuredArtwork.medium}`}
                    title={featuredArtwork.title}
                    subtitle={featuredArtwork.medium}
                    className="max-h-[460px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="pt-4 mt-4 border-t border-[#E4E4E4] flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-serif italic text-xl text-[#161616]">
                      {featuredArtwork.title}
                    </p>
                    <p className="text-xs text-[#6B6B6B] mt-0.5">
                      {featuredArtwork.medium} · {featuredArtwork.dimensions}
                    </p>
                  </div>
                  <span className="text-xs text-[#6B6B6B] tabular-nums shrink-0">
                    {featuredArtwork.year}
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 00 / POETICA & BIOGRAFIA */}
      <section
        id="poetica"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-[#E4E4E4]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mb-3">
              00 · Dichiarazione d’intenti
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#161616] mb-8">
              {data.statementTitle}
            </h2>

            <div className="space-y-5 max-w-[65ch]">
              {data.statementParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-[15.5px] font-light leading-[1.8] text-[#262626] ${
                    index === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-normal first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#161616]'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E4E4E4] pt-10 lg:pt-0 lg:pl-12">
            <div>
              <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#161616] mb-4">
                Biografia
              </h3>
              <div className="space-y-4">
                {data.biographyParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm font-light leading-[1.75] text-[#333333]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E4E4E4]">
              <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mb-4">
                Linee di ricerca
              </p>
              <ul className="divide-y divide-[#E4E4E4]">
                {data.series.map((series) => {
                  const count = data.artworks.filter((a) => a.series === series.id).length;
                  return (
                    <li key={series.id} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => {
                          onFilterChange(series.id);
                          document
                            .getElementById('catalogo')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full text-left flex items-baseline justify-between gap-4 group cursor-pointer"
                      >
                        <div>
                          <span className="text-xs text-[#6B6B6B] tabular-nums mr-2.5">
                            {series.indexLabel}.
                          </span>
                          <span className="font-serif text-lg text-[#161616] group-hover:underline underline-offset-4">
                            {series.title}
                          </span>
                          <p className="text-xs text-[#6B6B6B] mt-0.5">{series.subtitle}</p>
                        </div>
                        <span className="text-xs text-[#6B6B6B] tabular-nums shrink-0">
                          {count} opere
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 01 & 02 / CATALOGO DELLE OPERE */}
      <section
        id="catalogo"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-[#E4E4E4]"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mb-2">
              01 — 02 · Archivio Opere
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#161616]">
              Catalogo selezionato
            </h2>
          </div>

          {/* Segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filtra opere per serie"
            className="inline-flex items-center gap-0.5 sm:gap-1 p-1 bg-[#ECEAE4] border border-[#E4E4E4] self-start md:self-auto max-w-full overflow-x-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'tutte'}
              onClick={() => onFilterChange('tutte')}
              className={`px-2.5 sm:px-3.5 py-2 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'tutte'
                  ? 'bg-white text-[#161616] shadow-xs'
                  : 'text-[#5A5A5A] hover:text-[#161616]'
              }`}
            >
              Tutte le opere
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'carta'}
              onClick={() => onFilterChange('carta')}
              className={`px-2.5 sm:px-3.5 py-2 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'carta'
                  ? 'bg-white text-[#161616] shadow-xs'
                  : 'text-[#5A5A5A] hover:text-[#161616]'
              }`}
            >
              Opere su carta
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'fotografia'}
              onClick={() => onFilterChange('fotografia')}
              className={`px-2.5 sm:px-3.5 py-2 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'fotografia'
                  ? 'bg-white text-[#161616] shadow-xs'
                  : 'text-[#5A5A5A] hover:text-[#161616]'
              }`}
            >
              Ricerca fotografica
            </button>
          </div>
        </div>

        {/* Active series curatorial note */}
        {activeSeriesMeta && (
          <div className="mb-10 py-5 border-t border-b border-[#E4E4E4] flex flex-col md:flex-row md:items-baseline justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-1">
                Serie {activeSeriesMeta.indexLabel} · {activeSeriesMeta.title}
              </p>
              <p className="text-sm font-light leading-relaxed text-[#262626]">
                {activeSeriesMeta.description}
              </p>
            </div>
            <span className="text-xs text-[#6B6B6B] tabular-nums shrink-0">
              {visibleArtworks.length} {visibleArtworks.length === 1 ? 'opera' : 'opere'}
            </span>
          </div>
        )}

        {visibleArtworks.length === 0 ? (
          <div className="py-16 text-center border border-[#E4E4E4] bg-white">
            <p className="font-serif italic text-xl text-[#161616] mb-2">
              Nessuna opera presente in questa sezione
            </p>
            <p className="text-xs text-[#6B6B6B] mb-5">
              Puoi aggiungere nuove opere dalla sezione Personalizza portfolio.
            </p>
            <button
              type="button"
              onClick={onOpenEditor}
              className="px-4 py-2 text-xs font-medium bg-[#161616] text-white cursor-pointer"
            >
              Aggiungi un’opera
            </button>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            data-testid="artwork-grid"
          >
            {visibleArtworks.map((artwork) => (
              <button
                key={artwork.id}
                type="button"
                onClick={() => onOpenArtwork(artwork)}
                aria-label={`Apri scheda opera: ${artwork.title}`}
                className="group text-left bg-white border border-[#E4E4E4] hover:border-[#161616]/40 transition-colors flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
              >
                <div className="aspect-[4/5] w-full bg-[#F4F3EF] p-5 sm:p-6 flex items-center justify-center overflow-hidden">
                  <ArtworkImage
                    src={artwork.imageUrl}
                    alt={`${artwork.title} — ${artwork.medium}`}
                    title={artwork.title}
                    subtitle={artwork.medium}
                    className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between border-t border-[#E4E4E4]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6B6B6B] mb-2">
                      <span>{getSeriesLabel(artwork.series)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{artwork.year}</span>
                    </div>
                    <h3 className="font-serif italic text-[22px] font-normal text-[#161616] leading-snug mb-1.5">
                      {artwork.title}
                    </h3>
                  </div>
                  <p className="text-xs font-light text-[#6B6B6B] leading-relaxed mt-2">
                    {artwork.medium} · <span className="tabular-nums">{artwork.dimensions}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 03 / CURRICULUM VITAE */}
      <section
        id="curriculum"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-[#E4E4E4]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mb-3">
              03 · Percorso
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#161616] mb-4">
              Curriculum Vitae
            </h2>
            <p className="text-sm font-light leading-relaxed text-[#5A5A5A] max-w-[34ch]">
              Esposizioni, rappresentanza internazionale, pubblicazioni letterarie, formazione e competenze artistiche.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-10">
            {data.cvCategories.map((category) => (
              <div key={category.id}>
                <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#6B6B6B] border-b border-[#E4E4E4] pb-2.5 mb-4">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.entries.map((entry) => (
                    <div
                      key={entry.id}
                      className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-6 text-sm"
                    >
                      <span className="text-[#6B6B6B] tabular-nums font-light">
                        {entry.year}
                      </span>
                      <div>
                        <p className="text-[#161616] font-normal leading-snug">
                          {entry.title}
                        </p>
                        <p className="text-xs text-[#6B6B6B] font-light mt-0.5">
                          {entry.institution}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / CONTATTI & FOOTER */}
      <footer
        id="contatti"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E4E4E4]">
          <div className="md:col-span-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mb-3">
              04 · Studio & Contatti
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#161616] mb-6">
              Informazioni, visite in studio e richieste curatoriali
            </h2>
            <p className="text-sm font-light text-[#5A5A5A] max-w-[46ch] leading-relaxed">
              Per disponibilità delle opere su carta, tirature fotografiche, collaborazioni editoriali o inviti espositivi.
            </p>
          </div>

          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5">
                Sede
              </p>
              <p className="font-serif text-xl text-[#161616]">{data.location}</p>
            </div>

            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5">
                Instagram
              </p>
              <a
                href={`https://instagram.com/${data.instagramHandle.replace(/^@/, '')}`}
                target="_blank"
                rel="noreferrer"
                className="font-serif text-xl text-[#161616] hover:underline underline-offset-4"
              >
                {data.instagramHandle}
              </a>
            </div>

            {data.phone && (
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5">
                  Telefono
                </p>
                <a
                  href={`tel:${data.phone.replace(/\s+/g, '')}`}
                  className="font-serif text-xl text-[#161616] hover:underline underline-offset-4 tabular-nums"
                >
                  {data.phone}
                </a>
              </div>
            )}

            {(data.saatchiArtUrl || data.bookUrl) && (
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5">
                  Piattaforme &amp; Pubblicazioni
                </p>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  {data.saatchiArtUrl && (
                    <a
                      href={data.saatchiArtUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-xl text-[#161616] hover:underline underline-offset-4"
                    >
                      Saatchi Art
                    </a>
                  )}
                  {data.bookUrl && (
                    <a
                      href={data.bookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif italic text-xl text-[#161616] hover:underline underline-offset-4"
                    >
                      {data.bookTitle || 'Libro pubblicato'}
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="sm:col-span-2">
              <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5">
                Posta elettronica
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${data.email}`}
                  className="font-serif text-xl text-[#161616] hover:underline underline-offset-4"
                >
                  {data.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copia indirizzo email"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#E4E4E4] bg-white text-[#161616] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiato</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copia email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6B6B]">
          <p>
            © {data.portfolioYear} {data.artistName} — Tutti i diritti riservati
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenEditor}
              className="hover:text-[#161616] transition-colors cursor-pointer"
            >
              Personalizza portfolio
            </button>
            <button
              type="button"
              onClick={onOpenA4}
              className="hover:text-[#161616] transition-colors cursor-pointer"
            >
              Esporta PDF A4
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
};
