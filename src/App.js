import React, { useCallback, useEffect, useRef } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import Home from "./Home";
import Projects from "./Projects";
import Other from "./other";
import Playlist from "./Playlist";
import MusicPlayer from "./MusicPlayer";
import "./App.css";


const targetTitle = "Bowen Shen";
const targetTitleNoSpaces = targetTitle.slice(1).replace(/ /g, "");

function App() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const main = useRef(null);
  useEffect(() => {
    const page = { "/projects": "Projects", "/other": "Life", "/playlist": "Playlist" }[pathname.replace(/\/$/, "")];
    document.title = page ? page + " | Bowen Shen" : "Bowen Shen | Software Developer";
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      main.current.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname]);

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
          <NavLink to="/">Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/other">Life</NavLink>
          <NavLink to="/playlist">Playlist</NavLink>
        </nav>
      </header>
      <main id="content" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/other" element={<Other />} />
          <Route path="/playlist" element={<Playlist />} />
        </Routes>
      </main>
      <MusicPlayer />
    </div>
  );
}

export default App;
