import { useEffect, useState } from "react";
import "./design4.css";

const slides = [
  {
    title: "Learning Focused",
    description:
      "A teach-to-fish experience for learners, not just easy answers.",
    image: "learning-1.png",
  },
  {
    title: "Learn Anywhere",
    description:
      "Discover a smarter way to learn at your own pace.",
    image: "learning-2.png",
  },
  {
    title: "Grow Together",
    description:
      "Build your knowledge and unlock new opportunities.",
    image: "learning-3.png",
  },
];

export default function Design4() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const base = `${import.meta.env.BASE_URL}images/learning/`;

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="lc4-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="lc4-track">
        {[-1, 0, 1].map((offset) => {
          const index =
            (active + offset + slides.length) % slides.length;

          const slide = slides[index];

          return (
            <article
              key={index}
              className={`lc4-card ${
                offset === 0 ? "lc4-active" : ""
              }`}
              onClick={() => setActive(index)}
            >
              <img
                src={`${base}${slide.image}`}
                alt={slide.title}
              />

              {offset === 0 && (
                <div className="lc4-content">
                  <h2>{slide.title}</h2>
                  <div className="lc4-bottom">
                    <span>[ 0{index + 1} ]</span>
                    <p>{slide.description}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="lc4-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            aria-label={`Show ${slide.title}`}
            className={active === index ? "active" : ""}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}