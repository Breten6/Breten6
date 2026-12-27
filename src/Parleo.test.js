import { coverage, evaluateDraft } from "./Parleo";

test("the 20-word sample passes at 95% with one new form", () => {
  expect(coverage([])).toEqual({ hits: 16, percent: 80, count: 3, pass: false });
  expect(coverage(["musée"])).toMatchObject({ percent: 85, pass: false });
  expect(coverage(["métro"])).toMatchObject({ percent: 90, pass: false });
  expect(coverage(["musée", "fleuve"])).toEqual({ hits: 18, percent: 90, count: 1, pass: false });
  expect(coverage(["musée", "métro"])).toEqual({ hits: 19, percent: 95, count: 1, pass: true });
  expect(coverage(["musée", "métro", "fleuve"])).toMatchObject({ percent: 100, pass: true });
});

test("a third draft can pass coverage but exceed the new-word limit", () => {
  const edits = ["métro", "musée"];
  expect(evaluateDraft([], 1, edits)).toMatchObject({ total: 20, percent: 95, pass: true });
  expect(evaluateDraft([], 0, edits)).toMatchObject({ percent: 95, pass: false });
  expect(evaluateDraft(["fleuve"], 0, edits)).toMatchObject({ percent: 100, pass: true });
});
