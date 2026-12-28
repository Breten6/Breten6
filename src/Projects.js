import Parleo from "./Parleo";
import RefreshLab from "./RefreshLab";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { work } from "./work";
import "./Projects.css";

const groups = ["All", "Embedded", "Systems", "Applications"];

function ShareLink({ repo, title }) {
  const [shown, setShown] = useState(false);
  const field = useRef(null);
  const url = new URL(process.env.PUBLIC_URL + "/projects", window.location.origin);
  url.searchParams.set("project", repo);
  useEffect(() => {
    if (shown) {
      field.current.focus();
      field.current.select();
    }
  }, [shown]);
  return (
    <div className="share">
      <button aria-expanded={shown} onClick={() => setShown(!shown)}>
        {shown ? "Hide link" : "Share link"}
      </button>
      {shown && <input ref={field} readOnly value={url.href}
        aria-label={"Link to " + title} onFocus={event => event.target.select()} />}
    </div>
  );
}

function Project({ project, number, expanded, toggle }) {
  const { title, repo, stack, image, summary, note, revision, file } = project;
  const url = "https://github.com/Breten6/" + repo;
  return (
    <article className="work" id={repo}>
      <span className="index" aria-hidden="true">0{number}</span>
      <div>
        <small>{stack}</small>
        <h3><a href={url}>{title} <span aria-hidden="true">↗</span></a></h3>
        <p>{summary}</p>
        {project.live && <a className="open-app" href={project.live}>Open {title} <span aria-hidden="true">↗</span></a>}
        <details open={expanded}>
          <summary onClick={event => {
            event.preventDefault();
            toggle(repo);
          }}>{project.live ? "Guided demo & engineering notes" : "Engineering notes"}</summary>
          <p>{note}</p>
          {repo === "DesktopScreen" && <RefreshLab />}
          {repo === "Parleo" && expanded && <Parleo />}
          {image && <img src={process.env.PUBLIC_URL + "/projects/" + image} alt="" loading="lazy" />}
          <a href={url + "/blob/" + revision + "/" + file}>Source · {file}</a>
          {expanded && <ShareLink repo={repo} title={title} />}
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("group");
  const expanded = params.getAll("project");
  const matches = work.filter(item => expanded.includes(item.repo));
  const filter = groups.includes(requested) && matches.every(item => item.group === requested)
    ? requested : "All";
  const entry = useRef(matches[0]?.repo);
  useEffect(() => {
    if (entry.current) document.getElementById(entry.current)?.scrollIntoView();
  }, []);

  function update(group, repos) {
    const next = new URLSearchParams(params);
    next.delete("project");
    next.delete("group");
    if (group !== "All") next.set("group", group);
    repos.forEach(repo => next.append("project", repo));
    setParams(next);
  }

  function toggle(repo) {
    const open = matches.map(item => item.repo);
    update(filter, open.includes(repo) ? open.filter(id => id !== repo) : [...open, repo]);
  }

  const visible = work.filter(item => filter === "All" || item.group === filter);
  return (
    <section className="catalog">
      <h2>Projects</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {groups.map(group =>
          <button key={group} aria-pressed={filter === group}
            onClick={() => update(group, matches.filter(item => group === "All" || group === item.group).map(item => item.repo))}>{group}</button>
        )}
      </div>
      <p role="status">{visible.length} projects</p>
      {visible.map(item => <Project number={work.indexOf(item) + 1} key={item.repo} project={item}
        expanded={expanded.includes(item.repo)} toggle={toggle} />)}
    </section>
  );
}
