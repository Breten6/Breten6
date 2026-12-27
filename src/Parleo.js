import { useState } from "react";
import "./Parleo.css";

const sentence = "Ce matin, je prends le métro avec mon frère. Le métro nous dépose près du musée au bord du fleuve.";
const vocabulary = { métro: "subway", musée: "museum", fleuve: "river" };
const tokens = sentence.split(" ");

export function coverage(known) {
  const missing = tokens.map(token => token.replace(/[.,]/g, ""))
    .filter(word => vocabulary[word] && !known.includes(word));
  const hits = tokens.length - missing.length;
  const percent = 100 * hits / tokens.length;
  const count = new Set(missing).size;
  return { hits, percent, count, pass: percent >= 95 && count <= 1 };
}

export default function Parleo() {
  const [known, setKnown] = useState([]);
  const { hits, percent, count, pass } = coverage(known);
  return (
    <section id="vocabulary" tabIndex={-1} className="reading" aria-label="Parléo vocabulary demo">
      <div className="reading-label">Parléo <span>FR / 01</span></div>
      <p className="passage" lang="fr">
        {tokens.map((token, index) => {
          const word = token.replace(/[.,]/g, "");
          const marked = vocabulary[word] && !known.includes(word);
          return <span key={index}>{index > 0 && " "}{marked ? <mark>{token}</mark> : token}</span>;
        })}
      </p>
      <p>Select words you know. Each occurrence counts toward the 95% target. Only one distinct word can be new.</p>
      <div className="word-bank">
        {Object.entries(vocabulary).map(([word, translation]) => {
          const selected = known.includes(word);
          return (
            <button key={word} aria-pressed={selected} onClick={() =>
              setKnown(selected ? known.filter(item => item !== word) : [...known, word])}>
              <span aria-hidden="true">{selected ? "✓" : "+"}</span>{" "}
              <span lang="fr">{word}</span> · {translation}
            </button>
          );
        })}
      </div>
      <output>
        <strong>{percent}%</strong> {hits}/{tokens.length} known · {count} distinct new
        <b>{pass ? "Pass" : "Retry"}</b>
      </output>
      <progress aria-label="Vocabulary coverage" max="100" value={percent} />
      <button className="restart" disabled={!known.length} onClick={() => setKnown([])}>Reset sample</button>
    </section>
  );
}
