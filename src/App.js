import React, { useCallback, useEffect, useRef } from "react";
import { Routes, Route, Link, useLocation, useNavigationType } from "react-router-dom";
import Home from "./Home";
import Projects from "./Projects";
import Other from "./other";
import Playlist from "./Playlist";
import MusicPlayer from "./MusicPlayer";
import "./App.css";


const pages = { "/": "Home", "/projects": "Projects", "/other": "Life", "/playlist": "Playlist" };
const targetTitle = "Bowen Shen";
const targetTitleNoSpaces = targetTitle.slice(1).replace(/ /g, "");

function MissingPage() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <section className="missing">
      <p className="discipline">404 / Bowen Shen</p>
      <h2>Page not found<span>.</span></h2>
      <p className="summary">This link may be out of date. Explore my engineering projects or return to the homepage.</p>
      <div className="actions">
        <Link to="/projects">View projects <span aria-hidden="true">→</span></Link>
        <Link to="/">Back home</Link>
      </div>
    </section>
  );
}

function App() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const previous = useRef({ pathname, hash: "" });
  const main = useRef(null);
  useEffect(() => {
    const page = pages[path] || "Page not found";
    document.title = path === "/" ? "Bowen Shen | Software Developer" : page + " | Bowen Shen";
    const from = previous.current;
    previous.current = { pathname, hash };
    const enteringLab = hash === "#refresh-lab" && from.hash !== hash;
    const returningHome = navigation === "POP" && path === "/" && from.hash === "#refresh-lab";
    const target = enteringLab
      ? main.current.querySelector("details[open] #refresh-lab")
      : returningHome && main.current.querySelector(".demo-link");
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    } else if (from.pathname !== pathname) {
      main.current.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, path, hash, navigation]);

  const animating = useRef(false);
  const animateTitle = useCallback(() => {
    const getRandomUppercaseLetter = () => {
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      return letters.charAt(Math.floor(Math.random() * letters.length));
    };
    if (animating.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animating.current = true;

    const title = document.querySelector(".animated-title");
    const letters = title.querySelectorAll("span.letter");
    const totalLetters = letters.length;
    const durationPerLetter = 100;
    const interval = 50; 

    letters.forEach((letter, index) => {
      const intervalId = setInterval(() => {
        letter.textContent = getRandomUppercaseLetter();
      }, interval);

      const stopDelay = durationPerLetter * (index + 1);

      setTimeout(() => {
        clearInterval(intervalId);
        letter.textContent = targetTitleNoSpaces.charAt(index).toUpperCase();
        if (index === totalLetters - 1) {
          animating.current = false;
        }
      }, stopDelay);
    });
  }, []);

  useEffect(() => {
    animateTitle();
  }, [animateTitle]);

  return (
    <div className="app">
      <a className="skip" href="#content">Skip to content</a>
      <header className="header">
        <h1 className="site-title" aria-label={targetTitle}>
          <Link to="/" aria-label="Bowen Shen home" onMouseEnter={animateTitle}>
            <span className="fixed-letter">B</span>
            <span className="animated-title">
              {targetTitle
                .slice(1)
                .split("")
                .map((char, index) => {
                  if (char === " ") {
                    return (
                      <span key={index} className="space">
                        &nbsp;
                      </span>
                    );
                  } else {
                    return (
                      <span key={index} className="letter">
                        {char.toUpperCase()}
                      </span>
                    );
                  }
                })}
            </span>
          </Link>
        </h1>
        <nav className="navbar">
          {Object.entries(pages).map(([url, label]) => (
            <Link key={url} to={url} aria-current={url === path ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="content" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/other" element={<Other />} />
          <Route path="/playlist" element={<Playlist />} />
          <Route path="*" element={<MissingPage />} />
        </Routes>
      </main>
      <MusicPlayer />
    </div>
  );
}

export default App;
