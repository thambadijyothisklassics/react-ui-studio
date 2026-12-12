
import { useState } from "react";
import "./design4.css";

export default function RegistrationDesign4() {
  const [isLogin, setIsLogin] = useState(false);
  const [message, setMessage] = useState("");

  function switchMode() {
    setIsLogin(!isLogin);
    setMessage("");
  }

  return (
    <section className="rg4-section">
      <div className="rg4-background" />

      <div className="rg4-wrapper">
        <div className="rg4-picture">
          <div className="rg4-mountain rg4-mountain-one" />
          <div className="rg4-mountain rg4-mountain-two" />
          <div className="rg4-water" />

          <div className="rg4-picture-content">
            <h1>
              SIGN
              <br />
              {isLogin ? "IN" : "UP"}
            </h1>

            <button type="button" onClick={switchMode}>
              {isLogin ? "SIGN UP" : "SIGN IN"}
            </button>
          </div>
        </div>

        <form
          className="rg4-form"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Form submitted — Demo");
          }}
        >
          <button
            type="button"
            className="rg4-switch"
            aria-label="Switch form"
            onClick={switchMode}
          >
            ↔
          </button>

          <div className="rg4-field">
            <label>
              E-MAIL
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </label>
          </div>

          <div className="rg4-field">
            <label>
              PASSWORD
              <input
                type="password"
                placeholder="Enter your password"
                minLength={6}
                required
              />
            </label>
          </div>

          {!isLogin && (
            <label className="rg4-terms">
              <input type="checkbox" required />
              I agree to the terms of service
            </label>
          )}

          <div className="rg4-actions">
            <button type="submit">
              {isLogin ? "SIGN IN" : "SIGN UP"}
            </button>

            <button type="button" onClick={switchMode}>
              {isLogin ? "Create account" : "Already a member?"}
            </button>
          </div>

          {message && (
            <p className="rg4-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
