import { createContext, useRef, useState } from "react";
import { playlist } from "./tracks";

export const MusicPlayerContext = createContext();

export function shuffled(tracks, first) {
  const rest = tracks.filter(track => track.id !== first.id);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [first, ...rest];
}

export function MusicPlayerProvider({ children }) {
  const [currentSong, setSong] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState("In order");
  const [queue, setQueue] = useState(playlist);
  const audioRef = useRef(null);

  function select(song) {
    if (song.id === currentSong?.id) {
      setPlaying(!playing);
    } else {
      setSong(song);
      setPlaying(true);
    }
  }

  function cycleMode() {
    const next = { "In order": "Shuffle", Shuffle: "Repeat one", "Repeat one": "In order" }[mode];
    setQueue(next === "Shuffle" ? shuffled(playlist, currentSong) : playlist);
    setMode(next);
  }

  function skip(direction) {
    const index = queue.findIndex(track => track.id === currentSong.id);
    if (direction < 0 && (audioRef.current.currentTime > 5 || (index === 0 && mode !== "Shuffle"))) {
      audioRef.current.currentTime = 0;
    } else {
      setSong(queue[(index + direction + queue.length) % queue.length]);
    }
    setPlaying(true);
  }

  function close() {
    audioRef.current.pause();
    setPlaying(false);
    setSong(null);
    setMode("In order");
    setQueue(playlist);
  }

  return (
    <MusicPlayerContext.Provider value={{
      currentSong, playing, setPlaying, mode, cycleMode, audioRef, select, skip, close
    }}>
      {children}
    </MusicPlayerContext.Provider>
  );
}
