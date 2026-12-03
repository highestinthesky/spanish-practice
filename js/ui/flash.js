(function (root) {
  'use strict';
  const D = (root.Drill = root.Drill || {});

  const RING_R = 42;
  const MILESTONE = 5;

  function node(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  // The tarjetas view: one card at a time. Tap (or Space / Enter) turns it over; then "otra vez" puts it
  // back a few cards later and "lo sé" takes it out of the round, until every card is known.
  function createFlash({ host, motion, store, announce, onAnswer, onScores }) {
    const G = root.gsap || null;
    let deck = null;
    let round = null;
    let flipped = false;
    let busy = false;
    let parts = {};
    let seen = 0;
    let knownFirst = 0;
    let streak = 0;
    let best = 0;

    const settings = () => store.state().settings;
    const offFor = (lesson) => (settings().ex || {})[`flash:${lesson}`] || [];
    const scores = () => settings().scores || {};
    const scoreKey = (lesson) => `flash:${lesson}`;

    function deckId() {
      const id = settings().flashDeck;
      return D.flash.get(id) ? id : D.flash.list()[0].lesson;
    }

    const size = () => D.flash.cards(deckId(), offFor(deckId())).length;

    function head() {
      const h = node('header', 'read-head flash-head');
      h.append(node('span', 'read-tag', `${deck.lesson.slice(1)} · flashcards`), node('h1', 'read-title', deck.title));
      return h;
    }

    // Start a round over the chosen groups, or over just the given cards (the ones missed last time).
    function mount(only) {
      deck = D.flash.get(deckId());
      const cards = only || D.flash.cards(deck.lesson, offFor(deck.lesson));
      round = D.flash.createRound(cards, { dir: settings().flashDir });
      parts = { head: head() };
      if (!cards.length) {
        const box = node('div', 'qcard flash-empty');
        box.append(node('p', 'qkind', 'flashcards'), node('h2', 'qtext', 'Pick at least one topic.'));
        host.replaceChildren(parts.head, box);
        return;
      }
      const top = node('div', 'flash-top');
      const bar = node('div', 'flash-bar');
      bar.setAttribute('aria-hidden', 'true');
      const fill = node('span', 'flash-fill');
      bar.appendChild(fill);
      const n = node('span', 'quiz-n flash-n');
      const shuffle = node('button', 'flash-shuffle', 'shuffle');
      shuffle.type = 'button';
      shuffle.addEventListener('click', () => mount(only));
      top.append(bar, n, shuffle);

      const stack = node('div', 'flash-stack');
      const actions = node('div', 'flash-actions');
      const again = node('button', 'btn btn-ghost flash-again');
      again.type = 'button';
      again.append(node('span', 'choice-key', '1'), node('span', null, 'again'));
      again.addEventListener('click', () => grade(false));
      const know = node('button', 'btn flash-know');
      know.type = 'button';
      know.append(node('span', 'choice-key', '2'), node('span', null, 'got it'));
      know.addEventListener('click', () => grade(true));
      actions.append(again, know);

      host.replaceChildren(parts.head, top, stack, actions);
      parts = { ...parts, top, fill, n, stack, actions, again, know };
      if (motion.on()) motion.rise([parts.head, top], 0.02, 0.06);
      show(true);
    }

    function face(side, card, front) {
      const f = node('div', `flash-face flash-${side}`);
      const lang = side === 'front' ? front : front === 'es' ? 'en' : 'es';
      const meta = node('p', 'meta');
      const group = deck.groups.find((g) => g.id === card.group);
      meta.appendChild(node('span', 'person', group ? D.en(group.name) : ''));
      if (lang === 'es' && card.note) meta.appendChild(node('span', 'flash-note', card.note));
      const text = lang === 'es' ? card.es : card.en;
      const word = node('p', `flash-word flash-word-${lang}`, text);
      word.lang = lang;
      word.style.setProperty('--flash-scale', String(scale(text.length, lang)));
      const foot = node('p', 'flash-hint', side === 'front' ? (lang === 'es' ? 'what does it mean?' : 'how do you say it?') : lang === 'es' ? 'Spanish' : 'English');
      f.append(meta, word, foot);
      return f;
    }

    // Long phrases shrink so they stay on the card. English runs smaller than the Spanish word.
    const scale = (n, lang) => (lang === 'en' ? 0.62 : 1) * (n <= 7 ? 1 : n <= 10 ? 0.8 : n <= 14 ? 0.66 : n <= 20 ? 0.54 : n <= 28 ? 0.44 : 0.36);

    function show(first) {
      const c = round.current();
      flipped = false;
      busy = false;
      host.dataset.flipped = 'false';
      const card = node('button', 'flash-card');
      card.type = 'button';
      const inner = node('span', 'flash-inner');
      inner.append(face('front', c.card, c.front), face('back', c.card, c.front));
      card.appendChild(inner);
      if (round.isRetry()) {
        const flag = node('span', 'flag flash-flag', 'review');
        card.appendChild(flag);
      }
      card.setAttribute('aria-label', `${c.front === 'es' ? c.card.es : c.card.en}. Tap to flip.`);
      card.addEventListener('click', flip);
      parts.stack.replaceChildren(card);
      parts.card = card;
      parts.inner = inner;
      syncProgress();
      setActions(false);
      if (motion.on()) {
        G.fromTo(card, { y: first ? 24 : 0, x: first ? 0 : 60, rotation: first ? 0 : 4, opacity: 0, scale: 0.96 },
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' });
      }
      card.focus({ preventScroll: true });
    }

    function syncProgress() {
      const p = round.progress();
      parts.n.textContent = `${p.known} / ${p.total}`;
      parts.fill.style.transform = `scaleX(${p.total ? p.known / p.total : 0})`;
    }

    function setActions(on) {
      parts.again.disabled = !on;
      parts.know.disabled = !on;
    }

    function flip() {
      if (!round || round.done() || busy) return;
      flipped = !flipped;
      host.dataset.flipped = String(flipped);
      parts.card.setAttribute('aria-pressed', String(flipped));
      if (flipped) {
        const c = round.current();
        announce(c.front === 'es' ? c.card.en : c.card.es);
        setActions(true);
      }
    }

    function grade(ok) {
      if (!round || round.done() || !flipped || busy) return;
      busy = true;
      const retry = round.isRetry();
      if (!retry) {
        seen += 1;
        if (ok) knownFirst += 1;
      }
      streak = ok ? streak + 1 : 0;
      if (streak > best) best = streak;
      if (ok) round.know();
      else round.again();
      const from = ok ? parts.know : parts.again;
      onAnswer(ok);
      if (ok && motion.on()) {
        motion.burst(host, from, streak % MILESTONE === 0 ? 26 : 10);
        if (streak % MILESTONE === 0) motion.stamp(host, `×${streak}`);
      }
      announce(ok ? 'got it' : 'again');
      syncProgress();
      const old = parts.card;
      const next = () => (round.done() ? finish() : show(false));
      if (!motion.on()) {
        next();
        return;
      }
      G.to(old, {
        x: ok ? 160 : -160, y: ok ? -20 : 20, rotation: ok ? 10 : -10, opacity: 0, duration: 0.28, ease: 'power2.in',
        onComplete: next,
      });
    }

    function finish() {
      const p = round.progress();
      const n = p.firstTry;
      const of = p.total;
      const missed = round.missed();
      // Only a full deck round counts as the deck's score.
      if (of === size()) {
        store.setSetting('scores', { ...scores(), [scoreKey(deck.lesson)]: { r: n, t: of } });
        onScores();
      }
      host.dataset.flipped = 'false';

      const box = node('div', 'qcard score flash-score');
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      ring.setAttribute('viewBox', '0 0 100 100');
      ring.setAttribute('class', 'ring');
      ring.setAttribute('aria-hidden', 'true');
      const c = 2 * Math.PI * RING_R;
      ring.innerHTML = `<circle class="ring-track" cx="50" cy="50" r="${RING_R}"/><circle class="ring-fill" cx="50" cy="50" r="${RING_R}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - n / of)}"/>`;
      const num = node('p', 'score-n');
      num.append(node('span', 'score-big', String(n)), node('span', 'score-of', `/ ${of}`));
      const wrap = node('div', 'score-ring');
      wrap.append(ring, num);
      box.append(wrap, node('p', 'flash-score-note', 'a la primera'));

      if (missed.length) {
        const list = node('ul', 'misses');
        for (const card of missed) {
          const li = node('li');
          const es = node('span', 'miss-a', card.es);
          es.lang = 'es';
          const en = node('span', 'miss-q', card.en);
          en.lang = 'en';
          li.append(es, en);
          list.appendChild(li);
        }
        box.appendChild(list);
      }

      const actions = node('div', 'score-actions');
      const all = node('button', missed.length ? 'btn btn-ghost' : 'btn', 'todas otra vez');
      all.type = 'button';
      all.addEventListener('click', () => mount());
      actions.appendChild(all);
      if (missed.length) {
        const hard = node('button', 'btn', `solo las difíciles · ${missed.length}`);
        hard.type = 'button';
        hard.addEventListener('click', () => mount(missed));
        actions.appendChild(hard);
      }
      box.appendChild(actions);
      host.replaceChildren(parts.head, box);
      announce(`${n} de ${of} a la primera`);
      actions.lastChild.focus({ preventScroll: true });

      if (motion.on()) {
        const fill = ring.querySelector('.ring-fill');
        G.fromTo(fill, { attr: { 'stroke-dashoffset': c } }, { attr: { 'stroke-dashoffset': c * (1 - n / of) }, duration: 1.1, ease: 'power3.out', delay: 0.15 });
        const counter = { v: 0 };
        const big = num.querySelector('.score-big');
        G.to(counter, { v: n, duration: 1.1, delay: 0.15, ease: 'power3.out', onUpdate: () => { big.textContent = String(Math.round(counter.v)); } });
        G.fromTo(wrap, { scale: 0.6, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.8)', clearProps: 'transform,opacity' });
        motion.rise(Array.from(box.children).slice(1), 0.4, 0.08);
        if (n === of) {
          setTimeout(() => {
            motion.burst(host, wrap, 34);
            motion.stamp(host, '¡perfecto!');
          }, 700);
        }
      }
    }

    // Space / Enter turn the card over; 1 or ← is "otra vez", 2 or → is "lo sé".
    function key(e) {
      if (!round || host.hidden || round.done()) return false;
      // On a focused button the browser already turns Space / Enter into a click.
      if ((e.key === ' ' || e.key === 'Enter') && e.target === document.body) {
        flip();
        return true;
      }
      if (!flipped) return false;
      if (e.key === '1' || e.key === 'ArrowLeft') {
        grade(false);
        return true;
      }
      if (e.key === '2' || e.key === 'ArrowRight') {
        grade(true);
        return true;
      }
      return false;
    }

    return {
      mount: () => mount(),
      key,
      focus() {
        if (parts.card && parts.card.isConnected) parts.card.focus({ preventScroll: true });
      },
      size,
      deckId,
      scores,
      scoreKey,
      streak: () => streak,
      best: () => best,
      count: () => seen,
      accuracy: () => (seen ? Math.round((100 * knownFirst) / seen) : null),
    };
  }

  D.createFlash = createFlash;
})(typeof window !== 'undefined' ? window : globalThis);
