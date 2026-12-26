import { useState } from "react";
import "./RefreshLab.css";

export function frame(step) {
  const remaining = 25 * 60 - step;
  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");
  return { time: minutes + ":" + seconds, full: step % 6 === 0 };
}

export default function RefreshLab() {
  const [step, setStep] = useState(0);
  const { time, full } = frame(step);
  const status = full ? "Full refresh" : "Partial refresh " + step % 6 + " of 5";
  return (
    <section id="refresh-lab" tabIndex={-1} className="lab" aria-label="E-paper simulator">
      <div className="panel" aria-hidden="true">
        <span>FOCUS</span>
        <strong>{time}</strong>
        <span>200 × 200</span>
        <div className={full ? "boundary full" : "boundary digits"} />
      </div>
      <div>
        <h4>Try an e-paper refresh</h4>
        <p>Step through the first 12 seconds. The dashed outline shows which part of the screen updates in this simplified model.</p>
        <output>{time} · {status}</output>
        <div className="steps" aria-hidden="true">
          {Array.from({length: 13}, (_, i) =>
            <span key={i} className={i === step ? "current" : ""}>{i % 6 === 0 ? "F" : "·"}</span>
          )}
        </div>
        <button onClick={() => setStep(step + 1)} disabled={step === 12}>Next second</button>
        <button onClick={() => setStep(0)}>Reset</button>
      </div>
    </section>
  );
}
