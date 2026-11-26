# What changed

## 1.4.0 — 26 November 2026

**The brain reads the thing from the outside in, and planted evidence is fenced instead of followed.**
- New `lib/noise.mjs`, run by the code adapter at no token cost: it reports name families (one prefix stamped with many short tails) and text that speaks to whoever reads the code, and marks findings near them SUSPECT. Nothing is dropped. Reports open with a **Noise** section. Honest counting runs (`color_0001`, `color_0002`…) are not families.
- Survey reads from the outside in, with a **Frame** line first: what holds the thing and how it sits on the screen.
- Survey and Open read the thing's own surface (manifest, stylesheets, tests, readme), found by `next.mjs`. Open accounts for every unmarked scan finding: carried into its notes, or left out with a reason.
- Decide opens with **What it is for** and closes with **Fences and gaps**: fenced lines with the question each fails (a real decision? reachable? read by anything? talking to the reader?), gaps with their kind, and fills from the thing's shape with one check each. New tags: Filled and Fenced.
- Challenge reviews each fence (keep or unfence) and each fill, and asks whether any evidence could be planted. `6-rules.md` and the Brief open with SEEN, GUESS, FILLED and FENCED.
- Fixed: the question no longer leaks. `next.mjs` sends back a survey that hands a later step a path to `0-frame.md`.
- Watch is skipped, and its file written by `next.mjs`, when the scans hold nothing to watch.
- New `brain/agents/xray-helper.md`: a helper that carries only Read, Write, Edit and Bash. A measured web study cost about 328,000 Haiku tokens with it, against 568,000.
- SKILL.md lists reanimate for motion, canvas and WebGL, as a tool to chain to.

## 1.3.3 — 14 November 2026

- Decide writes up to five cards, and fewer when the notes hold fewer. Challenge writes one rule per surviving choice, up to five, and "No rule survived." when none do. Brief carries that line through. Before, the stations asked for five cards and four or five rules, and a thin study was padded to fit.

## 1.3.2 — 14 November 2026

- New `lib/redact.mjs`: addresses written to disk have the values of secret-looking parameters (token, key, signature, password, session, code) replaced by "…". Used for HAR request lines and the web adapter's `network.json`.
- Motion: a part inside a fixed panel, such as a closed cart drawer, is no longer listed as pinned on scroll.
- The helper line now tells a helper to work from the case file alone, and the docs give the measured cost of a relay run: about 490,000 Haiku tokens, with a floor of about 60,000 per helper.

## 1.3.1 — 14 November 2026

- The web adapter watches a still page for six seconds, up from 1.4, and says how often each thing changes. A slideshow that changes every few seconds is now listed as moving on its own. Before, its change landed in the pointer or scroll step and was blamed on that.
- Scale changes print with two decimals.

## 1.3.0 — 14 November 2026

**A close plan now carries the page, not only its parts.**
- The web adapter reads the page base (background, text colour, body and heading fonts) and the page's sections from top to bottom, each with its size, background, heading, and whether a photo fills it. A band painted by a child that covers it takes that child's colour.
- `--keep close` hands Brief those lines and five pictures of the page, and Brief writes "The page, top to bottom" ahead of the measured treatments.
- `--keep numbers` opens its look lines with one line for the page itself.

## 1.2.0 — 14 November 2026

- **The build plan can keep the look.** `--keep close|numbers|words` on `brain/next.mjs` sets how much of the measured look Brief carries. `close` is the default: each treatment's full measured style. `numbers` carries the few values that make each look. `words` is the old behaviour. The rules still reach Brief in words, and the check on `6-rules.md` is unchanged.
- The web adapter looks for Chrome, Chromium or Edge in the usual places on macOS and Linux as well as Windows, then on PATH. On Windows it also finds a per-user Chrome install. Not yet run on a Mac or on Linux.
- When the browser runs as root, it starts with its sandbox off and the report says so.
- HAR: a possible secret is listed under Findings by parameter name and address. Its value is never written.
- Watch and Open say "five lists", matching the five they name.
- The Windows-program and zip adapters point to outside tools and no longer mention adapters that were never built.

## 1.1.0 — 14 November 2026

**The question stays hidden until Brief.**
- `NEXT.md` names the case and the target only. The question and destination appear once the read is complete.
- The gun no longer writes the question into `notebook.md`. The notebook is the scan log, and `0-frame.md` is the one place the question lives.
- SKILL.md now gives one method for the question: it goes to `brain/next.mjs` and nowhere else.

**One rule for where a case lives.**
- The brain and the gun share one case-folder rule (`caseFolder` in `lib/case.mjs`). Before, a case name with a space or symbol split into two folders, and the brain never saw the scan.
- `xray.mjs scan --case <name | folder>` reads the target from the case's `0-frame.md`, so the scan command in `NEXT.md` carries no target text.

**Opening untrusted files safely.**
- New `lib/extract.mjs`: every file pulled out of an archive goes through it. Names stay inside the destination, and real bytes count against one budget.
- zip: unpacked size is capped by what is actually produced, and a member that unpacks to a different size than its header claims is set aside. Sizes and offsets are checked against the real file.
- asar: header lengths, offsets and sizes are checked against the real file, and extraction shares the zip budget rules.
- Source maps: recovered files go through the same guard, with a total budget, and maps over 64 MB are listed, not parsed.
- Folders: links are counted and left unfollowed, and the walk limit counts folders too.
- js: files over 8 MB are read only up to 8 MB.
- `readRange` never allocates past the end of the file.

**Commands that are safe to paste.**
- A path goes into a ready-made command only when every character is plain in bash, PowerShell and cmd. Other paths are printed as data to quote by hand.
- The sqlite follow-up is now code for a script file, not a shell one-liner.

**Docs match the code.**
- The rules check before Brief also catches short and long hex colours, `hsl()` and other colour functions, seconds, viewport units, angles and code spans.
- The tag rule names the four steps that tag every line.
- HAR no longer claims payload shapes.
- zip detection also recognises empty and spanned zips, and zip-family extensions.
- README and SKILL.md say plainly that a scanned page runs its own scripts with the computer's network access.

**License:** PolyForm Strict 1.0.0, replacing MIT.

## 1.0.0 — 14 November 2026

First numbered version, at the state of commit `81bf574`.
