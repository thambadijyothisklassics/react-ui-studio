import { useState } from "react";
import "./design5.css";

export default function Design5() {
  const [message, setMessage] = useState("");

  return (
    <section className="hr5-stage">

      <div className="hr5-panel">

        <header className="hr5-nav">
          <strong className="hr5-logo">
            <span>F</span>Fri.
          </strong>

          <nav>
            {["Home", "About", "Join us", "Contact"].map(
              (name) => (
                <button
                  key={name}
                  onClick={() => setMessage(name)}
                >
                  {name}
                </button>
              )
            )}
          </nav>
        </header>

        <div className="hr5-body">

          <div className="hr5-copy">
            <h2>
              Find out
              <span>Social</span>
              Influencer
            </h2>

            <p>
              Find and connect with influencers, vloggers,
              journalists, PR specialists and everyday
              social media users across different niches
              to help grow your brand.
            </p>

            <button
              className="hr5-cta"
              onClick={() => setMessage("Find Influencer")}
            >
              Find Influencer
            </button>

            {message && (
              <p role="status">{message} — UI demo</p>
            )}

          </div>

          <div className="hr5-visual">

            <div className="hr5-image-frame">
              <img
                src={`${import.meta.env.BASE_URL}images/heroes/hero-5.png`}
                alt="Social influencer with headphones and skateboard"
              />
            </div>

            <div className="hr5-social hr5-instagram">
              ◎
            </div>

            <div className="hr5-social hr5-facebook">
              f
            </div>

            <div className="hr5-social hr5-youtube">
              ▶
            </div>

            <div className="hr5-social hr5-twitter">
              𝕏
            </div>

            <div className="hr5-decoration" />

          </div>

        </div>

      </div>

    </section>
  );
}