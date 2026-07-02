// ---------------------------------------------------------------------------
// Word banks
// ---------------------------------------------------------------------------

const adjectives = [
  "quiet", "restless", "golden", "silver", "distant", "fragile", "wild",
  "gentle", "endless", "hollow", "burning", "faded", "tender", "fierce",
  "weightless", "shattered", "luminous", "forgotten", "unspoken", "trembling",
];

const natureNouns = [
  "the ocean", "the moon", "the rain", "the wind", "the mountains",
  "the river", "the stars", "the horizon", "the tide", "the forest",
  "the sky", "the dawn", "the storm", "the shoreline", "the snow",
];

const abstractNouns = [
  "memory", "silence", "time", "hope", "sorrow", "longing", "wonder",
  "distance", "stillness", "desire", "doubt", "grace", "chaos", "peace",
];

const emotionNouns = [
  "heart", "soul", "mind", "chest", "hands", "bones", "voice",
];

const verbsPresent3rd = [
  "whispers", "aches", "wanders", "trembles", "waits", "breathes",
  "unravels", "drifts", "burns", "lingers", "falls apart", "holds still",
  "remembers", "forgets", "opens", "closes", "reaches out", "fades",
];

const verbsGerund = [
  "waiting", "burning", "drifting", "fading", "breaking", "healing",
  "wandering", "unraveling", "listening", "becoming",
];

const timeWords = [
  "tonight", "at dawn", "in silence", "once more", "again",
  "under the stars", "in the dark", "without warning", "so quietly",
];

