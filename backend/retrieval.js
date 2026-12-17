/* Loads portfolio.json and finds the sections that best match a question (BM25). */

const fs = require('fs');
const path = require('path');

function loadDocuments(file = path.join(__dirname, '../portfolio.json')) {
  return JSON.parse(fs.readFileSync(file, 'utf8')).sections;
}

const STOP = new Set(('the a an of to in on for and or is are was her his she he it what which who how do does did has have with about tell me you can '
  + 'le la les un une des de du et ou est sont son sa ses elle il que quoi quel quelle quels quelles qui comment avec sur pour dans parle moi tu peux a au aux en '
  + 'في من على عن هي هو ما هل مع').split(' '));

const normalize = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const tokenize = text => (normalize(text).match(/[\p{L}\p{N}+#]+/gu) || [])
  .filter(w => !STOP.has(w) && (w.length > 1 || w === 'c'))
  .map(w => (w.length > 4 ? w.replace(/(es|s)$/, '') : w));

function createIndex(documents) {
  // Titles and keywords count more than the body.
  const docs = documents.map(d => {
    const words = tokenize([d.title, d.title, d.keywords.join(' '), d.keywords.join(' '), d.content].join(' '));
    const tf = new Map();
    words.forEach(w => tf.set(w, (tf.get(w) || 0) + 1));
    return { ...d, tf, length: words.length };
  });
  const average = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;
  const df = new Map();
  docs.forEach(d => d.tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)));

  const score = (d, words) => words.reduce((sum, w) => {
    const f = d.tf.get(w) || 0;
    if (!f) return sum;
    const idf = Math.log(1 + (docs.length - df.get(w) + 0.5) / (df.get(w) + 0.5));
    return sum + idf * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.length / average));
  }, 0);

  const asText = list => list.map(d => `[${d.title}]\n${d.content}`).join('\n\n');

  return {
    size: docs.length,
    full: asText(docs),
    // Projects named in an answer, shown to the visitor as its sources.
    cited: answer => docs
      .filter(d => d.title.includes(' — ') && normalize(answer).includes(normalize(d.title.split(' — ')[0])))
      .map(d => d.title.split(' — ')[0])
      .slice(0, 4),
    search(question, topK = 4) {
      const words = [...new Set(tokenize(question))];
      const hits = docs.filter(d => !d.always)
        .map(d => ({ d, s: score(d, words) }))
        .filter(h => h.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, topK)
        .map(h => h.d);
      // The profile and the list of projects are always given, so general questions work in any language.
      const selected = [...docs.filter(d => d.always), ...hits];
      return {
        context: asText(selected),
        titles: hits.map(d => d.title),
      };
    },
  };
}

module.exports = { loadDocuments, createIndex };
