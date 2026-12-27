import { useLayoutEffect, useRef, useState } from "react";
import "./Parleo.css";

// Original, scripted turns. The portfolio never contacts a learner's study server.
const lessons = [
  {
    title: "Café",
    replies: [
      ["Sur place, merci.", "Installez-vous, je vous apporte votre café."],
      ["À emporter, merci.", "Bien sûr. Voici votre café, bonne journée !"]
    ],
    prompt: "Help me order coffee in French. Play the barista.",
    lines: [
      { text: "Bonjour ! Vous prenez quoi ?", phrase: "Vous prenez quoi ?", meaning: "What would you like?", tip: "Prendre literally means “to take.” At a café, it means to order something.", example: "Je prends un thé.", translation: "I’ll have tea." },
      { text: "Je voudrais un café, s’il vous plaît.", phrase: "Je voudrais", meaning: "I would like", tip: "Voudrais is the conditional of vouloir. It softens a request compared with je veux.", example: "Je voudrais un verre d’eau.", translation: "I’d like a glass of water." },
      { text: "Sur place ou à emporter ?", phrase: "à emporter", meaning: "to go", tip: "Sur place means you’ll stay. À emporter means you’ll take your order away.", example: "Deux cafés à emporter, merci.", translation: "Two coffees to go, thanks." }
    ]
  },
  {
    title: "Train station",
    replies: [
      ["À quelle heure ?", "À huit heures vingt. Vous avez encore dix minutes."],
      ["Où est la voie cinq ?", "Tout droit, puis à gauche après les escaliers."]
    ],
    prompt: "Practice buying a train ticket with me. Play the ticket agent.",
    lines: [
      { text: "Vous allez où ?", phrase: "Vous allez où ?", meaning: "Where are you going?", tip: "In spoken French, the question word often stays at the end. Où means where.", example: "Tu vas où ce soir ?", translation: "Where are you going tonight?" },
      { text: "Un aller simple pour Lyon, s’il vous plaît.", phrase: "Un aller simple", meaning: "A one-way ticket", tip: "Aller is the outward journey. For a round trip, ask for un aller-retour.", example: "Un aller simple pour Nice, merci.", translation: "A one-way ticket to Nice, thanks." },
      { text: "Le train part de la voie cinq.", phrase: "la voie", meaning: "the track", tip: "At a station, voie identifies the train track. Quai refers to the platform you stand on.", example: "Le train arrive voie trois.", translation: "The train is arriving on track three." }
    ]
  }
];

export default function Parleo() {
  const [lesson, setLesson] = useState(lessons[0]);
  const [replies, setReplies] = useState({});
  const reply = replies[lesson.title];
  const [selected, setSelected] = useState(null);
  const [examples, setExamples] = useState([]);
  const [bank, setBank] = useState([]);
  const [practice, setPractice] = useState(false);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const card = bank[index];
  const panel = useRef(null);
  const origin = useRef(null);

  const restore = useRef(false);
  useLayoutEffect(() => {
    if (restore.current) {
      origin.current?.focus();
      restore.current = false;
    }
  }, [practice]);

  function focusPanel() {
    panel.current.focus({ preventScroll: true });
    panel.current.scrollIntoView?.({ block: "nearest" });
  }

  function returnToChat() {
    restore.current = true;
    setPractice(false);
  }

  function startPractice() {
    setIndex(0);
    setRevealed(false);
    setPractice(true);
    focusPanel();
  }

  return (
    <section id="vocabulary" tabIndex={-1} className="study" aria-label="Parléo guided Chat demo">
      <div className="study-head">
        <strong>Parléo</strong><span>Guided demo · Sample replies</span>
      </div>
      <div className="study-layout">
        <div className="thread" hidden={practice}>
          <div className="lesson-picker" role="group" aria-label="Choose a lesson">
            {lessons.map(item => <button key={item.title} aria-pressed={item === lesson}
              onClick={event => {
                setLesson(item);
                setSelected(null);
                origin.current = event.currentTarget;
              }}>{item.title}</button>)}
          </div>
          <p className="request">{lesson.prompt}</p>
          <div className="thread-title">Chat · Sample dialogue</div>
          {lesson.lines.map((line, i) => {
            const [before, after] = line.text.split(line.phrase);
            return (
              <p key={line.phrase} className="turn">
                <span>{i === 1 ? "You" : lesson === lessons[0] ? "Barista" : "Agent"}</span>
                <span lang="fr">{before}<button aria-pressed={selected === line}
                  onClick={event => {
                    origin.current = event.currentTarget;
                    setSelected(line);
                    focusPanel();
                  }}>{line.phrase}</button>{after}</span>
              </p>
            );
          })}
          <div className="reply-options">
            <div className="thread-title">Your reply</div>
            {lesson.replies.map(option => (
              <button key={option[0]} lang="fr" aria-pressed={reply === option}
                onClick={() => setReplies({ ...replies, [lesson.title]: option })}>{option[0]}</button>
            ))}
            <div aria-live="polite">{reply && <p lang="fr">{reply[1]}</p>}</div>
          </div>
        </div>
        <div className="study-panel" ref={panel} tabIndex={-1} aria-label="Study tools" role="group">
          {practice ? (
            <div className="recall" aria-live="polite">
              <div className="thread-title">Recall the French · {index+1} / {bank.length}</div>
              <h4>{card.meaning}</h4>
              {revealed && <><p lang="fr">{card.phrase}</p><p lang="fr">{card.example}</p></>}
              <button className="study-primary" onClick={() => {
                if (!revealed) setRevealed(true);
                else if (index + 1 < bank.length) { setIndex(index+1); setRevealed(false); }
                else returnToChat();
              }}>{!revealed ? "Reveal answer" : index+1 < bank.length ? "Next phrase" : "Finish"}</button>
              <button onClick={returnToChat}>Back to Chat</button>
            </div>
          ) : (
            <>
              <div className="thread-title">Side Chat</div>
              <div aria-live="polite">
                {selected ? (
                  <>
                    <h4 lang="fr">“{selected.phrase}”</h4>
                    <p><strong>{selected.meaning}</strong></p>
                    <p>{selected.tip}</p>
                    {examples.includes(selected) ?
                      <div className="example"><p lang="fr">{selected.example}</p><p>{selected.translation}</p></div> :
                      <button onClick={() => setExamples([...examples, selected])}>How else can I use it?</button>}
                    <button className="study-primary" disabled={bank.includes(selected)}
                      onClick={() => setBank([...bank, selected])}>
                      {bank.includes(selected) ? "Saved ✓" : "Save to word bank"}
                    </button>
                  </>
                ) : (
                  <>
                    <h4>Ask about a phrase</h4>
                    <p>Pick a highlighted phrase in Chat. Explore its meaning here without losing your place.</p>
                  </>
                )}
              </div>
              <div className="bank">
                <div className="thread-title">Word bank · {bank.length}</div>
                {bank.length ? <>
                  <p lang="fr">{bank.map(item => item.phrase).join(" · ")}</p>
                  <button className="study-primary" onClick={startPractice}>Practice saved phrases →</button>
                </> : <p>Save phrases from either lesson to practice recall.</p>}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
