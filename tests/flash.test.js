'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('./helpers/load')();

// A seeded generator, so rounds are repeatable.
function rng(seed = 7) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const cards = (n) => Array.from({ length: n }, (_, i) => ({ id: `g.c${i}`, group: 'g', es: `es${i}`, en: `en${i}`, note: '' }));

test('D3.3 has every word of the textbook page, in four groups', () => {
  const groups = D.flash.groups('D3.3');
  assert.deepEqual(groups.map((g) => [g.id, g.count]), [['casa', 19], ['compras', 15], ['expresiones', 15], ['vida', 14]]);
  const all = D.flash.cards('D3.3');
  assert.equal(all.length, 63);
  assert.equal(new Set(all.map((c) => c.id)).size, all.length, 'card ids are unique');
  for (const c of all) assert.ok(c.es && c.en, c.id);
});

test('D3.3 keeps the stem changes and combined entries the page prints', () => {
  const by = Object.fromEntries(D.flash.cards('D3.3').map((c) => [c.es, c]));
  assert.equal(by.calentar.note, 'e:ie');
  assert.equal(by['freír'].note, 'e:i');
  assert.equal(by.devolver.note, 'o:ue');
  assert.equal(by.soler.note, 'o:ue');
  assert.equal(by['poner/quitar la mesa'].en, 'to set/clear the table');
  assert.equal(by['la tarjeta de crédito/débito'].en, 'credit/debit card');
  assert.equal(by['barato/a'].en, 'inexpensive');
});

test('unticked groups leave the deck', () => {
  const left = D.flash.cards('D3.3', ['casa', 'compras']);
  assert.equal(left.length, 29);
  assert.ok(left.every((c) => c.group === 'expresiones' || c.group === 'vida'));
  assert.deepEqual(D.flash.cards('D3.3', ['casa', 'compras', 'expresiones', 'vida']), []);
  assert.deepEqual(D.flash.cards('D9.9'), []);
});

test('a round ends when every card is known; known cards never come back', () => {
  const r = D.flash.createRound(cards(5), { rng: rng() });
  const seen = new Set();
  while (!r.done()) {
    const c = r.current().card;
    assert.ok(!seen.has(c.id), 'a known card came back');
    seen.add(c.id);
    r.know();
  }
  assert.equal(seen.size, 5);
  assert.deepEqual(r.progress(), { known: 5, total: 5, left: 0, firstTry: 5 });
  assert.equal(r.current(), null);
});

test('otra vez puts the card back three cards later, and it no longer counts as first try', () => {
  const r = D.flash.createRound(cards(6), { rng: rng(3) });
  const first = r.current().card;
  r.again();
  for (let i = 0; i < D.flash.AGAIN_AFTER; i += 1) {
    assert.notEqual(r.current().card.id, first.id);
    r.know();
  }
  assert.equal(r.current().card.id, first.id);
  assert.ok(r.isRetry());
  r.know();
  while (!r.done()) r.know();
  assert.equal(r.progress().firstTry, 5);
  assert.deepEqual(r.missed().map((c) => c.id), [first.id]);
});

test('otra vez near the end of the queue puts the card last', () => {
  const r = D.flash.createRound(cards(2), { rng: rng() });
  const a = r.current().card;
  r.again();
  assert.notEqual(r.current().card.id, a.id);
  r.know();
  assert.equal(r.current().card.id, a.id);
});

test('direction: es and en show that side first; mix shows both', () => {
  for (const dir of ['es', 'en']) {
    const r = D.flash.createRound(cards(10), { rng: rng(), dir });
    while (!r.done()) {
      assert.equal(r.current().front, dir);
      r.know();
    }
  }
  const r = D.flash.createRound(cards(40), { rng: rng(11), dir: 'mix' });
  const fronts = new Set();
  while (!r.done()) {
    fronts.add(r.current().front);
    r.know();
  }
  assert.deepEqual([...fronts].sort(), ['en', 'es']);
});

test('an empty round is done at once', () => {
  const r = D.flash.createRound([], { rng: rng() });
  assert.ok(r.done());
  r.know();
  r.again();
  assert.deepEqual(r.progress(), { known: 0, total: 0, left: 0, firstTry: 0 });
});

test('parseCards rejects a line without an English side', () => {
  assert.throws(() => D.flash.parseCards('g', 'solo español'), /es \| en/);
});