const titleWords = [
  "Echoes", "Fragments", "Tides", "The Space Between", "What Remains",
  "Quiet Hours", "A Thousand Small Things", "Unfinished", "Afterglow",
  "The Weight of Light", "Somewhere Else", "Still Here",
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ---------------------------------------------------------------------------
// Line builders (free verse)
// ---------------------------------------------------------------------------

const lineBuilders = [
  () => `${capitalize(natureNouns[Math.floor(Math.random() * natureNouns.length)])} ${pick(verbsPresent3rd)} ${pick(timeWords)}`,
  () => `${capitalize(pick(adjectives))} ${pick(abstractNouns)} settles in my ${pick(emotionNouns)}`,
  () => `I carry ${pick(abstractNouns)} like ${pick(natureNouns)} carries light`,
  () => `Somewhere, ${pick(natureNouns)} is ${pick(verbsGerund)}, and so am I`,
  () => `My ${pick(emotionNouns)} is ${pick(adjectives)}, ${pick(timeWords)}`,
  () => `${capitalize(pick(abstractNouns))} and ${pick(abstractNouns)} share the same ${pick(emotionNouns)}`,
  () => `We are just ${pick(adjectives)} things, ${pick(verbsGerund)} toward the light`,
  () => `Even ${natureNouns[Math.floor(Math.random() * natureNouns.length)]} grows ${pick(adjectives)} ${pick(timeWords)}`,
];

function buildFreeVerse() {
  const lineCount = 5 + Math.floor(Math.random() * 3); // 5-7 lines
  const usedIndexes = new Set();
  const lines = [];

  while (lines.length < lineCount) {
    const idx = Math.floor(Math.random() * lineBuilders.length);
    // allow repeats only once all builders are used, keeps lines varied
    if (usedIndexes.has(idx) && usedIndexes.size < lineBuilders.length) continue;
    usedIndexes.add(idx);
    lines.push(lineBuilders[idx]());
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Rhyming quatrains (AABB)
// ---------------------------------------------------------------------------

const rhymePairs = [
  ["light", "night"],
  ["sky", "why"],
  ["rain", "again"],
  ["heart", "apart"],
  ["dream", "stream"],
  ["stone", "alone"],
  ["sea", "free"],
  ["fire", "desire"],
  ["stars", "scars"],
  ["home", "roam"],
];

const rhymeLineOpeners = [
  "Beneath the sky where shadows fall",
  "I heard a voice, both soft and small",
  "The world moves on, it always will",
  "And still my heart is never still",
  "Across the years, across the miles",
  "I learned to live in borrowed smiles",
  "The candle burns, the hour is late",
  "I never learned to simply wait",
];

function buildRhymingQuatrain() {
  const [rhymeA1, rhymeA2] = pick(rhymePairs);
  const [rhymeB1, rhymeB2] = pick(rhymePairs.filter((p) => p[0] !== rhymeA1));

  const line1 = `${pick(rhymeLineOpeners)}, like ${rhymeA1}`;
  const line2 = `${capitalize(pick(abstractNouns))} returns, but not the same, ${rhymeA2}`;
  const line3 = `${pick(rhymeLineOpeners)}, calling ${rhymeB1}`;
  const line4 = `${capitalize(pick(abstractNouns))} keeps its quiet vow, ${rhymeB2}`;

  return [line1, line2, line3, line4].join("\n");
}

// ---------------------------------------------------------------------------
// Haiku (5-7-5 curated fragments)
// ---------------------------------------------------------------------------

const haikuFive = [
  "autumn leaves let go",
  "the moon says nothing",
  "quiet morning fog",
  "a single candle",
  "waves forget the shore",
  "old paper lanterns",
  "the last warm sunlight",
];

const haikuSeven = [
  "drifting far from where we stood",
  "and yet the river remembers",
  "somewhere between sleep and dawn",
  "the silence learns to forgive",
  "time folds quietly inward",
  "nothing stays, and that is grace",
  "the world exhales, unhurried",
];

function buildHaiku() {
  const line1 = pick(haikuFive);
  const line2 = pick(haikuSeven);
  const line3 = pick(haikuFive.filter((l) => l !== line1));
  return [line1, line2, line3].join("\n");
}

// ---------------------------------------------------------------------------
// Poem assembly
// ---------------------------------------------------------------------------

const forms = [buildFreeVerse, buildRhymingQuatrain, buildHaiku];

function generatePoem() {
  const form = pick(forms);
  const body = form();
  const title = pick(titleWords);
  return { title, body };
}

// ---------------------------------------------------------------------------
// UI wiring
// ---------------------------------------------------------------------------

const generateBtn = document.getElementById("generateBtn");
const poemContainer = document.getElementById("poemContainer");
const poemTitleEl = document.getElementById("poemTitle");
const poemTextEl = document.getElementById("poemText");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");
const hint = document.getElementById("hint");

let currentPoem = null;

function renderPoem() {
  currentPoem = generatePoem();
  poemTitleEl.textContent = currentPoem.title;
  poemTextEl.textContent = currentPoem.body;
  poemContainer.classList.remove("hidden");
  hint.textContent = "Click the button again for a brand new poem.";

  // restart fade-in animation
  poemContainer.style.animation = "none";
  // eslint-disable-next-line no-unused-expressions
  poemContainer.offsetHeight;
  poemContainer.style.animation = null;
}

generateBtn.addEventListener("click", renderPoem);

copyBtn.addEventListener("click", async () => {
  if (!currentPoem) return;
  const fullText = `${currentPoem.title}\n\n${currentPoem.body}`;
  try {
    await navigator.clipboard.writeText(fullText);
    copyBtn.textContent = "✅ Copied";
  } catch (err) {
    copyBtn.textContent = "⚠️ Copy failed";
  }
  setTimeout(() => {
    copyBtn.textContent = "📋 Copy";
  }, 1500);
});

downloadBtn.addEventListener("click", () => {
  if (!currentPoem) return;
  const fullText = `${currentPoem.title}\n\n${currentPoem.body}\n`;
  const blob = new Blob([fullText], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${currentPoem.title.replace(/\s+/g, "-").toLowerCase()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

shareBtn.addEventListener("click", async () => {
  if (!currentPoem) return;
  const fullText = `${currentPoem.title}\n\n${currentPoem.body}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: currentPoem.title, text: fullText });
      return;
    } catch (err) {
      // user cancelled or share failed, fall through to clipboard copy
    }
  }
  try {
    await navigator.clipboard.writeText(fullText);
    shareBtn.textContent = "✅ Link copied";
    setTimeout(() => {
      shareBtn.textContent = "🔗 Share";
    }, 1500);
  } catch (err) {
    // no-op: sharing not supported in this environment
  }
});

// Generate a poem immediately on load so the page never feels empty.
renderPoem();
