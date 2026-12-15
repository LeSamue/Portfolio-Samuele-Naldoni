import React from 'react';
import { ArrowLeft, Printer, SlidersHorizontal } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { buildA4Pages } from '../utils/portfolioLogic';
import { ArtworkImage } from './ArtworkImage';

interface A4MonographViewProps {
  data: PortfolioData;
  onBackToGallery: () => void;
  onOpenEditor: () => void;
}

export const A4MonographView: React.FC<A4MonographViewProps> = ({
  data,
  onBackToGallery,
  onOpenEditor,
}) => {
  const pages = buildA4Pages(data);

  return (
    <div className="min-h-screen a4-desk text-[#161616]">
      {/* Non-printing top studio toolbar */}
      <div className="no-print sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#D9D9D9]">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToGallery}
              aria-label="Torna alla Galleria"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 text-xs font-medium text-[#161616] border border-[#D4D4D4] bg-white hover:bg-[#F1F0EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sm:hidden">Galleria</span>
              <span className="hidden sm:inline">Torna alla Galleria</span>
            </button>
            <span className="hidden md:inline text-xs text-[#6B6B6B] tabular-nums whitespace-nowrap">
              Impaginazione A4 · {pages.length} pagine
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenEditor}
              aria-label="Modifica Contenuti"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 text-xs font-medium border border-[#D4D4D4] bg-white text-[#161616] hover:bg-[#F1F0EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sm:hidden">Modifica</span>
              <span className="hidden sm:inline">Modifica Contenuti</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Stampa o Esporta PDF"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs font-medium bg-[#161616] text-white hover:bg-[#2E2E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sm:hidden">PDF</span>
              <span className="hidden sm:inline">Stampa / Esporta PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* A4 Portrait Monograph Sheets */}
      <div className="a4-page-wrapper py-4 print:py-0" data-testid="a4-monograph-pages">
        {pages.map((page) => {
          if (page.kind === 'cover') {
            return (
              <section key={page.pageNumber} className="a4-page a4-cover">
                <div className="flex justify-between text-[8pt] tracking-[0.18em] uppercase text-[#6B6B6B]">
                  <span>Portfolio</span>
                  <span className="tabular-nums">{data.portfolioYear}</span>
                </div>

                <div className="my-auto pb-[15mm]">
                  <div className="font-serif text-[42pt] font-normal tracking-[-0.01em] leading-[1.05] mb-[5mm]">
                    {data.artistName.split(' ').map((part, idx) => (
                      <React.Fragment key={idx}>
                        {part}
                        {idx === 0 && (
                          <>
                            {' '}
                            <br />
                          </>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="w-[24mm] h-[0.75pt] bg-[#161616] my-[8mm]" />
                  <div className="text-[10pt] font-light tracking-[0.16em] uppercase text-[#6B6B6B]">
                    {data.subtitle}
                  </div>
                </div>

                <div className="flex justify-between items-end border-t border-[#E4E4E4] pt-[5mm] text-[8pt] tracking-[0.12em] uppercase text-[#6B6B6B]">
                  <span>{data.location}</span>
                  <span>{data.instagramHandle}</span>
                </div>
              </section>
            );
          }

          if (page.kind === 'statement') {
            return (
              <section key={page.pageNumber} className="a4-page">
                <div className="flex justify-between items-baseline border-b border-[#E4E4E4] pb-[4mm] text-[7.5pt] tracking-[0.14em] uppercase text-[#6B6B6B]">
                  <span>{data.artistName}</span>
                  <span>Poetica &amp; Biografia</span>
                </div>

                <div className="flex-1 flex flex-col justify-center py-[8mm]">
                  <div className="text-[8pt] tracking-[0.18em] uppercase text-[#6B6B6B] mb-[4mm]">
                    00 / Dichiarazione d&apos;intenti
                  </div>
                  <h1 className="font-serif text-[28pt] font-normal leading-[1.15] mb-[7mm]">
                    {data.statementTitle}
                  </h1>
                  {data.statementParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[9.5pt] font-light leading-[1.68] text-[#262626] max-w-[152mm] mb-[4mm] text-justify"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <h2 className="text-[8.5pt] font-medium tracking-[0.16em] uppercase text-[#161616] mt-[7mm] mb-[3mm]">
                    Biografia
                  </h2>
                  {data.biographyParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[9.5pt] font-light leading-[1.68] text-[#262626] max-w-[152mm] mb-[3.5mm] text-justify"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="flex justify-between items-baseline border-t border-[#E4E4E4] pt-[4mm] text-[7.5pt] tracking-[0.1em] text-[#6B6B6B]">
                  <span>Portfolio {data.portfolioYear}</span>
                  <span className="tabular-nums">{page.formattedPage}</span>
                </div>
              </section>
            );
          }

          if (page.kind === 'series-intro') {
            return (
              <section key={page.pageNumber} className="a4-page">
                <div className="flex justify-between items-baseline border-b border-[#E4E4E4] pb-[4mm] text-[7.5pt] tracking-[0.14em] uppercase text-[#6B6B6B]">
                  <span>{data.artistName}</span>
                  <span>{page.series.title}</span>
                </div>

                <div className="flex-1 flex flex-col justify-center py-[10mm]">
                  <div className="text-[8pt] tracking-[0.18em] uppercase text-[#6B6B6B] mb-[4mm]">
                    {page.series.indexLabel} / Serie
                  </div>
                  <h1 className="font-serif text-[28pt] font-normal leading-[1.15] mb-[4mm]">
                    {page.series.title}
                  </h1>
                  <p className="text-[9pt] tracking-[0.12em] uppercase text-[#6B6B6B] font-light mb-[8mm]">
                    {page.series.subtitle}
                  </p>
                  <p className="text-[10pt] font-light leading-[1.7] text-[#262626] max-w-[148mm] text-justify">
                    {page.series.description}
                  </p>

                  <div className="mt-[8mm] border-t border-[#E4E4E4] pt-[5mm] max-w-[148mm]">
                    <div className="text-[7.5pt] tracking-[0.16em] uppercase text-[#6B6B6B] mb-[2.5mm]">
                      Indice delle opere
                    </div>
                    <ul className="list-none text-[9pt] font-light leading-[1.6] text-[#161616]">
                      {page.artworks.map((work, idx) => (
                        <li
                          key={work.id}
                          className="flex items-baseline justify-between gap-4 border-b border-[#E4E4E4]/60 py-[1.2mm]"
                        >
                          <span>
                            <span className="text-[#6B6B6B] tabular-nums mr-2">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span className="font-serif italic text-[11pt]">{work.title}</span>
                          </span>
                          <span className="text-[8pt] text-[#6B6B6B] tabular-nums">
                            {work.year} · {work.dimensions}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex justify-between items-baseline border-t border-[#E4E4E4] pt-[4mm] text-[7.5pt] tracking-[0.1em] text-[#6B6B6B]">
                  <span>Portfolio {data.portfolioYear}</span>
                  <span className="tabular-nums">{page.formattedPage}</span>
                </div>
              </section>
            );
          }

          if (page.kind === 'artwork') {
            return (
              <section key={page.pageNumber} className="a4-page">
                <div className="flex justify-between items-baseline border-b border-[#E4E4E4] pb-[4mm] text-[7.5pt] tracking-[0.14em] uppercase text-[#6B6B6B]">
                  <span>{data.artistName}</span>
                  <span>
                    {page.series.indexLabel} / {page.series.title}
                  </span>
                </div>

                <div className="flex-1 min-h-0 w-full flex items-center justify-center py-[10mm]">
                  <ArtworkImage
                    src={page.artwork.imageUrl}
                    alt={`${page.artwork.title} — ${page.artwork.medium}`}
                    title={page.artwork.title}
                    subtitle={page.artwork.medium}
                    className="max-w-full max-h-full object-contain block"
                  />
                </div>

                <div className="border-t border-[#E4E4E4] pt-[5mm] flex justify-between items-end gap-4">
                  <div className="max-w-[130mm]">
                    <div className="font-serif italic text-[14.5pt] font-medium text-[#161616] mb-[1.5mm]">
                      {page.artwork.title}
                    </div>
                    <div className="text-[8.5pt] font-light text-[#6B6B6B] tracking-[0.02em]">
                      {page.artwork.year} · {page.artwork.medium} · {page.artwork.dimensions}
                    </div>
                  </div>
                  <div className="text-[8pt] tracking-[0.14em] text-[#6B6B6B] tabular-nums">
                    {page.formattedPage}
                  </div>
                </div>
              </section>
            );
          }

          if (page.kind === 'cv') {
            return (
              <section key={page.pageNumber} className="a4-page">
                <div className="flex justify-between items-baseline border-b border-[#E4E4E4] pb-[4mm] text-[7.5pt] tracking-[0.14em] uppercase text-[#6B6B6B]">
                  <span>{data.artistName}</span>
                  <span>Curriculum Vitae</span>
                </div>

                <div className="flex-1 py-[6mm] flex flex-col justify-center gap-[5.5mm]">
                  <div>
                    <div className="text-[8pt] tracking-[0.18em] uppercase text-[#6B6B6B] mb-[2.5mm]">
                      03 / Percorso
                    </div>
                    <h1 className="font-serif text-[26pt] font-normal leading-[1.12]">
                      Curriculum Vitae
                    </h1>
                  </div>

                  {data.cvCategories.map((category) => (
                    <div key={category.id}>
                      <div className="text-[8pt] font-medium tracking-[0.16em] uppercase text-[#6B6B6B] border-b border-[#E4E4E4] pb-[1.5mm] mb-[2.5mm]">
                        {category.title}
                      </div>
                      {category.entries.map((entry) => (
                        <div
                          key={entry.id}
                          className="grid grid-cols-[34mm_1fr] gap-[4mm] text-[8.8pt] font-light leading-[1.5] mb-[2mm]"
                        >
                          <div className="text-[#6B6B6B] tabular-nums">{entry.year}</div>
                          <div>
                            <span className="text-[#161616]">{entry.title}</span>
                            <span className="text-[#6B6B6B]"> — {entry.institution}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-baseline border-t border-[#E4E4E4] pt-[4mm] text-[7.5pt] tracking-[0.1em] text-[#6B6B6B]">
                  <span>Portfolio {data.portfolioYear}</span>
                  <span className="tabular-nums">{page.formattedPage}</span>
                </div>
              </section>
            );
          }

          return (
            <section key={page.pageNumber} className="a4-page">
              <div className="flex justify-between items-baseline border-b border-[#E4E4E4] pb-[4mm] text-[7.5pt] tracking-[0.14em] uppercase text-[#6B6B6B]">
                <span>{data.artistName}</span>
                <span>Contatti</span>
              </div>

              <div className="flex-1 flex flex-col justify-center items-start">
                <div className="text-[8pt] tracking-[0.18em] uppercase text-[#6B6B6B] mb-[4mm]">
                  04 / Studio &amp; Riferimenti
                </div>
                <h1 className="font-serif text-[28pt] font-normal leading-[1.15] mb-[10mm]">
                  Contatti
                </h1>

                <div className="mb-[5.5mm]">
                  <div className="text-[7.5pt] tracking-[0.16em] uppercase text-[#6B6B6B] mb-[1mm]">
                    Sede
                  </div>
                  <div className="font-serif text-[16pt] text-[#161616]">
                    {data.location}
                  </div>
                </div>

                {data.phone && (
                  <div className="mb-[5.5mm]">
                    <div className="text-[7.5pt] tracking-[0.16em] uppercase text-[#6B6B6B] mb-[1mm]">
                      Telefono
                    </div>
                    <div className="font-serif text-[16pt] text-[#161616] tabular-nums">
                      {data.phone}
                    </div>
                  </div>
                )}

                <div className="mb-[5.5mm]">
                  <div className="text-[7.5pt] tracking-[0.16em] uppercase text-[#6B6B6B] mb-[1mm]">
                    Posta elettronica
                  </div>
                  <div className="font-serif text-[16pt] text-[#161616]">
                    {data.email}
                  </div>
                </div>

                <div className="mb-[5.5mm]">
                  <div className="text-[7.5pt] tracking-[0.16em] uppercase text-[#6B6B6B] mb-[1mm]">
                    Instagram
                  </div>
                  <div className="font-serif text-[16pt] text-[#161616]">
                    {data.instagramHandle}
                  </div>
                </div>

                {(data.saatchiArtUrl || data.bookUrl) && (
                  <div className="mb-[5.5mm] pt-[4mm] border-t border-[#E4E4E4] w-full max-w-[140mm]">
                    <div className="text-[7.5pt] tracking-[0.16em] uppercase text-[#6B6B6B] mb-[2mm]">
                      Archivi &amp; Pubblicazioni
                    </div>
                    {data.saatchiArtUrl && (
                      <div className="text-[9.5pt] text-[#161616] mb-[1.5mm]">
                        Saatchi Art — <span className="text-[#6B6B6B]">{data.saatchiArtUrl}</span>
                      </div>
                    )}
                    {data.bookUrl && (
                      <div className="text-[9.5pt] text-[#161616]">
                        <span className="italic">{data.bookTitle || 'Libro pubblicato'}</span> —{' '}
                        <span className="text-[#6B6B6B]">{data.bookUrl}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-between items-baseline border-t border-[#E4E4E4] pt-[4mm] text-[7.5pt] tracking-[0.1em] text-[#6B6B6B]">
                <span>
                  © {data.portfolioYear} {data.artistName}
                </span>
                <span className="tabular-nums">{page.formattedPage}</span>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
