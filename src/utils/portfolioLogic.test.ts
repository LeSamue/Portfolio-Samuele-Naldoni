import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import {
  buildA4Pages,
  filterArtworks,
  getAdjacentArtwork,
  parsePortfolioStorage,
  serializePortfolioStorage,
  validateArtworkInput,
} from './portfolioLogic';

test('filterArtworks returns all or filtered series works', () => {
  const all = filterArtworks(DEFAULT_PORTFOLIO_DATA.artworks, 'tutte');
  assert.equal(all.length, 18);
  assert.ok(all.every((item) => item.year === '2026'));
  assert.ok(all.every((item) => item.dimensions.includes('A4')));

  const paper = filterArtworks(DEFAULT_PORTFOLIO_DATA.artworks, 'carta');
  assert.equal(paper.length, 12);
  assert.ok(paper.every((item) => item.series === 'carta'));

  const photo = filterArtworks(DEFAULT_PORTFOLIO_DATA.artworks, 'fotografia');
  assert.equal(photo.length, 6);
  assert.ok(photo.every((item) => item.series === 'fotografia'));
});

test('getAdjacentArtwork cycles circularly forward and backward', () => {
  const works = DEFAULT_PORTFOLIO_DATA.artworks;
  const first = works[0];
  const last = works[works.length - 1];

  assert.equal(getAdjacentArtwork(works, first.id, 'prev')?.id, last.id);
  assert.equal(getAdjacentArtwork(works, last.id, 'next')?.id, first.id);
  assert.equal(getAdjacentArtwork(works, first.id, 'next')?.id, works[1].id);
  assert.equal(getAdjacentArtwork([], 'missing', 'next'), null);
});

test('buildA4Pages constructs ordered monograph pages with zero-padded page numbers', () => {
  const pages = buildA4Pages(DEFAULT_PORTFOLIO_DATA);
  // Cover (1) + Statement (1) + 2 series intros (2) + 18 artworks + CV (1) + Contacts (1) = 24 pages
  assert.equal(pages.length, 24);
  assert.equal(pages[0].kind, 'cover');
  assert.equal(pages[0].formattedPage, '01');
  assert.equal(pages[1].kind, 'statement');
  assert.equal(pages[2].kind, 'series-intro');
  assert.equal(pages[3].kind, 'artwork');
  assert.equal(pages[22].kind, 'cv');
  assert.equal(pages[23].kind, 'contacts');
  assert.equal(pages[23].formattedPage, '24');
});

test('validateArtworkInput rejects missing required fields and accepts valid input', () => {
  const invalid = validateArtworkInput({
    title: '  ',
    year: '2026',
    medium: 'Inchiostro',
    dimensions: '21 × 29,7 cm (A4)',
    series: 'carta',
    imageUrl: '/img.jpg',
  });
  assert.equal(invalid.valid, false);

  const valid = validateArtworkInput({
    title: 'Studio sulla luce',
    year: '2026',
    medium: 'Inchiostro su cotone',
    dimensions: '21 × 29,7 cm (A4)',
    series: 'carta',
    imageUrl: '/img.jpg',
  });
  assert.equal(valid.valid, true);
});

test('parsePortfolioStorage safely restores serialized data and falls back on corrupt JSON', () => {
  const modified = {
    ...DEFAULT_PORTFOLIO_DATA,
    portfolioYear: '2027',
  };
  const raw = serializePortfolioStorage(modified);
  const restored = parsePortfolioStorage(raw, DEFAULT_PORTFOLIO_DATA);
  assert.equal(restored.portfolioYear, '2027');

  const recovered = parsePortfolioStorage('{bad json', DEFAULT_PORTFOLIO_DATA);
  assert.equal(recovered.portfolioYear, '2026');
  assert.equal(recovered.artworks.length, 18);
});

test('portfolio profile contains authentic exhibitions/book/contacts without excluded jobs', () => {
  const serialized = JSON.stringify(DEFAULT_PORTFOLIO_DATA).toLowerCase();
  assert.ok(serialized.includes('il muro sottile'));
  assert.ok(serialized.includes('saatchi art'));
  assert.ok(serialized.includes('mostra della misericordia'));
  assert.ok(serialized.includes('mu.ve'));
  assert.ok(serialized.includes('curatrice artistica'));
  assert.ok(serialized.includes('samuele.naldoni@icloud.com'));

  const shows = DEFAULT_PORTFOLIO_DATA.cvCategories.find((c) => c.id === 'mostre')?.entries ?? [];
  const muve = shows.find((e) => e.title.includes('MU.VE'));
  const misericordia = shows.find((e) => e.title.includes('Misericordia'));
  assert.equal(muve?.year, '2026');
  assert.equal(misericordia?.year, '2026');

  assert.equal(serialized.includes('cameriere'), false);
  assert.equal(serialized.includes('casa di riposo'), false);
  assert.equal(serialized.includes('volontariato'), false);
});
