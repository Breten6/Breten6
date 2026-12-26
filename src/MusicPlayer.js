import { useContext, useEffect, useState } from "react";
import { MusicPlayerContext } from "./MusicPlayerContext";

function clock(value) {
  return Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2,"0");
}

function Player({ song }) {
  const { playing, setPlaying, mode, cycleMode, audioRef, skip, close } = useContext(MusicPlayerContext);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  function dismiss() {
    const target = document.querySelector('.track[aria-current="true"]')
      || document.querySelector('.lookup input')
      || document.getElementById("content");
    close();
    target?.focus();
  }

  useEffect(() => {
    setTime(0);
    setDuration(0);
    setFailed(false);
  }, [song.id]);

  useEffect(() => {
    const audio = audioRef.current;
    let active = true;
    if (playing) {
      setFailed(false);
      // A failed media element retains its error until the source is reloaded.
      if (audio.error) audio.load();
      audio.play().catch(() => {
        if (active) {
          setPlaying(false);
          setFailed(true);
        }
      });
    } else {
      audio.pause();
    }
    return () => { active = false; audio.pause(); };
  }, [audioRef, playing, setPlaying, song.id]);

  return (
    <section className="player" aria-label="Music player">
      <div className="now">
        <img src={song.cover} alt="" width="44" height="44" />
        <div aria-live="polite">
          <strong>{song.title}</strong>
          <span>{failed ? "Audio unavailable" : song.artist}</span>
        </div>
      </div>
      <div className="scrub">
        {clock(time)}
        <input aria-label="Seek" type="range" min="0" max={duration} step="1" disabled={failed || !duration}
          value={time} aria-valuetext={clock(time) + " of " + clock(duration)}
          onChange={event => {
            audioRef.current.currentTime = Number(event.target.value);
            setTime(Number(event.target.value));
          }} />
        {clock(duration)}
      </div>
      <div className="transport">
        <button aria-label="Previous track" onClick={() => skip(-1)}>⏮</button>
        <button onClick={() => setPlaying(!playing)}>{failed ? "Retry" : playing ? "Pause" : "Play"}</button>
        <button aria-label="Next track" onClick={() => skip(1)}>⏭</button>
        <button aria-label={"Playback mode: " + mode} onClick={cycleMode}>{mode}</button>
      </div>
      <button className="dismiss" aria-label="Close player" onClick={dismiss}>×</button>
      <audio key={song.id} ref={audioRef} src={song.audio} loop={mode === "Repeat one"}
        onError={() => {
          setPlaying(false);
          setFailed(true);
          setTime(0);
          setDuration(0);
        }}
        onLoadedMetadata={e => setDuration(e.target.duration)}
        onTimeUpdate={e => setTime(e.target.currentTime)}
        onEnded={() => skip(1)} />
    </section>
  );
}

export default function MusicPlayer() {
  const { currentSong } = useContext(MusicPlayerContext);
  return currentSong && <Player song={currentSong} />;
}
