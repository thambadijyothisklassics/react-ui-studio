import { useState } from "react";
import "./design3.css";

export default function Design3() {
  const [message, setMessage] = useState("");

  return (
    <section className="hr3-stage">
      <div className="hr3-panel">

        <header className="hr3-nav">
          <strong className="hr3-logo">
            <span>◉</span> Connecto
          </strong>

          <nav>
            {["Home", "Features", "Communities", "Blog", "About"].map(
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

          <button
            className="hr3-signup"
            onClick={() => setMessage("Sign up")}
          >
            Sign up
          </button>
        </header>

        <div className="hr3-image">
          <img
            src={`${import.meta.env.BASE_URL}images/heroes/hero-3.png`}
            alt="Connecto community members"
          />

          <div className="hr3-notification">
            <span className="hr3-notification-icon">✦</span>
            <div>
              <strong>New Connection</strong>
              <small>Alex joined your circle</small>
            </div>
          </div>
        </div>

        <div className="hr3-copy">

          <div className="hr3-content">
            <h2>
              Connect beyond
              <br />
              the surface
            </h2>

            <p>
              Join a vibrant community where authentic
              connections thrive. Discover your people,
              share your world, and grow together in a
              space designed for real interaction.
            </p>

            <div className="hr3-actions">
              <button
                onClick={() => setMessage("Get Started")}
              >
                Get Started - It's Free
              </button>

              <button
                className="hr3-secondary"
                onClick={() => setMessage("Explore Communities")}
              >
                Explore Communities
              </button>
            </div>

            {message && (
              <p role="status">{message} — UI demo</p>
            )}
          </div>

          <div className="hr3-stats">
            <div>
              <strong>50k</strong>
              <span>Active<br />Members</span>
            </div>

            <div>
              <strong>1M+</strong>
              <span>Messages<br />Shared</span>
            </div>

            <div>
              <strong>100+</strong>
              <span>Active<br />Communities</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}