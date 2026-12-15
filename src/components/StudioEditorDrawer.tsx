import React, { useState } from 'react';
import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { Artwork, PortfolioData, SeriesId } from '../types/portfolio';
import { validateArtworkInput } from '../utils/portfolioLogic';

interface StudioEditorDrawerProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onUpdateData: (updater: (prev: PortfolioData) => PortfolioData) => void;
  onResetDefaults: () => void;
}

type EditorTab = 'opere' | 'testi' | 'cv';

export const StudioEditorDrawer: React.FC<StudioEditorDrawerProps> = ({
  open,
  data,
  onClose,
  onUpdateData,
  onResetDefaults,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('opere');
  const [newTitle, setNewTitle] = useState('');
  const [newYear, setNewYear] = useState('2026');
  const [newSeries, setNewSeries] = useState<SeriesId>('carta');
  const [newMedium, setNewMedium] = useState('');
  const [newDimensions, setNewDimensions] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newNote, setNewNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [cvCategoryId, setCvCategoryId] = useState(
    data.cvCategories[0]?.id ?? 'mostre'
  );
  const [cvYear, setCvYear] = useState('2026');
  const [cvTitle, setCvTitle] = useState('');
  const [cvInstitution, setCvInstitution] = useState('');
  const [cvError, setCvError] = useState<string | null>(null);

  if (!open) {
    return null;
  }

  const handleImageFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    onLoaded: (dataUrl: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddArtwork = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateArtworkInput({
      title: newTitle,
      year: newYear,
      medium: newMedium,
      dimensions: newDimensions,
      series: newSeries,
      imageUrl: newImageUrl,
      curatorialNote: newNote,
    });

    if (!validation.valid) {
      setFormError(validation.error ?? 'Controlla i campi dell’opera.');
      return;
    }

    const created: Artwork = {
      id: `opera-${Date.now()}`,
      accessionNumber: `SN-${newYear.trim()}-${String(data.artworks.length + 1).padStart(2, '0')}`,
      series: newSeries,
      title: newTitle.trim(),
      year: newYear.trim(),
      medium: newMedium.trim(),
      dimensions: newDimensions.trim(),
      imageUrl: newImageUrl.trim(),
      curatorialNote: newNote.trim(),
    };

    onUpdateData((prev) => ({
      ...prev,
      artworks: [created, ...prev.artworks],
    }));

    setNewTitle('');
    setNewMedium('');
    setNewDimensions('');
    setNewImageUrl('');
    setNewNote('');
    setFormError(null);
  };

  const handleUpdateArtworkField = (
    artworkId: string,
    field: keyof Artwork,
    value: string
  ) => {
    onUpdateData((prev) => ({
      ...prev,
      artworks: prev.artworks.map((item) =>
        item.id === artworkId ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleDeleteArtwork = (artworkId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      artworks: prev.artworks.filter((item) => item.id !== artworkId),
    }));
  };

  const handleAddCvEntry = (event: React.FormEvent) => {
    event.preventDefault();
    if (!cvYear.trim() || !cvTitle.trim() || !cvInstitution.trim()) {
      setCvError('Compila anno, titolo e sede/istituzione.');
      return;
    }
    onUpdateData((prev) => ({
      ...prev,
      cvCategories: prev.cvCategories.map((cat) =>
        cat.id === cvCategoryId
          ? {
              ...cat,
              entries: [
                {
                  id: `cv-${Date.now()}`,
                  year: cvYear.trim(),
                  title: cvTitle.trim(),
                  institution: cvInstitution.trim(),
                },
                ...cat.entries,
              ],
            }
          : cat
      ),
    }));
    setCvTitle('');
    setCvInstitution('');
    setCvError(null);
  };

  const handleDeleteCvEntry = (categoryId: string, entryId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      cvCategories: prev.cvCategories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              entries: cat.entries.filter((entry) => entry.id !== entryId),
            }
          : cat
      ),
    }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalizza contenuti del portfolio"
      className="fixed inset-0 z-50 flex justify-end bg-black/40 no-print"
      data-testid="studio-editor-drawer"
    >
      <div className="w-full max-w-xl bg-white h-full flex flex-col border-l border-[#E4E4E4] shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E4E4E4] flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#6B6B6B]">
              Archivio &amp; Impaginazione
            </p>
            <h2 className="font-serif text-2xl text-[#161616]">
              Personalizza Portfolio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi pannello modifica"
            className="p-2 text-[#161616] hover:bg-[#F3F2EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Sezioni modificabili"
          className="px-6 pt-3 pb-0 border-b border-[#E4E4E4] flex items-center gap-6 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'opere'}
            onClick={() => setActiveTab('opere')}
            className={`pb-3 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === 'opere'
                ? 'border-[#161616] text-[#161616]'
                : 'border-transparent text-[#6B6B6B] hover:text-[#161616]'
            }`}
          >
            Opere ({data.artworks.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'testi'}
            onClick={() => setActiveTab('testi')}
            className={`pb-3 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === 'testi'
                ? 'border-[#161616] text-[#161616]'
                : 'border-transparent text-[#6B6B6B] hover:text-[#161616]'
            }`}
          >
            Statement &amp; Contatti
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cv'}
            onClick={() => setActiveTab('cv')}
            className={`pb-3 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
              activeTab === 'cv'
                ? 'border-[#161616] text-[#161616]'
                : 'border-transparent text-[#6B6B6B] hover:text-[#161616]'
            }`}
          >
            Curriculum
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {activeTab === 'opere' && (
            <>
              {/* Add new artwork */}
              <form
                onSubmit={handleAddArtwork}
                className="p-5 bg-[#F8F7F4] border border-[#E4E4E4] space-y-4"
              >
                <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#161616]">
                  Aggiungi nuova opera
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="new-work-title"
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Titolo opera
                    </label>
                    <input
                      id="new-work-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="es. Studio sull’ombra II"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="new-work-series"
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Serie
                    </label>
                    <select
                      id="new-work-series"
                      value={newSeries}
                      onChange={(e) => setNewSeries(e.target.value as SeriesId)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                    >
                      <option value="carta">Opere su carta</option>
                      <option value="fotografia">Ricerca fotografica</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="new-work-year"
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Anno
                    </label>
                    <input
                      id="new-work-year"
                      type="text"
                      value={newYear}
                      onChange={(e) => setNewYear(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="new-work-dimensions"
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Dimensioni
                    </label>
                    <input
                      id="new-work-dimensions"
                      type="text"
                      value={newDimensions}
                      onChange={(e) => setNewDimensions(e.target.value)}
                      placeholder="es. 21 × 29,7 cm (A4)"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="new-work-medium"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Tecnica e supporto
                  </label>
                  <input
                    id="new-work-medium"
                    type="text"
                    value={newMedium}
                    onChange={(e) => setNewMedium(e.target.value)}
                    placeholder="es. Inchiostro sumi e acquerello su carta di cotone"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-work-file"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Immagine dell’opera (carica file dal dispositivo o incolla URL)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label className="inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium bg-white border border-[#D8D8D8] hover:border-[#161616] cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Carica file</span>
                      <input
                        id="new-work-file"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          handleImageFileChange(e, (url) => setNewImageUrl(url))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      aria-label="URL immagine opera"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="oppure URL immagine..."
                      className="flex-1 px-3 py-2 text-xs bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="new-work-note"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Nota curatoriale (opzionale)
                  </label>
                  <textarea
                    id="new-work-note"
                    rows={2}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8] focus:outline-none focus:border-[#161616]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#9A3412]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#161616] text-white hover:bg-[#2E2E2E] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aggiungi al catalogo</span>
                </button>
              </form>

              {/* Existing artworks list */}
              <div className="space-y-4">
                <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B]">
                  Opere in archivio
                </h3>
                {data.artworks.map((work) => (
                  <div
                    key={work.id}
                    className="p-4 border border-[#E4E4E4] bg-white space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <label
                          htmlFor={`title-${work.id}`}
                          className="block text-[11px] uppercase tracking-wider text-[#6B6B6B] mb-1"
                        >
                          Titolo
                        </label>
                        <input
                          id={`title-${work.id}`}
                          type="text"
                          value={work.title}
                          onChange={(e) =>
                            handleUpdateArtworkField(work.id, 'title', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-sm border border-[#E4E4E4] focus:outline-none focus:border-[#161616]"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteArtwork(work.id)}
                        aria-label={`Elimina opera ${work.title}`}
                        className="mt-5 p-2 text-[#6B6B6B] hover:text-[#9A3412] hover:bg-[#F8F7F4] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label
                          htmlFor={`year-${work.id}`}
                          className="block text-[11px] text-[#6B6B6B] mb-1"
                        >
                          Anno
                        </label>
                        <input
                          id={`year-${work.id}`}
                          type="text"
                          value={work.year}
                          onChange={(e) =>
                            handleUpdateArtworkField(work.id, 'year', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-[#E4E4E4]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`dim-${work.id}`}
                          className="block text-[11px] text-[#6B6B6B] mb-1"
                        >
                          Dimensioni
                        </label>
                        <input
                          id={`dim-${work.id}`}
                          type="text"
                          value={work.dimensions}
                          onChange={(e) =>
                            handleUpdateArtworkField(work.id, 'dimensions', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-[#E4E4E4]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`med-${work.id}`}
                        className="block text-[11px] text-[#6B6B6B] mb-1"
                      >
                        Tecnica
                      </label>
                      <input
                        id={`med-${work.id}`}
                        type="text"
                        value={work.medium}
                        onChange={(e) =>
                          handleUpdateArtworkField(work.id, 'medium', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs border border-[#E4E4E4]"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <label className="inline-flex items-center gap-1.5 text-xs text-[#161616] underline underline-offset-4 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sostituisci immagine</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) =>
                            handleImageFileChange(e, (url) =>
                              handleUpdateArtworkField(work.id, 'imageUrl', url)
                            )
                          }
                        />
                      </label>
                      <span className="text-[11px] text-[#6B6B6B] tabular-nums">
                        {work.accessionNumber}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'testi' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-artist-name"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Nome Artista
                  </label>
                  <input
                    id="edit-artist-name"
                    type="text"
                    value={data.artistName}
                    onChange={(e) =>
                      onUpdateData((prev) => ({ ...prev, artistName: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-portfolio-year"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Anno Portfolio
                  </label>
                  <input
                    id="edit-portfolio-year"
                    type="text"
                    value={data.portfolioYear}
                    onChange={(e) =>
                      onUpdateData((prev) => ({ ...prev, portfolioYear: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-subtitle"
                  className="block text-xs text-[#5A5A5A] mb-1"
                >
                  Sottotitolo copertina
                </label>
                <input
                  id="edit-subtitle"
                  type="text"
                  value={data.subtitle}
                  onChange={(e) =>
                    onUpdateData((prev) => ({ ...prev, subtitle: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-location"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Sede
                  </label>
                  <input
                    id="edit-location"
                    type="text"
                    value={data.location}
                    onChange={(e) =>
                      onUpdateData((prev) => ({ ...prev, location: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-instagram"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Instagram
                  </label>
                  <input
                    id="edit-instagram"
                    type="text"
                    value={data.instagramHandle}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        instagramHandle: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-email"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="edit-email"
                    type="email"
                    value={data.email}
                    onChange={(e) =>
                      onUpdateData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-phone"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Telefono
                  </label>
                  <input
                    id="edit-phone"
                    type="text"
                    value={data.phone ?? ''}
                    onChange={(e) =>
                      onUpdateData((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D8D8D8]"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E4E4E4]">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B]">
                  Paragrafi Artist Statement
                </p>
                {data.statementParagraphs.map((paragraph, index) => (
                  <div key={index}>
                    <label
                      htmlFor={`statement-p-${index}`}
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Paragrafo {index + 1}
                    </label>
                    <textarea
                      id={`statement-p-${index}`}
                      rows={4}
                      value={paragraph}
                      onChange={(e) => {
                        const value = e.target.value;
                        onUpdateData((prev) => ({
                          ...prev,
                          statementParagraphs: prev.statementParagraphs.map((p, i) =>
                            i === index ? value : p
                          ),
                        }));
                      }}
                      className="w-full px-3 py-2 text-sm leading-relaxed border border-[#D8D8D8]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cv' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCvEntry}
                className="p-5 bg-[#F8F7F4] border border-[#E4E4E4] space-y-3"
              >
                <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-[#161616]">
                  Aggiungi voce al Curriculum
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="cv-cat-select"
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Sezione
                    </label>
                    <select
                      id="cv-cat-select"
                      value={cvCategoryId}
                      onChange={(e) => setCvCategoryId(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8]"
                    >
                      {data.cvCategories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="cv-year-input"
                      className="block text-xs text-[#5A5A5A] mb-1"
                    >
                      Anno
                    </label>
                    <input
                      id="cv-year-input"
                      type="text"
                      value={cvYear}
                      onChange={(e) => setCvYear(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="cv-title-input"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Mostra / Titolo / Pubblicazione
                  </label>
                  <input
                    id="cv-title-input"
                    type="text"
                    value={cvTitle}
                    onChange={(e) => setCvTitle(e.target.value)}
                    placeholder="es. Tracce sul confine (collettiva)"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cv-inst-input"
                    className="block text-xs text-[#5A5A5A] mb-1"
                  >
                    Spazio / Istituzione / Città
                  </label>
                  <input
                    id="cv-inst-input"
                    type="text"
                    value={cvInstitution}
                    onChange={(e) => setCvInstitution(e.target.value)}
                    placeholder="es. Galleria Comunale, Faenza"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D8D8D8]"
                  />
                </div>
                {cvError && (
                  <p role="alert" className="text-xs text-[#9A3412]">
                    {cvError}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#161616] text-white cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aggiungi voce</span>
                </button>
              </form>

              <div className="space-y-5">
                {data.cvCategories.map((cat) => (
                  <div key={cat.id} className="space-y-2">
                    <h4 className="text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B] border-b border-[#E4E4E4] pb-1.5">
                      {cat.title}
                    </h4>
                    {cat.entries.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex items-start justify-between gap-3 py-2 border-b border-[#E4E4E4]/60 text-xs"
                      >
                        <div>
                          <span className="text-[#6B6B6B] tabular-nums mr-2">
                            {entry.year}
                          </span>
                          <span className="text-[#161616] font-medium">
                            {entry.title}
                          </span>
                          <p className="text-[#6B6B6B] mt-0.5">{entry.institution}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteCvEntry(cat.id, entry.id)}
                          aria-label={`Rimuovi voce ${entry.title}`}
                          className="p-1.5 text-[#6B6B6B] hover:text-[#9A3412] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E4E4E4] bg-[#F8F7F4] flex items-center justify-between gap-3 shrink-0">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#9A3412]">Confermi il ripristino?</span>
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 text-xs font-medium bg-[#9A3412] text-white cursor-pointer"
              >
                Ripristina
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 text-xs text-[#5A5A5A] cursor-pointer"
              >
                Annulla
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-[#6B6B6B] hover:text-[#161616] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ripristina predefiniti</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-[#161616] text-white hover:bg-[#2E2E2E] transition-colors cursor-pointer"
          >
            Fine
          </button>
        </div>
      </div>
    </div>
  );
};
