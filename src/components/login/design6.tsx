
import { useState } from "react";
import "./design6.css";

export default function LoginDesign6() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="lg6-section">
      <div className="lg6-wave lg6-wave-one" />
      <div className="lg6-wave lg6-wave-two" />

      <div className="lg6-container">
        <div className="lg6-glass" />

        <div className="lg6-avatar">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="35" r="24" />
            <path d="M12 95 Q12 55 50 55 Q88 55 88 95 Z" />
          </svg>
        </div>

        <form
          className="lg6-form"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Login successful — Demo");
          }}
        >
          <h2>Sign In</h2>

          <div className="lg6-input">
            <span>♟</span>
            <input
              type="text"
              placeholder="Username"
              aria-label="Username"
              required
            />
          </div>

          <div className="lg6-input">
            <span>🔒</span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••••"
              aria-label="Password"
              required
            />

            <button
              type="button"
              className="lg6-eye"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "◉" : "◎"}
            </button>
          </div>

          <button type="submit" className="lg6-submit">
            LOGIN
          </button>

          <div className="lg6-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setMessage("Password recovery demo")}
            >
              Forgot password?
            </button>
          </div>

          {message && (
            <p className="lg6-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
