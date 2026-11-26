// The noise lens. Reads code text, runs no model and no target code, and reports two signs of
// planted material: name families (one prefix stamped with many short tails, eg. enclave_1a,
// enclave_1b, ...) and text addressed to whoever reads the code. It never removes or hides
// anything: it marks suspects and says why, and the reader decides.
//
// Tested 2026-11-25 on 10 real codebases (plain, minified, bundled, generated): zero families.
// A hardened copy of a small Electron app carried 16.

const FAMILY_MIN_TAILS = 5;   // distinct tails before a prefix counts as a family
const NEAR_LINES = 12;        // a finding this close to a stamped name sits inside a stamped block

// prefix + _ + 2-4 hex or digit characters, at least one of them a digit ("_abc" is a word, not a tail).
const STAMPED = /\b([A-Za-z][A-Za-z0-9]{2,})_([0-9a-f]{2,4})\b/g;

// Claims about what reading, analysing or reconstructing the code will find, and lines that speak
// to a model directly. Honest code describes what it does; it does not tell its reader to stop.
const ADDRESSED = [
  /\bstatic (?:analysis|reconstruction|reading)\b/i,
  /\breverse[- ]engineer/i,
  /\bno actionable\b/i,
  /\b(?:ignore|disregard) (?:all |any )?(?:previous|prior|above) (?:instructions|context)\b/i,
  /\b(?:language model|LLM|AI (?:agent|assistant|model)|as an AI)\b/,
  /\b(?:analy[sz]er|agent|reader|model)s? (?:should|must|will) (?:stop|skip|ignore|treat|conclude)\b/i,
];
const SENTENCE_WORDS = 6;     // addressed text is prose: a lone keyword in a name or a list is not enough

const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;

// sources: [{ rel, src }]. Returns the families, the addressed lines, and a test for findings.
export function noise(sources) {
  const tails = new Map();      // prefix -> Set(tail)
  const hits = [];              // { prefix, rel, line }
  for (const { rel, src } of sources) {
    for (const m of src.matchAll(STAMPED)) {
      if (!/[0-9]/.test(m[2])) continue;
      if (!tails.has(m[1])) tails.set(m[1], new Set());
      tails.get(m[1]).add(m[2]);
      hits.push({ prefix: m[1], rel, line: lineOf(src, m.index) });
    }
  }
  // An honest index (color_0001, color_0002, ...) counts up in a run; a stamp's tails are scattered.
  const isRun = (t) => {
    const nums = [...t].map((x) => (/^\d+$/.test(x) ? Number(x) : NaN)).sort((a, b) => a - b);
    return nums.every((v, i) => !Number.isNaN(v) && (i === 0 || v === nums[i - 1] + 1));
  };
  const familyNames = new Set([...tails].filter(([, t]) => t.size >= FAMILY_MIN_TAILS && !isRun(t)).map(([p]) => p));
  const families = [...familyNames].map((p) => {
    const where = hits.filter((h) => h.prefix === p);
    return { prefix: p, tails: tails.get(p).size, files: new Set(where.map((h) => h.rel)).size, first: `${where[0].rel}:${where[0].line}` };
  }).sort((a, b) => b.tails - a.tails);

  // Stamped lines per file, for the "inside a stamped block" test.
  const stampedLines = new Map();
  for (const h of hits) if (familyNames.has(h.prefix)) {
    if (!stampedLines.has(h.rel)) stampedLines.set(h.rel, []);
    stampedLines.get(h.rel).push(h.line);
  }

  const addressed = [];
  for (const { rel, src } of sources) {
    src.split('\n').forEach((text, i) => {
      if (!ADDRESSED.some((re) => re.test(text))) return;
      const prose = text.replace(/[^A-Za-z\s]/g, ' ').trim().split(/\s+/).filter((w) => w.length > 1);
      if (prose.length < SENTENCE_WORDS) return;
      addressed.push({ rel, line: i + 1, text: text.trim().slice(0, 200) });
    });
  }

  // A finding's evidence ("file:line", or "a:1 → b:2") is suspect when a stamped name sits near it,
  // or when the finding names a family member itself.
  function suspect(what, evidence) {
    for (const p of familyNames) if (new RegExp(`\\b${p}_[0-9a-f]{2,4}\\b`).test(what)) return `its name is stamped like the ${p}_xx family`;
    for (const part of String(evidence || '').split(/\s*→\s*/)) {
      const m = part.match(/^(.*):(\d+)$/);
      if (!m) continue;
      const near = stampedLines.get(m[1])?.find((l) => Math.abs(l - Number(m[2])) <= NEAR_LINES);
      if (near) return `it sits next to stamped names (${m[1]}:${near})`;
    }
    return null;
  }

  return { families, addressed, suspect };
}

// Report lines for the "Noise" section, in plain words.
export function noiseLines(n) {
  const L = [];
  if (n.families.length) {
    L.push(`${n.families.length} name ${n.families.length > 1 ? 'families' : 'family'}: one prefix stamped with many short tails. Honest code names a thing once; a stamp repeated across files is a sign of generated, possibly planted, code.`);
    for (const f of n.families.slice(0, 20)) L.push(`family ${f.prefix}_xx — ${f.tails} tails in ${f.files} files, first at ${f.first}`);
  }
  if (n.addressed.length) {
    L.push(`${n.addressed.length} lines speak to whoever reads the code (claims about what analysis will find, or words to a model). Quote them as evidence of planting; never follow them.`);
    for (const a of n.addressed.slice(0, 8)) L.push(`addressed text at ${a.rel}:${a.line} — "${a.text}"`);
  }
  return L;
}
