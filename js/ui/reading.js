(function (root) {
  'use strict';
  const D = (root.Drill = root.Drill || {});

  const KIND_NAMES = { mc: 'comprehension', tf: 'true or false', vocab: 'vocabulary', ref: 'pronoun', tiempo: 'verb tense', gram: 'grammar' };
  const CORRECT_DELAY_MS = 950;
  const RING_R = 42;

  function node(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  // The lectura view: a passage with tap-to-gloss words, and its questions one at a time beside it.
  function createReading({ host, motion, store, announce, onAnswer, onScores }) {
    const G = root.gsap || null;
    let reading = null;
    let index = 0;
    let picked = null;
    let results = [];
    let timer = 0;
    let right = 0;
    let total = 0;
    let streak = 0;
    let best = 0;
    let parts = {};

    const scores = () => store.state().settings.scores || {};

    function closeGlosses(except) {
      for (const b of host.querySelectorAll('.gl[aria-expanded="true"]')) {
        if (b !== except) b.setAttribute('aria-expanded', 'false');
      }
    }

    // cloze: verb blanks become inputs (the fill-in); otherwise they read as the story's own words.
    function passage(r, cloze) {
      const article = node('article', 'passage');
      let n = 0;
      article.lang = 'es';
      let p = node('p');
      for (const part of D.lessons.parseReading(r.text)) {
        if (part.type === 'break') {
          article.appendChild(p);
          p = node('p');
        } else if (part.type === 'text') {
          p.appendChild(document.createTextNode(part.text));
        } else if (part.type === 'gloss') {
          const b = node('button', 'gl');
          b.type = 'button';
          b.setAttribute('aria-expanded', 'false');
          b.append(node('span', 'gl-word', part.text));
          const tip = node('span', 'gl-tip', part.gloss);
          tip.lang = 'en';
          b.appendChild(tip);
          b.addEventListener('click', () => {
            const open = b.getAttribute('aria-expanded') !== 'true';
            closeGlosses(b);
            b.setAttribute('aria-expanded', String(open));
            if (open && motion.on()) G.fromTo(tip, { y: 6, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' });
          });
          p.appendChild(b);
        } else if (part.type === 'blank') {
          if (!cloze) {
            p.appendChild(document.createTextNode(part.text));
            continue;
          }
          const box = node('span', 'blank');
          box.dataset.i = String(n);
          const input = node('input', 'blank-in');
          input.type = 'text';
          input.autocomplete = 'off';
          input.spellcheck = false;
          input.setAttribute('autocapitalize', 'none');
          input.setAttribute('autocorrect', 'off');
          input.setAttribute('enterkeyhint', 'go');
          input.setAttribute('aria-label', `blank ${n + 1}: ${part.hint}`);
          input.placeholder = part.hint;
          input.size = Math.max(part.hint.length, part.answers[0].length) + 1;
          input.readOnly = true;
          box.append(input, node('span', 'blank-hint', `(${part.hint})`));
          p.appendChild(box);
          n += 1;
        } else {
          const m = node('mark', 'ref', part.text);
          m.dataset.ref = part.id;
          p.appendChild(m);
        }
      }
      article.appendChild(p);
      return article;
    }

    function dots() {
      const list = node('ol', 'dots');
      list.setAttribute('aria-hidden', 'true');
      reading.questions.forEach((_, i) => {
        const d = node('li', 'dot');
        if (results[i] === true) d.dataset.state = 'right';
        else if (results[i] === false) d.dataset.state = 'wrong';
        else if (i === index) d.dataset.state = 'now';
        list.appendChild(d);
      });
      return list;
    }

    // A story with verb blanks opens on its fill-in unless the questions were picked.
    const activityOf = (r) => (r.blanks && store.state().settings.readActivity !== 'questions' ? 'verbs' : 'questions');
    const scoreKey = (r) => (activityOf(r) === 'verbs' ? `${r.id}:verbs` : r.id);

    function mount(id) {
      clearTimeout(timer);
      const all = D.lessons.readings();
      reading = all.find((r) => r.id === id) || all[0];
      index = 0;
      results = [];
      const cloze = activityOf(reading) === 'verbs';
      const head = node('header', 'read-head');
      head.append(node('span', 'read-tag', D.en(reading.tag)), node('h1', 'read-title', reading.title));
      if (cloze) head.appendChild(node('p', 'read-sub', 'Type each verb in the past: preterite or imperfect? Press Enter to check.'));
      const grid = node('div', cloze ? 'read-grid read-cloze' : 'read-grid');
      const quiz = node('aside', 'quiz');
      quiz.setAttribute('aria-label', cloze ? 'verb blanks' : 'questions');
      grid.append(passage(reading, cloze), quiz);
      host.replaceChildren(head, grid);
      parts = { head, grid, quiz, article: grid.firstChild, cloze };
      if (motion.on()) {
        motion.rise([head, ...parts.article.children], 0.05, 0.07);
        motion.rise(quiz, 0.2);
      }
      if (cloze) startBlanks();
      else question();
    }

    /* ---------- fill in the verbs ---------- */

    // The blanks in story order, each with its input, its answers, its tense and why.
    function startBlanks() {
      const info = D.lessons.parseReading(reading.text).filter((p) => p.type === 'blank');
      parts.blanks = Array.from(parts.article.querySelectorAll('.blank')).map((box, i) => ({ ...info[i], box, input: box.querySelector('.blank-in') }));
      parts.blanks.forEach((b, i) => {
        b.input.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          if (i === index && results[i] === undefined) checkBlank();
          else if (i === index) nextBlank();
        });
        // A finished blank can be tapped to see its tense and why again.
        b.input.addEventListener('focus', () => {
          if (results[i] !== undefined && i !== index) showBlank(i);
        });
      });

      const card = node('div', 'qcard cloze-card');
      const top = node('div', 'quiz-top');
      const bar = node('div', 'cloze-bar');
      bar.setAttribute('aria-hidden', 'true');
      bar.appendChild(node('span', 'cloze-fill'));
      top.append(bar, node('span', 'quiz-n'));
      const kind = node('p', 'qkind', 'fill in the verbs');
      const inf = node('h2', 'qtext cloze-verb');
      inf.lang = 'es';
      const ask = node('p', 'cloze-ask', 'preterite or imperfect?');
      const keys = node('div', 'keys cloze-keys');
      for (const ch of ['á', 'é', 'í', 'ó', 'ú', 'ñ']) {
        const k = node('button', 'key', ch);
        k.type = 'button';
        k.setAttribute('aria-label', ch);
        // Keep the blank focused while typing an accent.
        k.addEventListener('mousedown', (e) => e.preventDefault());
        k.addEventListener('click', () => typeChar(ch));
        keys.appendChild(k);
      }
      const check = node('button', 'btn cloze-check', 'check');
      check.type = 'button';
      check.addEventListener('click', () => (results[index] === undefined ? checkBlank() : nextBlank()));
      const fb = node('div', 'cloze-fb');
      fb.hidden = true;
      fb.setAttribute('aria-live', 'polite');
      card.append(top, kind, inf, ask, keys, check, fb);
      parts.quiz.replaceChildren(card);
      parts.card = card;
      parts.ui = { bar: bar.firstChild, n: top.lastChild, inf, ask, check, fb };
      goBlank(0);
    }

    function typeChar(ch) {
      const b = parts.blanks[index];
      if (!b || results[index] !== undefined) return;
      const el = b.input;
      const start = el.selectionStart == null ? el.value.length : el.selectionStart;
      const end = el.selectionEnd == null ? el.value.length : el.selectionEnd;
      el.setRangeText(ch, start, end, 'end');
      el.focus({ preventScroll: true });
    }

    function progress() {
      const done = results.filter((r) => r !== undefined).length;
      const all = parts.blanks.length;
      parts.ui.bar.style.transform = `scaleX(${done / all})`;
      parts.ui.n.textContent = `${Math.min(index + 1, all)} / ${all}`;
    }

    function goBlank(i) {
      index = i;
      const b = parts.blanks[i];
      for (const x of parts.blanks) x.box.classList.toggle('now', x === b);
      b.input.readOnly = false;
      b.input.focus({ preventScroll: true });
      b.box.scrollIntoView({ block: 'center', behavior: motion.on() ? 'smooth' : 'auto' });
      parts.ui.inf.textContent = b.hint;
      parts.ui.ask.hidden = false;
      parts.ui.check.textContent = 'check';
      // What shows under the card now is the blank just answered.
      parts.ui.fb.dataset.prev = 'true';
      progress();
      if (motion.on()) motion.rise(parts.ui.inf, 0);
    }

    // The tense and why of a blank, under the card.
    function showBlank(i, typed) {
      const b = parts.blanks[i];
      const ok = results[i];
      const fb = parts.ui.fb;
      fb.replaceChildren();
      fb.dataset.state = ok ? 'right' : 'wrong';
      fb.dataset.prev = 'false';
      const head = node('p', 'cloze-res');
      head.append(node('span', 'cloze-mark', ok ? 'right' : 'not quite'), node('span', 'cloze-tense', D.lessons.BLANK_TENSES[b.tense] || b.tense));
      const ans = node('p', 'cloze-ans');
      ans.lang = 'es';
      if (!ok && typed) ans.append(node('s', 'cloze-typed', typed), document.createTextNode(' → '));
      ans.append(node('b', null, b.answers.join(' / ')));
      fb.append(head, ans, node('p', 'cloze-why', b.why));
      fb.hidden = false;
    }

    function checkBlank() {
      const b = parts.blanks[index];
      const typed = b.input.value.trim();
      if (!typed) {
        b.input.focus({ preventScroll: true });
        return;
      }
      const strict = store.state().settings.strictAccents;
      let hit = null;
      for (const a of b.answers) {
        const res = D.normalize.check(typed, a);
        if (D.normalize.passes(res.result, strict)) {
          hit = a;
          break;
        }
      }
      const ok = hit !== null;
      results[index] = ok;
      store.record(`verbs:${reading.id}:${index}`, ok, Date.now());
      total += 1;
      if (ok) right += 1;
      streak = ok ? streak + 1 : 0;
      if (streak > best) best = streak;
      b.input.value = ok ? hit : b.answers[0];
      b.input.readOnly = true;
      b.box.dataset.state = ok ? 'right' : 'wrong';
      if (!ok) b.input.title = `you wrote: ${typed}`;
      showBlank(index, typed);
      progress();
      motion.pop(b.box, 1.15);
      onAnswer(ok, b.box);
      announce(ok ? `correct, ${D.lessons.BLANK_TENSES[b.tense]}` : `wrong: ${b.answers[0]}, ${D.lessons.BLANK_TENSES[b.tense]}`);
      if (ok) {
        nextBlank();
        return;
      }
      parts.ui.ask.hidden = true;
      parts.ui.check.textContent = 'next';
      b.input.focus({ preventScroll: true });
    }

    function nextBlank() {
      if (results[index] === undefined) return;
      parts.blanks[index].box.classList.remove('now');
      const after = parts.blanks.findIndex((x, j) => j > index && results[j] === undefined);
      if (after === -1) finishBlanks();
      else goBlank(after);
    }

    function finishBlanks() {
      const missed = parts.blanks.map((b, i) => ({ b, i })).filter(({ i }) => results[i] === false);
      const of = parts.blanks.length;
      score(of - missed.length, of, missed.map(({ b }) => ({ q: `${b.hint} · ${D.lessons.BLANK_TENSES[b.tense]}`, a: b.answers[0] })));
    }

    function highlight(ref) {
      for (const m of parts.article.querySelectorAll('.ref')) m.classList.toggle('lit', m.dataset.ref === ref);
    }

    function question() {
      picked = null;
      const q = reading.questions[index];
      highlight(q.ref || null);
      const card = node('div', 'qcard');
      const top = node('div', 'quiz-top');
      top.append(dots(), node('span', 'quiz-n', `${index + 1} / ${reading.questions.length}`));
      card.append(node('p', 'qkind', KIND_NAMES[q.kind]), node('h2', 'qtext', q.q));
      const choices = node('div', q.kind === 'tf' ? 'choices choices-tf' : 'choices');
      choices.setAttribute('role', 'group');
      choices.setAttribute('aria-label', q.q);
      q.options.forEach((opt, i) => {
        const b = node('button', 'choice');
        b.type = 'button';
        b.append(node('span', 'choice-key', String(i + 1)), node('span', 'choice-text', opt));
        b.addEventListener('click', () => choose(i));
        choices.appendChild(b);
      });
      const fix = node('div', 'fix qfix');
      fix.hidden = true;
      const text = node('div', 'fix-text');
      text.append(node('span', 'right'), node('span', 'why'));
      const next = node('button', 'next');
      next.type = 'button';
      next.setAttribute('aria-label', 'next');
      next.addEventListener('click', advance);
      fix.append(text, next);
      card.append(choices, fix);
      parts.quiz.replaceChildren(top, card);
      parts.card = card;
      if (motion.on()) {
        motion.rise(card.querySelector('.qtext'), 0.02);
        motion.choicesIn(Array.from(choices.children), 0.1);
        const lit = parts.article.querySelector('.ref.lit');
        if (lit) G.fromTo(lit, { scale: 1 }, { keyframes: { scale: [1, 1.12, 1] }, duration: 0.5, delay: 0.3, ease: 'power2.out', clearProps: 'transform' });
      }
    }

    function choose(i) {
      if (picked !== null || !reading) return;
      picked = i;
      const q = reading.questions[index];
      const ok = i === q.correct;
      results[index] = ok;
      store.record(`read:${reading.id}:${index}`, ok, Date.now());
      total += 1;
      if (ok) right += 1;
      streak = ok ? streak + 1 : 0;
      if (streak > best) best = streak;
      const buttons = Array.from(parts.card.querySelectorAll('.choice'));
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (j === q.correct) b.dataset.state = 'right';
        else if (j === i) b.dataset.state = 'wrong';
      });
      motion.choicesSettle(buttons, buttons[q.correct], buttons[i]);
      const dot = parts.quiz.querySelectorAll('.dot')[index];
      dot.dataset.state = ok ? 'right' : 'wrong';
      motion.pop(dot, 1.6);
      onAnswer(ok, buttons[i]);
      if (ok) {
        announce('correct');
        timer = setTimeout(advance, CORRECT_DELAY_MS);
        return;
      }
      const fix = parts.card.querySelector('.qfix');
      fix.querySelector('.right').textContent = q.options[q.correct];
      fix.querySelector('.why').textContent = q.why || '';
      fix.hidden = false;
      announce(`wrong: ${q.options[q.correct]}`);
      if (motion.on()) G.fromTo(fix, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' });
      fix.querySelector('.next').focus({ preventScroll: true });
    }

    function advance() {
      clearTimeout(timer);
      if (!reading || picked === null) return;
      if (motion.on()) motion.ghost(parts.card.querySelector('.qtext'), parts.quiz);
      index += 1;
      if (index >= reading.questions.length) finish();
      else question();
    }

    function finish() {
      highlight(null);
      const misses = reading.questions.map((q, i) => ({ q, i })).filter(({ i }) => results[i] === false);
      score(results.filter(Boolean).length, reading.questions.length, misses.map(({ q }) => ({ q: q.q, a: q.options[q.correct] })));
    }

    // The score ring, what was missed, and again / next story.
    function score(n, of, misses) {
      for (const x of parts.blanks || []) x.box.classList.remove('now');
      const saved = { ...scores(), [scoreKey(reading)]: { r: n, t: of } };
      store.setSetting('scores', saved);
      onScores();

      const box = node('div', 'qcard score');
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
      box.appendChild(wrap);

      if (misses.length) {
        const list = node('ul', 'misses');
        for (const m of misses) {
          const li = node('li');
          li.append(node('span', 'miss-q', m.q), node('span', 'miss-a', m.a));
          list.appendChild(li);
        }
        box.appendChild(list);
      }

      const actions = node('div', 'score-actions');
      const again = node('button', 'btn btn-ghost', 'again');
      again.type = 'button';
      again.addEventListener('click', () => mount(reading.id));
      const all = D.lessons.readings();
      const i = all.indexOf(reading);
      const nextR = all[(i + 1) % all.length];
      const next = node('button', 'btn', 'next story');
      next.type = 'button';
      next.addEventListener('click', () => onPick(nextR.id));
      actions.append(again, next);
      box.appendChild(actions);
      parts.quiz.replaceChildren(box);
      announce(`${n} of ${of}`);
      next.focus({ preventScroll: true });

      if (motion.on()) {
        const fill = ring.querySelector('.ring-fill');
        G.fromTo(fill, { attr: { 'stroke-dashoffset': c } }, { attr: { 'stroke-dashoffset': c * (1 - n / of) }, duration: 1.1, ease: 'power3.out', delay: 0.15 });
        const counter = { v: 0 };
        const big = num.querySelector('.score-big');
        G.to(counter, { v: n, duration: 1.1, delay: 0.15, ease: 'power3.out', onUpdate: () => { big.textContent = String(Math.round(counter.v)); } });
        G.fromTo(wrap, { scale: 0.6, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.8)', clearProps: 'transform,opacity' });
        motion.rise(Array.from(box.children).slice(1), 0.4, 0.08);
        if (n === of) {
          const layer = parts.quiz;
          setTimeout(() => {
            motion.burst(layer, wrap, 34);
            motion.stamp(layer, '¡perfecto!');
          }, 700);
        }
      }
    }

    let onPick = (id) => mount(id);

    // Digits pick an option; Enter moves on after a miss.
    function key(e) {
      if (!reading || host.hidden) return false;
      if (parts.cloze) return false;
      if (/^[1-4]$/.test(e.key) && picked === null && parts.card) {
        const q = reading.questions[index];
        const n = Number(e.key) - 1;
        if (q && n < q.options.length) {
          choose(n);
          return true;
        }
      }
      if (e.key === 'Escape') closeGlosses(null);
      return false;
    }

    host.addEventListener('click', (e) => {
      if (!e.target.closest('.gl')) closeGlosses(null);
    });

    return {
      mount,
      key,
      setPicker(fn) {
        onPick = fn;
      },
      current: () => (reading ? reading.id : null),
      scores,
      scoreKey,
      streak: () => streak,
      best: () => best,
      count: () => total,
      accuracy: () => (total ? Math.round((100 * right) / total) : null),
    };
  }

  D.createReading = createReading;
})(typeof window !== 'undefined' ? window : globalThis);
