'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');

// Same order as the <script> tags in index.html (a test enforces this).
const SCRIPT_ORDER = [
  'js/core/normalize.js',
  'js/core/en.js',
  'js/core/tenses.js',
  'js/core/store.js',
  'js/core/scheduler.js',
  'js/core/session.js',
  'js/core/guard.js',
  'js/core/deck.js',
  'js/core/lessons.js',
  'js/core/flash.js',
  'js/core/conjugate.js',
  'js/data/verb.js',
  'js/tenses/present.js',
  'js/tenses/others.js',
  'js/data/verbs-irregular.js',
  'js/data/verbs-stem.js',
  'js/data/verbs-spelling.js',
  'js/data/verbs-reflexive.js',
  'js/data/verbs-regular.js',
  'js/data/verbs-descubre.js',
  'js/data/descubre.js',
  'js/data/l2-vocab.js',
  'js/data/l2-pronouns.js',
  'js/data/l2-gustar.js',
  'js/data/l2-readings.js',
  'js/data/l2-reflexives.js',
  'js/data/l2.js',
  'js/data/lessons/d1.js',
  'js/data/lessons/d2.js',
  'js/data/lessons/d3-1.js',
  'js/data/lessons/d3-3.js',
  'js/data/lessons/general.js',
  'js/data/flashcards/d3-3.js',
];
// The UI: motion, the reading and flashcard views, then the app that wires them up.
const UI_SCRIPTS = ['js/ui/motion.js', 'js/ui/reading.js', 'js/ui/flash.js', 'js/ui/app.js'];

// Loads every script that exists yet, so early tasks can run before later files are written.
function load() {
  for (const rel of SCRIPT_ORDER) {
    const abs = path.join(ROOT, rel);
    if (fs.existsSync(abs)) require(abs);
  }
  return globalThis.Drill;
}

module.exports = load;
module.exports.SCRIPT_ORDER = SCRIPT_ORDER;
module.exports.UI_SCRIPTS = UI_SCRIPTS;
module.exports.ROOT = ROOT;
