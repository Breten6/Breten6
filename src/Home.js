import { Link } from "react-router-dom";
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
        <a className="feature" href="https://github.com/Breten6/DesktopScreen">
          <img src={process.env.PUBLIC_URL + "/projects/desktopscreen.jpg"}
            alt="DesktopScreen showing the time and weather on its e-paper display" />
          <strong>DesktopScreen <span>GitHub ↗</span></strong>
        </a>
        <span>ESP32 · E-paper · Firmware</span>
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
      <footer className="site-note" aria-labelledby="site-note-title">
        <div>
          <p className="discipline">Behind the build</p>
          <h2 id="site-note-title">How I iterate with Codex</h2>
        </div>
        <div>
          <p>
            I use this portfolio to experiment with AI-assisted development.
            I set the goals and keep a backlog in GitHub. On each scheduled run,
            OpenAI’s Codex agent reads the previous results, picks one improvement
            and tests the change in Chrome.
          </p>
          <p>
            For example, loading project photos only when you open a note
            raised the Projects page’s local Lighthouse performance score from 79 to 99.
            Codex records the results for the next run. I decide what goes live.
          </p>
          <a href="https://github.com/Breten6/Breten6/blob/main/automation/REPORT.md">
            Read the experiment report <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
