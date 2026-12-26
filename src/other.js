import { useState } from "react";
import { Link } from "react-router-dom";
import "./Life.css";

export const milestones = [
  {
    id: 2,
    title: "2026 Fall Champions",
    description: "The Fear League · Ottawa",
    image: process.env.PUBLIC_URL + "/life/ottawa-the-fear-league-2026.jpg",
  },
  {
    id: 3,
    title: "225 lb Bench Press",
    image: process.env.PUBLIC_URL + "/life/bench-press-225-lb.jpg",
  },
  {
    id: 1,
    title: "Intramural Champion!",
    description: "Best team ever in universe",
    image: process.env.PUBLIC_URL+"/life/iso.jpeg",
  },
];

export default function Other() {
  const [index, setIndex] = useState(0);
  const photo = milestones[index];
  const change = delta => setIndex(i => (i + delta + milestones.length) % milestones.length);

  return (
    <section className="life">
      <div>
        <h2>Interests</h2>
        <p>Outside of engineering, I play guitar, lift weights and compete in team sports.</p>
        <Link to="/playlist">Listen to my playlist →</Link>
      </div>
      <figure aria-label="Sports photos" onKeyDown={event => {
        if (event.key === "ArrowLeft") change(-1);
        if (event.key === "ArrowRight") change(1);
      }}>
        <div className="photo"><img key={photo.id} alt={photo.title} src={photo.image} /></div>
        <figcaption>
          <div role="status">
            <small>0{index + 1} / 0{milestones.length}</small>
            <strong>{photo.title}</strong>
            {photo.description}
          </div>
          <div>
            <button aria-label="Previous photo" onClick={() => change(-1)}>←</button>
            <button aria-label="Next photo" onClick={() => change(1)}>→</button>
          </div>
        </figcaption>
      </figure>
      <div className="profile">
        <h3>About me</h3>
        <p>Bachelor of Applied Science<br />Computer Engineering<br />University of Waterloo</p>
        <div className="contacts">
          <a href="https://github.com/Breten6">GitHub</a>
          <a href="https://www.linkedin.com/in/bowen-shen-41715b17a/">LinkedIn</a>
          <a href="mailto:b8shen@uwaterloo.ca">Email</a>
        </div>
      </div>
    </section>
  );
}
