import { Star } from "lucide-react";
import "./design7.css";

const members = [
  {
    name: "Lena Pearce",
    position: "position",
    image: "team-1.png",
    color: "#209bc1",
  },
  {
    name: "Sophia Bach",
    position: "position",
    image: "team-2.png",
    color: "#73bf69",
  },
  {
    name: "Arielle Copper",
    position: "position",
    image: "team-3.png",
    color: "#4aaa98",
  },
];

export default function Design7() {
  return (
    <section className="cd7-section">

      <div className="cd7-heading">
        <h2>OUR TEAM</h2>
        <div className="cd7-line" />

        <p>
          Lorem ipsum dolor sit amet, consectetur
          adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
          Ut enim ad minim veniam.
        </p>
      </div>

      <div className="cd7-grid">

        {members.map((member, index) => (
          <div
            className="cd7-item"
            key={member.name}
          >
            <div
              className="cd7-back"
              style={{ background: member.color }}
            />

            <article className="cd7-card">

              <img
                className="cd7-avatar"
                src={`${import.meta.env.BASE_URL}images/team/${member.image}`}
                alt={member.name}
              />

              <h3>{member.name}</h3>

              <span>{member.position}</span>

              <p>
                Lorem ipsum dolor sit amet,
                consectetur adipiscing elit,
                sed do eiusmod tempor.
              </p>

              {index === 1 && (
                <div className="cd7-star">
                  <Star
                    size={30}
                    fill="#ffc400"
                    color="#ffc400"
                  />
                </div>
              )}

            </article>
          </div>
        ))}

      </div>
    </section>
  );
}