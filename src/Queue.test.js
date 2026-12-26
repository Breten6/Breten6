import { shuffled } from "./MusicPlayerContext";
import { playlist } from "./tracks";

test("shuffle starts with the selected entry and preserves repeated tracks", () => {
  const ids = playlist.map(song => song.id);
  const queue = shuffled(playlist, playlist[5]);
  expect(queue[0]).toBe(playlist[5]);
  expect(queue.map(song => song.id).sort()).toEqual([...ids].sort());
  expect(playlist.map(song => song.id)).toEqual(ids);
  expect(new Set(ids).size).toBe(ids.length);
});
