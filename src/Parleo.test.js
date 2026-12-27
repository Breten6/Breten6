import { act } from "react";
import { createRoot } from "react-dom/client";
import Parleo from "./Parleo";

test("a quoted phrase stays linked to its lesson during recall", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const host = document.createElement("div");
  const root = createRoot(host);
  const click = selector => act(() => host.querySelector(selector).click());
  act(() => root.render(<Parleo />));
  click(".turn button");
  expect(host.querySelector(".study-panel h4").textContent).toContain("Vous prenez quoi");
  click(".study-primary");
  expect(host.querySelector(".study-primary").disabled).toBe(true);
  click(".bank button");
  expect(host.querySelector(".recall").textContent).not.toContain("Vous prenez quoi");
  click(".recall button");
  expect(host.querySelector(".recall").textContent).toContain("Vous prenez quoi");
  click(".recall button");
  expect(host.querySelector(".turn button").getAttribute("aria-pressed")).toBe("true");
  act(() => root.unmount());
});
