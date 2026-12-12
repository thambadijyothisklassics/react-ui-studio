import { useEffect, useState } from "react";
import "./design7.css";

const base = `${import.meta.env.BASE_URL}images/animations/`;

const steps = [
  {
    title: "Create Your Free Account",
    description:
      "Sign up in less than a minute — no credit card required. Just enter your email and you're in.",
    image: "loobi-step-1.png",
  },
  {
    title: "Add Your First Client and Send an Invoice",
    description:
      "Add your client's info, customize your invoice and send it in one click. It's fast, clean and professional.",
    image: "loobi-step-2.png",
  },
  {
    title: "Track Everything From Your Dashboard",
    description:
      "Stay in control with real-time updates on payments, client status and cash flow — all from one central dashboard.",
    image: "loobi-step-3.png",
  },
];

export default function AnimationDesign7() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActive((previous) => (previous + 1) % steps.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="lt7-section">
      <div className="lt7-container">

        <header className="lt7-header">
          <span className="lt7-eyebrow">
            HOW TO GET STARTED
          </span>

          <h1>
            Get Started in Three
            <br />
            Simple Steps
          </h1>

          <p>
            No setup headaches. Loobi makes it easy to
            launch, manage and grow your business.
          </p>
        </header>

        <div className="lt7-timeline">

          <div className="lt7-line">
            <div
              className="lt7-progress"
              style={{
                height: `${(active / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>

          {steps.map((step, index) => (
            <article
              key={step.title}
              className={`lt7-row
                ${index % 2 !== 0 ? "lt7-reverse" : ""}
                ${active === index ? "lt7-active" : ""}
                ${active >= index ? "lt7-completed" : ""}
              `}
            >
              <div className="lt7-copy">

                <button
                  type="button"
                  className="lt7-step-label"
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  Step {index + 1}
                </button>

                <h2>{step.title}</h2>

                <p>{step.description}</p>

              </div>

              <div className="lt7-marker">
                <button
                  type="button"
                  className="lt7-dot"
                  onClick={() => setActive(index)}
                  aria-label={`Activate step ${index + 1}`}
                  aria-pressed={active === index}
                />
              </div>

              <div className="lt7-visual">
                <img
                  src={`${base}${step.image}`}
                  alt={step.title}
                />
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}