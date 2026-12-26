import { useContext, useState } from "react";
import { MusicPlayerContext } from "./MusicPlayerContext";
import { playlist } from "./tracks";
import "./Playlist.css";

export default function Playlist() {
  const { currentSong, playing, select } = useContext(MusicPlayerContext);
  const [query, setQuery] = useState("");
  const results = playlist.filter(song =>
    (song.title + " " + song.artist).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section className="library">
      <h2>Playlist</h2>
      <div className="lookup">
        <input type="search" value={query} aria-label="Search by title or artist"
          placeholder="Search by title or artist" onChange={e => setQuery(e.target.value)} />
        {query && <button onClick={() => setQuery("")}>Clear</button>}
      </div>
      <p role="status">{results.length ? results.length + (results.length === 1 ? " track" : " tracks") : "No tracks found. Try a different title or artist."}</p>
      {results.map(song => {
        const active = currentSong?.id === song.id;
        const action = active && playing ? "Pause" : "Play";
        return (
          <button className="track" key={song.id} onClick={() => select(song)}
            aria-current={active ? "true" : undefined}
            aria-label={action + " track " + song.id + ", " + song.title + " by " + song.artist}>
            <small>{String(song.id).padStart(2,"0")}</small>
            <strong>{song.title}</strong>
            <span>{song.artist}</span>
            <span aria-hidden="true">{action}</span>
          </button>
        );
      })}
    </section>
  );
}
