# D3 L3 flashcards: design

Date: 2026-12-02
Status: built on request ("create flashcards for D3 L3 using this vocabulary … follow the design of the rest of the site").

## What the student asked

Flashcards for Descubre 3, Lección 3, from the textbook's vocabulary page (en casa, de compras, expresiones,
la vida diaria), looking like the rest of the site.

## Decisions

| Question | Decision |
| --- | --- |
| Where | A fifth tab, `tarjetas`, after `lectura`. Its own panel (`#flash`), like `lectura` has `#read`. |
| Words | Exactly the textbook page: `poner/quitar la mesa`, `la tarjeta de crédito/débito`, `auténtico/a`, stem changes `(e:ie)`, `(o:ue)`, `(e:i)` and `(a)` kept. Stem changes show as a small chip, not in the word. The quiz list in `lessons/d3-3.js` is left alone. |
| Data | `js/data/flashcards/d3-3.js` registers a deck with `D.flash.add`; any later lesson adds a file the same way and shows up in the rail's `tarjetas` drop-down. |
| Card | One big card in the drill's style (Fraunces word, pill chips). Tap, Space or Enter turns it over (a 3-D flip; a fade with reduced motion). |
| Grading | After turning: `otra vez` (1 / ←) puts the card back three cards later; `lo sé` (2 / →) takes it out of the round. The round ends when every card is known. |
| Direction | `es → en`, `en → es`, or `mezcla` (each card picks a side at random). |
| Rail | Deck drop-down, direction, and a checkbox per group with its card count, written into `index.html` by `tools/menu.js` like every other menu. |
| Score | First-try "lo sé" count in the same ring as the reading score, the words that needed `otra vez`, and buttons to repeat everything or only those. The last score per deck shows in the rail. |
| Stats bar | Streak = "lo sé" in a row; accuracy = first-try known / seen. |
