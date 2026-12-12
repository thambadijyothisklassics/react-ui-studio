
import { useState } from "react";
import "./design8.css";

const cubes = [1, 2, 3, 4, 5, 6, 7, 8];

export default function LoginDesign8() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="lg8-section">
      <div className="lg8-scene">

        {cubes.map((cube) => (
          <div
            key={cube}
            className={`lg8-float lg8-float-${cube}`}
            aria-hidden="true"
          >
            <div className="lg8-cube">
              <div className="lg8-face lg8-front" />
              <div className="lg8-face lg8-back" />
              <div className="lg8-face lg8-left" />
              <div className="lg8-face lg8-right" />
              <div className="lg8-face lg8-top" />
              <div className="lg8-face lg8-bottom" />
            </div>
          </div>
        ))}

        <form
          className="lg8-card"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Login successful — Demo");
          }}
        >
          <h2>Welcome Back!</h2>
          <p>Let's get work on track.</p>

          <div className="lg8-input">
            <input
              type="text"
              placeholder="Username"
              aria-label="Username"
              required
            />
          </div>

          <div className="lg8-input">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              aria-label="Password"
              required
            />

            <button
              type="button"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "◉" : "◎"}
            </button>
          </div>

          <button type="submit" className="lg8-submit">
            Log In
          </button>

          {message && (
            <p className="lg8-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
