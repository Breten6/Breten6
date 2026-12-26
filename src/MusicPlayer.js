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

  useEffect(() => {
    const audio = audioRef.current;
    let active = true;
    if (playing) {
      setFailed(false);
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
  }, [audioRef, playing, setPlaying]);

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
        <input aria-label="Seek" type="range" min="0" max={duration} step="1" disabled={!duration}
          value={time} aria-valuetext={clock(time) + " of " + clock(duration)}
          onChange={event => {
            audioRef.current.currentTime = Number(event.target.value);
            setTime(Number(event.target.value));
          }} />
        {clock(duration)}
      </div>
      <div className="transport">
        <button aria-label="Previous track" onClick={() => skip(-1)}>⏮</button>
        <button onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
        <button aria-label="Next track" onClick={() => skip(1)}>⏭</button>
        <button aria-label={"Playback mode: " + mode} onClick={cycleMode}>{mode}</button>
      </div>
      <button className="dismiss" aria-label="Close player" onClick={close}>×</button>
      <audio ref={audioRef} src={song.audio} loop={mode === "Repeat one"}
        onLoadedMetadata={e => setDuration(e.target.duration)}
        onTimeUpdate={e => setTime(e.target.currentTime)}
        onEnded={() => skip(1)} />
    </section>
  );
}

export default function MusicPlayer() {
  const { currentSong } = useContext(MusicPlayerContext);
  return currentSong && <Player key={currentSong.id} song={currentSong} />;
}
