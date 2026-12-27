import { coverage } from "./Parleo";

test("the 20-word sample passes at 95% with one new form", () => {
  expect(coverage([])).toEqual({ hits: 17, percent: 85, count: 3, pass: false });
  expect(coverage(["musée"])).toMatchObject({ percent: 90, pass: false });
  expect(coverage(["musée", "train"])).toEqual({ hits: 19, percent: 95, count: 1, pass: true });
  expect(coverage(["musée", "train", "fleuve"])).toMatchObject({ percent: 100, pass: true });
});
