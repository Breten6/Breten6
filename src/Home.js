import { Link } from "react-router-dom";
import { parleoUrl } from "./work";
import "./Home.css";

function Introduction() {
  return (
    <section className="intro">
      <div>
        <p className="discipline">Computer Engineering · Waterloo</p>
        <h2>Bowen Shen<span>.</span></h2>
        <p className="summary">
          I’m a software developer working on embedded systems and web applications.
          Away from the keyboard, I play guitar and lift weights.
        </p>
        <div className="actions">
          <Link to="/projects">View projects <span aria-hidden="true">→</span></Link>
          <a href="mailto:b8shen@uwaterloo.ca">b8shen@uwaterloo.ca</a>
        </div>
      </div>
      <div className="spotlight">
        <div className="parleo-preview">
          <span className="reading-label">Parléo <span>French · Chat</span></span>
          <span className="passage" lang="fr"><mark>Je voudrais</mark> un café, s’il vous plaît.</span>
          <div className="parleo-actions">
            <a href={parleoUrl}>Open Parléo <span aria-hidden="true">↗</span></a>
            <Link className="try-reading" to="/projects?project=Parleo#vocabulary">Guided demo</Link>
          </div>
        </div>
        <a className="feature" href="https://github.com/Breten6/DesktopScreen">
          <img src={process.env.PUBLIC_URL + "/projects/desktopscreen.jpg"}
            alt="DesktopScreen showing the time and weather on its e-paper display" />
          <strong>DesktopScreen <span>GitHub ↗</span></strong>
        </a>
        <Link className="demo-link" to="/projects?project=DesktopScreen#refresh-lab">
          Try the e-paper demo <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Introduction />
      <footer className="site-note">
        <a href="https://github.com/Breten6/Breten6/blob/main/automation/REPORT.md">
          Built with OpenAI Codex
        </a>
        <span><b>Outer loop</b> Audit → Prioritize</span>
        <span><b>Inner loop</b> Code → Test → Refine</span>
      </footer>
    </>
  );
}
