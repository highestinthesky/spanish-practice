(function (root) {
  'use strict';
  const D = (root.Drill = root.Drill || {});

  // Flashcards: decks of vocabulary cards (one per lesson), and a round that keeps showing the cards
  // the student does not know yet until every one is known.

  const AGAIN_AFTER = 3;
  const DIRS = ['es', 'en', 'mix'];
  const decks = [];

  const slug = (s) =>
    s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // One line per card: "spanish | english" or "spanish | english | note" (note: a stem change such as e:ie).
  function parseCards(group, text) {
    return text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [es, en, note] = line.split('|').map((s) => s.trim());
        if (!es || !en) throw new Error(`flash card needs "es | en": ${line}`);
        return { id: `${group}.${slug(es)}`, group, es, en, note: note || '' };
      });
  }

  function add({ lesson, title, groups }) {
    if (decks.some((d) => d.lesson === lesson)) throw new Error(`flash deck ${lesson} added twice`);
    decks.push({
      lesson,
      title,
      groups: groups.map((g) => ({ id: g.id, name: g.name, example: g.example, cards: parseCards(g.id, g.text) })),
    });
  }

  const get = (lesson) => decks.find((d) => d.lesson === lesson) || null;

  function cards(lesson, off = []) {
    const deck = get(lesson);
    if (!deck) return [];
    return deck.groups.filter((g) => !off.includes(g.id)).flatMap((g) => g.cards);
  }

  function shuffle(list, rng) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // A round over the given cards. know() takes the card out; again() puts it back AGAIN_AFTER cards later.
  // Each card keeps the side it is shown on for the whole round ('es' shows the Spanish first).
  function createRound(list, { rng = Math.random, dir = 'es' } = {}) {
    const queue = shuffle(list, rng).map((card) => ({ card, front: dir === 'mix' ? (rng() < 0.5 ? 'es' : 'en') : dir }));
    const total = queue.length;
    const missed = new Set();
    let known = 0;
    let firstTry = 0;

    const current = () => queue[0] || null;

    function know() {
      const c = queue.shift();
      if (!c) return;
      known += 1;
      if (!missed.has(c.card.id)) firstTry += 1;
    }

    function again() {
      const c = queue.shift();
      if (!c) return;
      missed.add(c.card.id);
      queue.splice(Math.min(AGAIN_AFTER, queue.length), 0, c);
    }

    return {
      current,
      know,
      again,
      done: () => queue.length === 0,
      progress: () => ({ known, total, left: queue.length, firstTry }),
      missed: () => list.filter((card) => missed.has(card.id)),
      isRetry: () => Boolean(queue[0] && missed.has(queue[0].card.id)),
    };
  }

  D.flash = {
    AGAIN_AFTER,
    DIRS,
    add,
    get,
    list: () => decks.map((d) => ({ lesson: d.lesson, title: d.title })),
    groups: (lesson) => (get(lesson) ? get(lesson).groups.map(({ id, name, example, cards: c }) => ({ id, name, example, count: c.length })) : []),
    cards,
    createRound,
    parseCards,
  };
})(typeof window !== 'undefined' ? window : globalThis);
