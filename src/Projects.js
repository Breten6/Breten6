import RefreshLab from "./RefreshLab";
import { useState } from "react";
import { work } from "./work";
import "./About.css";
import "./Projects.css";

function Project({ project, number }) {
  const { title, repo, stack, image, summary, note, revision, file } = project;
  const url = "https://github.com/Breten6/" + repo;
  return (
    <article className="work">
      <span className="index" aria-hidden="true">0{number}</span>
      <div>
        <small>{stack}</small>
        <h3><a href={url}>{title} <span aria-hidden="true">↗</span></a></h3>
        <p>{summary}</p>
        <details>
          <summary>Engineering notes</summary>
          <p>{note}</p>
          {repo === "DesktopScreen" && <RefreshLab />}
          <img src={process.env.PUBLIC_URL + "/projects/" + image} alt="" loading="lazy" />
          <a href={url + "/blob/" + revision + "/" + file}>Source · {file}</a>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = work.filter(item => filter === "All" || item.group === filter);
  return (
    <section className="catalog">
      <h2>Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {["All", "Embedded", "Systems", "Applications"].map(group =>
          <button key={group} aria-pressed={filter === group}
            onClick={() => setFilter(group)}>{group}</button>
        )}
      </div>
      <p role="status">{visible.length} projects</p>
      {visible.map(item => <Project number={work.indexOf(item) + 1} key={item.repo} project={item} />)}
    </section>
  );
}
