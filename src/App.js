import React, { useCallback, useEffect, useRef, useState } from "react";
import { Routes, Route, Link, useLocation, useNavigationType } from "react-router-dom";
import Home from "./Home";
import Projects from "./Projects";
import Other from "./other";
import Playlist from "./Playlist";
import MusicPlayer from "./MusicPlayer";
import "./App.css";


const pages = { "/": "Home", "/projects": "Projects", "/other": "Life", "/playlist": "Playlist" };
const targetTitle = "Bowen Shen";
const wordmark = targetTitle.toUpperCase();
const motionQuery = "(prefers-reduced-motion: reduce)";

function Wordmark() {
  const [text, setText] = useState(wordmark);
  const timer = useRef(null);

  const animate = useCallback(() => {
    if (timer.current !== null || window.matchMedia(motionQuery).matches) return;
    const started = performance.now();
    timer.current = setInterval(() => {
      const settled = Math.floor((performance.now() - started) / 100);
      let position = 0;
      const next = wordmark.replace(/[A-Z]/g, letter =>
        position++ <= settled ? letter : String.fromCharCode(65 + Math.floor(Math.random() * 26))
      );
      setText(next);
      if (settled >= position - 1) {
        clearInterval(timer.current);
        timer.current = null;
      }
    }, 50);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    function stop() {
      clearInterval(timer.current);
      timer.current = null;
      setText(wordmark);
    }
    preference.addEventListener("change", stop);
    animate();
    return () => {
      preference.removeEventListener("change", stop);
      clearInterval(timer.current);
      timer.current = null;
    };
  }, [animate]);

  return (
    <h1 className="site-title" aria-label={targetTitle}>
      <Link to="/" aria-label="Bowen Shen home" onMouseEnter={animate}>{text}</Link>
    </h1>
  );
}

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

const demoLinks = new Map([
  ["#refresh-lab", ".demo-link"],
  ["#vocabulary", ".parleo-preview"]
]);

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
    const enteringLab = demoLinks.has(hash) && from.hash !== hash;
    const returningHome = navigation === "POP" && path === "/" && demoLinks.has(from.hash);
    const target = enteringLab
      ? main.current.querySelector("details[open] " + hash)
      : returningHome && main.current.querySelector(demoLinks.get(from.hash));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: target.offsetHeight > window.innerHeight ? "start" : "center" });
    } else if (from.pathname !== pathname) {
      main.current.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, path, hash, navigation]);

  return (
    <div className="app">
      <a className="skip" href="#content">Skip to content</a>
      <header className="header">
        <Wordmark />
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
