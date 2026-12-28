import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

test("home links to work and contact under the Pages basename", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => root.render(
    <MemoryRouter basename="/Breten6" initialEntries={["/Breten6/"]}>
      <Home />
    </MemoryRouter>
  ));
  const links = Array.from(container.querySelectorAll("a"), a => a.getAttribute("href"));
  act(() => root.unmount());
  expect(links).toEqual(expect.arrayContaining([
    "https://github.com/Breten6/Breten6/blob/main/automation/REPORT.md",
    "https://parleo-practice.parleo.workers.dev/",
    "/Breten6/projects?project=Parleo#vocabulary",
    "/Breten6/projects?project=DesktopScreen#refresh-lab",
    "/Breten6/projects", "mailto:b8shen@uwaterloo.ca", "https://github.com/Breten6/DesktopScreen"
  ]));
});
