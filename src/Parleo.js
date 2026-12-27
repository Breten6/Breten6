import { useState } from "react";
import "./Parleo.css";

const vocabulary = [
  { word: "métro", meaning: "subway", alternative: "bus", english: "bus" },
  { word: "musée", meaning: "museum", alternative: "parc", english: "park" },
  { word: "fleuve", meaning: "river", alternative: "lac", english: "lake" }
];

function draft(changes) {
  const [ride, place, water] = vocabulary.map(item => changes.includes(item.word)
    ? [item.alternative, item.english] : [item.word, item.meaning]);
  return {
    text: `Ce matin, je prends le ${ride[0]} avec mon frère. Le ${ride[0]} nous dépose près du ${place[0]} au bord du ${water[0]}.`,
    translation: `This morning I take the ${ride[1]} with my brother. The ${ride[1]} drops us off near the ${place[1]} by the ${water[1]}.`
  };
}

// The portfolio uses a small set of authored substitutions in place of a model.
export function evaluateDraft(known, limit, changes) {
  const { text, translation } = draft(changes);
  const tokens = text.match(/\p{L}+/gu);
  const missing = vocabulary.filter(({word}) => !known.includes(word) && tokens.includes(word));
  const hits = tokens.filter(token => !missing.some(item => item.word === token)).length;
  const percent = 100 * hits / tokens.length;
  const pass = percent >= 95 && missing.length <= limit;
  return { text, translation, missing, percent, pass, hits, total: tokens.length };
}

export function coverage(known) {
  const { hits, percent, missing, pass } = evaluateDraft(known, 1, []);
  return { hits, percent, count: missing.length, pass };
}

export default function Parleo() {
  const [known, setKnown] = useState([]);
  const [limit, setLimit] = useState(1);
  const [changes, setChanges] = useState([]);
  const [translated, setTranslated] = useState(false);
  const current = evaluateDraft(known, limit, changes);
  const { text, missing, percent, pass, hits, total } = current;
  const last = changes.length === 2;
  const next = missing[0];
  const status = pass ? "Ready" : last ? "Needs revision" : "Retry";
  const reset = () => {
    setKnown([]);
    setLimit(1);
    setChanges([]);
    setTranslated(false);
  };

  return (
    <section id="vocabulary" tabIndex={-1} className="reading" aria-label="Parléo story simulator">
      <div className="reading-label">Parléo <span>Story simulator · FR</span></div>
      <div className="drafts" aria-label="Draft history" role="group">
        {[0, 1, 2].map(i => (
          <button key={i} disabled={i > changes.length} aria-current={i === changes.length ? "step" : undefined}
            onClick={() => setChanges(changes.slice(0, i))}>
            Draft {i+1}
            {i <= changes.length && <strong>{evaluateDraft(known, limit, changes.slice(0,i)).percent}%</strong>}
          </button>
        ))}
      </div>
      <p className="passage" lang="fr">
        {text.split(/(\p{L}+)/gu).map((part, index) => {
          if (missing.some(item => item.word === part)) return <mark key={index}>{part}</mark>;
          const old = vocabulary.find(item => item.alternative === part && changes.includes(item.word));
          return old ? <ins key={index}>{part}</ins> : part;
        })}
      </p>
      <button className="translate" aria-expanded={translated} onClick={() => setTranslated(!translated)}>
        {translated ? "Hide English" : "Show English"}
      </button>
      {translated && <p className="english">{current.translation}</p>}
      <div className="review">
        <output>
          <b>{status}</b> {hits}/{total} known · {missing.length} new
        </output>
        <p>{pass ? "Both checks passed. This draft fits your vocabulary."
          : last ? "Three drafts used. Allow one new word or mark a word you know."
          : <>Replace <strong lang="fr">{next.word}</strong> with <strong lang="fr">{next.alternative}</strong>
            {percent < 95 ? " to reach at least 95% known words." : " to meet your new-word limit."}</>}</p>
        <button className="rewrite" onClick={() => pass || last ? setChanges([]) : setChanges([...changes, next.word])}>
          {pass || last ? "Back to first draft" : "Rewrite draft →"}
        </button>
      </div>
      <fieldset>
        <legend>Words you already know</legend>
        <div className="word-bank">
          {vocabulary.map(({word, meaning}) => {
            const selected = known.includes(word);
            return (
              <button key={word} aria-pressed={selected} onClick={() => {
                setKnown(selected ? known.filter(item => item !== word) : [...known, word]);
                setChanges([]);
              }}>
                <span aria-hidden="true">{selected ? "✓" : "+"}</span>{" "}
                <span lang="fr">{word}</span> · {meaning}
              </button>
            );
          })}
        </div>
        <label><input type="checkbox" checked={!limit} onChange={event => {
          setLimit(event.target.checked ? 0 : 1);
          setChanges([]);
        }} /> Allow no new words</label>
        <button className="restart" onClick={reset}>Reset sample</button>
      </fieldset>
    </section>
  );
}
