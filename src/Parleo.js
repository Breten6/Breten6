import { useRef, useState } from "react";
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
  const [history, setHistory] = useState([]);
  const [step, setStep] = useState(0);
  const passage = useRef(null);
  const changes = history.slice(0, step);
  function startOver() {
    setHistory([]);
    setStep(0);
  }
  function rewrite(word) {
    setHistory([...changes, word]);
    setStep(step + 1);
    passage.current.focus({ preventScroll: true });
    passage.current.scrollIntoView({ block: "nearest" });
  }
  const [translated, setTranslated] = useState(false);
  const current = evaluateDraft(known, limit, changes);
  const { text, missing, percent, pass, hits, total } = current;
  const last = changes.length === 2;

  const status = pass ? "Ready" : last ? "Needs revision" : "Retry";
  const reset = () => {
    setKnown([]);
    setLimit(1);
    startOver();
    setTranslated(false);
  };

  return (
    <section id="vocabulary" tabIndex={-1} className="reading" aria-label="Parléo story simulator">
      <div className="reading-label">Parléo <span>Story simulator · FR</span></div>
      <div className="drafts" aria-label="Draft history" role="group">
        {[0, 1, 2].map(i => (
          <button key={i} disabled={i > history.length} aria-current={i === step ? "step" : undefined}
            onClick={() => setStep(i)}>
            Draft {i+1}
            {i <= history.length && <strong>{evaluateDraft(known, limit, history.slice(0,i)).percent}%</strong>}
          </button>
        ))}
      </div>
      <p ref={passage} tabIndex={-1} className="passage" lang="fr">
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
        <p>{pass ? "The story meets both limits. Compare the drafts above."
          : last && percent < 95 ? "One word appears twice. Go back and replace both occurrences in a single edit."
          : last ? "Coverage passed, but one word is still new. Try allowing one new word."
          : <>Choose a swap. Reach 95% with {limit ? "at most one new word" : "no new words"}. <strong>{2-step} {step ? "edit" : "edits"} left.</strong></>}</p>
        <div className="swaps">
          {pass || last
            ? <button className="rewrite" onClick={() => setStep(0)}>Back to first draft</button>
            : missing.map(({word, alternative}) =>
              <button className="rewrite" lang="fr" key={word} onClick={() => rewrite(word)}>
                {word} → {alternative}
              </button>)}
        </div>
      </div>
      <fieldset>
        <legend>Words you already know</legend>
        <div className="word-bank">
          {vocabulary.map(({word, meaning}) => {
            const selected = known.includes(word);
            return (
              <button key={word} aria-pressed={selected} onClick={() => {
                setKnown(selected ? known.filter(item => item !== word) : [...known, word]);
                startOver();
              }}>
                <span aria-hidden="true">{selected ? "✓" : "+"}</span>{" "}
                <span lang="fr">{word}</span> · {meaning}
              </button>
            );
          })}
        </div>
        <label><input type="checkbox" checked={!limit} onChange={event => {
          setLimit(event.target.checked ? 0 : 1);
          startOver();
        }} /> Allow no new words</label>
        <button className="restart" onClick={reset}>Reset sample</button>
      </fieldset>
    </section>
  );
}
