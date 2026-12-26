import { frame } from "./RefreshLab";

test("two five-update sequences end with full refreshes", () => {
  const ticks = Array.from({ length: 13 }, (_, i) => frame(i));
  expect(ticks.filter(t => t.full).map(t => t.time)).toEqual(["25:00", "24:54", "24:48"]);
  expect(ticks[1]).toEqual({time: "24:59", full: false});
});
