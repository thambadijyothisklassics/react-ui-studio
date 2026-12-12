import { useState } from "react";
import { PlayCircle, Rocket, X } from "lucide-react";
import "./design9.css";

export default function Design9() {
  const [modal, setModal] = useState("");

  return (
    <section className="sm9-section">

      <div className="sm9-decoration one" />
      <div className="sm9-decoration two" />

      <div className="sm9-panel">

        <header className="sm9-navbar">
          <div className="sm9-logo">
            <span>S</span>
            Socialised
          </div>

          <nav>
            {["Home", "Features", "Pricing", "Testimonials"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => setModal(item)}
                >
                  {item}
                </button>
              )
            )}
          </nav>

          <button
            className="sm9-outline"
            onClick={() => setModal("Our Portfolio")}
          >
            Our Portfolio
          </button>
        </header>

        <div className="sm9-hero">

          <div className="sm9-content">

            <h2>
              <Rocket className="sm9-rocket" />
              Your Social
              <br />
              Media Solution.
            </h2>

            <p>
              We are ready and can plan, execute, and track
              social media marketing campaigns. Customize
              and craft your content from multiple sources.
            </p>

            <div className="sm9-actions">
              <button
                className="sm9-primary"
                onClick={() => setModal("Get Started")}
              >
                Get Started
              </button>

              <button
                className="sm9-video"
                onClick={() => setModal("Watch Video")}
              >
                <PlayCircle size={23} />
                Watch Video
              </button>
            </div>

            <div className="sm9-brands">
              <strong className="google">Google</strong>
              <strong className="medium">Medium</strong>
              <strong className="linkedin">
                Linked<span>in</span>
              </strong>
              <strong className="meta">∞ Meta</strong>
              <strong className="adobe">Adobe</strong>
              <strong className="slack">✣ slack</strong>
            </div>

          </div>

          <div className="sm9-visual">
            <img
              src={`${import.meta.env.BASE_URL}images/heroes/socialised.png`}
              alt="Social media marketing professional"
            />
          </div>

        </div>

        {modal && (
          <div className="sm9-modal">
            <div>
              <button
                aria-label="Close"
                onClick={() => setModal("")}
              >
                <X />
              </button>

              <h3>{modal}</h3>
              <p>Socialised — UI demonstration</p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}