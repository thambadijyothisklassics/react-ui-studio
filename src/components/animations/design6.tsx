import { useEffect, useState } from "react";
import { Pill, ScanLine, MessageCircle, ArrowDownRight } from "lucide-react";
import "./design6.css";

const steps = [
  {
    icon: Pill,
    title: "Order Your Test Kit",
    description:
      "Choose a DNA, BP, or wellness kit. We'll deliver it straight to your doorstep.",
  },
  {
    icon: ScanLine,
    title: "Collect & Return",
    description:
      "Follow easy instructions to collect your sample. Use the prepaid mailer to send it back.",
  },
  {
    icon: MessageCircle,
    title: "Get Secure Results Online",
    description:
      "Your results are reviewed by certified labs and shared securely via your personal dashboard.",
  },
];

export default function AnimationDesign6() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hw6-section">
      <div className="hw6-container">
        <header className="hw6-heading">
          <span>Simple Steps</span>
          <h1>How it works</h1>
          <p>No confusion or delays. Just fast and reliable testing.</p>
        </header>

        <div className="hw6-grid">
          <div className="hw6-visual">
            <img
              className="hw6-photo"
              src={`${import.meta.env.BASE_URL}images/services/testing-consultant.png`}
              alt="Testing consultant"
            />

            <div className="hw6-floating-label">
              {["Order Your Kit", "Collect Sample", "View Results"][active]}
              <ArrowDownRight size={18} />
            </div>

            <div className="hw6-dashboard">
              <h4>Test Kits</h4>

              <div className="hw6-kits">
                {Array.from({ length: 8 }, (_, index) => (
                  <div className="hw6-kit" key={index}>
                    <Pill size={20} />
                    <span />
                    <small />
                  </div>
                ))}
              </div>

              <div className="hw6-dashboard-bottom" />
            </div>
          </div>

          <div className="hw6-steps">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <button
                  type="button"
                  key={step.title}
                  className={`hw6-step ${
                    active === index ? "hw6-active" : ""
                  }`}
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  <div className="hw6-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <div className="hw6-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}