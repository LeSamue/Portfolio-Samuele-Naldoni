import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SeriesFilter } from '../types/portfolio';

interface TopBarProps {
  artistName: string;
  onSelectSection: (sectionId: string, filter?: SeriesFilter) => void;
  onOpenA4: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  artistName,
  onSelectSection,
  onOpenA4,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string, filter?: SeriesFilter) => {
    setMobileMenuOpen(false);
    onSelectSection(sectionId, filter);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E4E4E4] no-print">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#copertina"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('copertina');
          }}
          className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-[#161616] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
        >
          {artistName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-6 text-[13px] font-normal text-[#6B6B6B]"
        >
          <button
            type="button"
            onClick={() => handleNavClick('poetica')}
            className="hover:text-[#161616] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#161616] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
          >
            Poetica
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalogo', 'carta')}
            className="hover:text-[#161616] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#161616] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
          >
            Opere su carta
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalogo', 'fotografia')}
            className="hover:text-[#161616] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#161616] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
          >
            Fotografia
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('curriculum')}
            className="hover:text-[#161616] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#161616] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
          >
            Curriculum
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contatti')}
            className="hover:text-[#161616] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#161616] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
          >
            Contatti
          </button>
        </nav>

        {/* Zone 3: 1 primary action + responsive menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenA4}
            className="px-4 py-2 text-xs font-medium tracking-wide bg-[#161616] text-white hover:bg-[#2E2E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
          >
            Vista A4 / PDF
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 text-[#161616] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigazione mobile"
          className="md:hidden border-t border-[#E4E4E4] bg-[#F8F7F4] px-5 py-4 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNavClick('poetica')}
            className="text-left py-2.5 text-sm text-[#161616] border-b border-[#E4E4E4]/70"
          >
            Poetica
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalogo', 'carta')}
            className="text-left py-2.5 text-sm text-[#161616] border-b border-[#E4E4E4]/70"
          >
            Opere su carta
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('catalogo', 'fotografia')}
            className="text-left py-2.5 text-sm text-[#161616] border-b border-[#E4E4E4]/70"
          >
            Fotografia
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('curriculum')}
            className="text-left py-2.5 text-sm text-[#161616] border-b border-[#E4E4E4]/70"
          >
            Curriculum
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contatti')}
            className="text-left py-2.5 text-sm text-[#161616]"
          >
            Contatti
          </button>
        </nav>
      )}
    </header>
  );
};
