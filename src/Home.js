import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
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
      <a className="feature" href="https://github.com/Breten6/DesktopScreen">
        <img src={process.env.PUBLIC_URL + "/projects/desktopscreen.jpg"}
          alt="DesktopScreen showing the time and weather on its e-paper display" />
        <strong>DesktopScreen <span aria-hidden="true">↗</span></strong>
        <span>ESP32 · E-paper · Firmware</span>
      </a>
    </section>
  );
}
