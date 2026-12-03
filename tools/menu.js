'use strict';
// Writes the mode tabs and every settings menu of the rail into index.html as plain HTML, from the verb,
// tense and lesson data. The page then carries all of its menus and drop-downs itself; js/ui/app.js only
// wires them up, shows the ones the current mode needs and fills in the live counts.
//
//   npm run menu          rewrite index.html
//   (tests/menu.test.js fails when index.html is out of date with the data)

const fs = require('node:fs');
const path = require('node:path');
const load = require('../tests/helpers/load');

const FILE = path.join(load.ROOT, 'index.html');
const REGIONS = ['tabs', 'rail'];

const BOOK_NAMES = { all: 'all', D1: 'Descubre 1', D2: 'Descubre 2', D3: 'Descubre 3' };

// Every name the menus show is English (js/core/en.js). Names with no English are collected, and a test fails on them.
let D = null;
const missing = new Set();
function t(s) {
  if (!D.en.has(s)) missing.add(s);
  return D.en(s);
}
// Examples are mostly Spanish on purpose (hablar → hablo); the few that describe something are translated.
const ex = (s) => (s == null ? s : D.en(s));
const PANELS = { lectura: 'read', tarjetas: 'flash' };
const BOOK_TITLES = { D1: 'Descubre 1', D2: 'Descubre 2', D3: 'Descubre 3' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attrs = (a) =>
  Object.entries(a)
    .filter(([, v]) => v != null && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`))
    .join('');

// One row of the rail: a real input, a drawn box, the name, an optional example and a slot for the count.
function opt({ type = 'checkbox', name, value, label, example, data = {} }) {
  const input = `<input class="opt-input"${attrs({ type, name, value, ...data })}>`;
  const box = `<span class="${type === 'radio' ? 'opt-box opt-radio' : 'opt-box'}" aria-hidden="true"></span>`;
  const ex = example ? `<span class="opt-ex">${esc(example)}</span>` : '';
  return `<label class="opt">${input}${box}<span class="opt-name">${esc(label)}</span>${ex}<span class="opt-count"></span></label>`;
}

function select(id, label, lessons, first) {
  const out = [`<label class="pick" for="${id}">`, `  <span class="group-h">${esc(t(label))}</span>`, '  <span class="pick-box">', `    <select class="pick-select" id="${id}">`];
  if (first) out.push(`      <option value="${esc(first.value)}">${esc(t(first.label))}</option>`);
  for (const book of ['D1', 'D2', 'D3']) {
    const inBook = lessons.filter((l) => l.book === book);
    if (!inBook.length) continue;
    out.push(`      <optgroup label="${BOOK_TITLES[book]}">`);
    for (const l of inBook) out.push(`        <option value="${l.id}">${esc(`${l.id.slice(1)} · ${t(l.title)}`)}</option>`);
    out.push('      </optgroup>');
  }
  out.push('    </select>', '  </span>', '</label>');
  return out;
}

function fieldset(title, rows, attr = {}) {
  return [`<fieldset class="group"${attrs(attr)}>`, `  <legend class="group-h">${esc(title)}</legend>`, ...rows.map((r) => `  ${r}`), '</fieldset>'];
}

const indent = (lines, n) => lines.map((l) => (l ? ' '.repeat(n) + l : l));

function tabs(D) {
  return D.MODES.map(
    (m) => `<button class="mode" id="tab-${m.id}" type="button" role="tab" data-mode="${m.id}" aria-controls="${PANELS[m.id] || 'stage'}" aria-selected="false" tabindex="-1">${esc(t(m.name))}</button>`,
  );
}

function conjugarRail(D) {
  const out = ['<div class="rail" id="rail-conjugar" data-rail="conjugar">'];

  const hablar = D.conjugate('hablar');
  const tenseRows = [];
  for (const group of D.TENSE_GROUPS) {
    const list = D.tenses.all().filter((t) => t.group === group);
    if (!list.length) continue;
    tenseRows.push('<div class="type-group">', `  <p class="type-group-name">${esc(t(group))}</p>`);
    for (const x of list) tenseRows.push(`  ${opt({ name: 'tense', value: x.id, label: t(x.name), example: `hablar → ${hablar[x.id][0]}` })}`);
    tenseRows.push('</div>');
  }
  out.push(...indent(fieldset(t('tiempo'), tenseRows, { id: 'tenses' }), 2));

  const seg = ['<div class="seg">'];
  for (const book of D.BOOKS) {
    seg.push(`  <label class="seg-opt"><input class="opt-input" type="radio" name="book" value="${book}"><span>${BOOK_NAMES[book]}</span><span class="seg-n"></span></label>`);
  }
  seg.push('</div>');
  out.push(...indent(fieldset(t('libro'), seg, { id: 'book' }), 2));

  // One verb-type menu per tense, each with its own types: tuve and dije sort verbs in the pretérito, not pienso.
  // The app shows the menus of the ticked tenses; the present's is the one showing before it runs.
  out.push('  <div class="tense-types" id="types">');
  for (const x of D.tenses.all()) {
    const rows = [
      '<div class="types-top">',
      `  <label class="all"><input class="opt-input" type="checkbox" value="" data-tense="${x.id}"><span>${t('todos')}</span><span class="all-n"></span></label>`,
      '</div>',
    ];
    for (const group of x.types) {
      rows.push('<div class="type-group">', `  <p class="type-group-name">${esc(t(group.name))}</p>`);
      for (const item of group.items) rows.push(`  ${opt({ name: 'type', value: item.id, label: t(item.name), example: ex(item.example), data: { 'data-tense': x.id } })}`);
      rows.push('</div>');
    }
    out.push(...indent(fieldset(`${t('tipo')} · ${t(x.name)}`, rows, { 'data-tense': x.id, hidden: x.id !== 'present' }), 4));
  }
  out.push('  </div>');
  out.push('</div>');
  return out;
}

function leccionRail(D) {
  const all = D.lessons.list();
  const out = ['<div class="rail" id="rail-leccion" data-rail="leccion" hidden>'];
  out.push(...indent(select('lesson', 'lección', all), 2));
  for (const l of all) {
    out.push(`  <div class="lesson-filters" data-lesson="${l.id}" hidden>`);
    for (const group of D.lessons.filters(l.id)) {
      const rows = group.items.map((f) => opt({ value: f.id, label: t(f.name), example: ex(f.example), data: { 'data-key': l.id } }));
      out.push(...indent(fieldset(t(group.name), rows), 4));
    }
    out.push('  </div>');
  }
  out.push('</div>');
  return out;
}

function generalRail(D) {
  const all = D.lessons.list();
  const out = ['<div class="rail" id="rail-general" data-rail="general" hidden>'];
  out.push(...indent(select('upto', 'hasta', all), 2));
  out.push(...indent(select('focus', 'foco', all, { value: '', label: 'ninguno · todo igual' }), 2));
  const rows = D.lessons.GENERAL_FILTERS.map((f) => opt({ value: f.id, label: t(f.name), example: ex(f.example), data: { 'data-key': 'general' } }));
  out.push(...indent(fieldset(t('ejercicio'), rows), 2));
  out.push('</div>');
  return out;
}

// Stories, by lesson. A story with verb blanks also offers its fill-in; the app shows that choice only for such a story.
function lecturaRail(D) {
  const out = ['<div class="rail" id="rail-lectura" data-rail="lectura" hidden>'];
  const seg = ['<div class="seg seg-2">'];
  for (const a of D.lessons.READ_ACTIVITIES) {
    seg.push(`  <label class="seg-opt"><input class="opt-input" type="radio" name="read-activity" value="${a.id}"><span>${esc(t(a.name))}</span></label>`);
  }
  seg.push('</div>');
  out.push(...indent(fieldset(t('actividad'), seg, { id: 'read-activity', hidden: true }), 2));
  for (const l of D.lessons.list()) {
    const list = D.lessons.readings().filter((r) => r.lesson === l.id);
    if (!list.length) continue;
    const rows = list.map((r) => opt({ type: 'radio', name: 'reading', value: r.id, label: r.title, example: r.blanks ? `${t(r.tag)} · ${t('completa los verbos').toLowerCase()}` : t(r.tag) }));
    out.push(...indent(fieldset(`${t('lección')} ${l.id.slice(1)} · ${t(l.title)}`, rows), 2));
  }
  out.push('</div>');
  return out;
}

const DIR_NAMES = { es: 'es → en', en: 'en → es', mix: 'mezcla' };

// Flashcards: the deck, which side shows first, and one box per vocabulary group.
function tarjetasRail(D) {
  const decks = D.flash.list();
  const out = ['<div class="rail" id="rail-tarjetas" data-rail="tarjetas" hidden>'];
  out.push(...indent(select('deck', 'tarjetas', decks.map((d) => ({ id: d.lesson, title: d.title, book: d.lesson.split('.')[0] }))), 2));
  const seg = ['<div class="seg seg-3">'];
  for (const dir of D.flash.DIRS) {
    seg.push(`  <label class="seg-opt"><input class="opt-input" type="radio" name="flash-dir" value="${dir}"><span>${esc(t(DIR_NAMES[dir]))}</span></label>`);
  }
  seg.push('</div>');
  out.push(...indent(fieldset(t('primero'), seg, { id: 'flash-dir' }), 2));
  for (const d of decks) {
    out.push(`  <div class="lesson-filters flash-groups" data-deck="${d.lesson}" hidden>`);
    const rows = D.flash.groups(d.lesson).map((g) => opt({ value: g.id, label: t(g.name), example: ex(g.example), data: { 'data-key': `flash:${d.lesson}` } }));
    out.push(...indent(fieldset(t('grupos'), rows), 4));
    out.push('  </div>');
  }
  out.push('</div>');
  return out;
}

function render(data) {
  D = data;
  missing.clear();
  const out = {
    tabs: indent(tabs(D), 10),
    rail: indent([...conjugarRail(D), ...leccionRail(D), ...generalRail(D), ...lecturaRail(D), ...tarjetasRail(D)], 6),
  };
  out.missing = Array.from(missing);
  return out;
}

// Replaces what sits between <!-- menu:name --> and <!-- /menu:name --> with the generated lines.
function apply(html, D) {
  const parts = render(D);
  let out = html;
  for (const name of REGIONS) {
    const re = new RegExp(`(<!-- menu:${name} [^>]*-->)[\\s\\S]*?(\\n[ ]*<!-- /menu:${name} -->)`);
    if (!re.test(out)) throw new Error(`index.html has no menu:${name} region`);
    out = out.replace(re, (m, open, close) => `${open}\n${parts[name].join('\n')}${close}`);
  }
  return out;
}

module.exports = { render, apply, FILE };

if (require.main === module) {
  const D = load();
  const before = fs.readFileSync(FILE, 'utf8');
  const after = apply(before, D);
  if (after === before) console.log('index.html menus already up to date');
  else {
    fs.writeFileSync(FILE, after);
    console.log('index.html menus rewritten');
  }
}
