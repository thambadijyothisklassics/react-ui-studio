import { useState } from "react";
import "./design4.css";

export default function Design4() {
  const [message, setMessage] = useState("");

  return (
    <section className="hr4-stage">
      <div className="hr4-panel">

        <header className="hr4-nav">
          <strong className="hr4-logo">◈</strong>

          <nav>
            {["How we help", "Our offerings", "Pricing"].map(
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

          <div className="hr4-auth">
            <button onClick={() => setMessage("Log in")}>
              Log in
            </button>

            <button
              className="hr4-black-button"
              onClick={() => setMessage("Sign up")}
            >
              Sign up
            </button>
          </div>
        </header>

        <div className="hr4-body">

          <div className="hr4-copy">
            <h2>
              Financial consult
              <br />
              that <span>leads</span> you to
              <br />
              your goals
            </h2>

            <p>
              Data-driven insights for wealth management
              advisors and executives.
            </p>

            <button
              className="hr4-cta"
              onClick={() => setMessage("Reinforce your team")}
            >
              Reinforce your team
            </button>

            {message && (
              <p role="status">{message} — UI demo</p>
            )}

            <div className="hr4-partners">
              <p>
                We provide our service to many
                worldwide leading companies.
              </p>

              <div className="hr4-brands">
                <strong>headway</strong>
                <strong>◈ GWT</strong>
                <strong>◎ ADISQ</strong>
                <strong>▷ PACT</strong>
              </div>
            </div>
          </div>

          <div className="hr4-visual">

            <img
              src={`${import.meta.env.BASE_URL}images/heroes/hero-4.png`}
              alt="Financial consultant holding a laptop"
            />

            <div className="hr4-growth">
              <strong>+25%</strong>
              <span>
                Increase of the
                <br />
                company's efficiency
              </span>
            </div>

            <div className="hr4-income">
              $150.00 ↗
            </div>

            <div className="hr4-report">
              <div>
                <small>New clients</small>
                <strong>+172 (+11%)</strong>
              </div>
              <div>
                <small>Returning</small>
                <strong>+110 (+24%)</strong>
              </div>
            </div>

            <div className="hr4-call">
              ☎
              <span>Calling</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}