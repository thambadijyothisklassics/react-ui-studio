
import { useState } from "react";
import "./design6.css";

export default function RegistrationDesign6() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="rg6-section">
      <div className="rg6-card">

        <div className="rg6-header">
          <div className="rg6-shape rg6-shape-one" />
          <div className="rg6-shape rg6-shape-two" />

          <h2>
            {isLogin ? (
              <>Welcome<br />Back</>
            ) : (
              <>Create an<br />account</>
            )}
          </h2>
        </div>

        <form
          className="rg6-form"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Form submitted — Demo");
          }}
        >
          <button
            type="button"
            className="rg6-google"
            onClick={() =>
              setMessage("Google authentication demo")
            }
          >
            <span className="rg6-google-icon">G</span>
            Sign in with Google
          </button>

          <div className="rg6-divider">or</div>

          {!isLogin && (
            <div className="rg6-name-row">
              <input
                type="text"
                placeholder="First Name"
                aria-label="First Name"
                required
              />

              <input
                type="text"
                placeholder="Last Name"
                aria-label="Last Name"
                required
              />
            </div>
          )}

          <input
            className="rg6-email"
            type="email"
            placeholder="Email"
            aria-label="Email"
            required
          />

          <div className="rg6-password">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              aria-label="Password"
              minLength={6}
              required
            />

            <button
              type="button"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {showPassword && (
                  <path d="M3 3l18 18" />
                )}
              </svg>
            </button>
          </div>

          <button type="submit" className="rg6-submit">
            {isLogin ? "Log in" : "Create account"}
          </button>

          {!isLogin && (
            <p className="rg6-policy">
              Signing up for an account means you agree
              to the{" "}
              <button
                type="button"
                onClick={() =>
                  setMessage("Privacy policy demo")
                }
              >
                Privacy Policy
              </button>
              {" "}and{" "}
              <button
                type="button"
                onClick={() =>
                  setMessage("Terms of service demo")
                }
              >
                Terms of Service.
              </button>
            </p>
          )}

          <p className="rg6-login">
            {isLogin
              ? "Don't have an account? "
              : "Have an account? "}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? "Sign up here" : "Log in here"}
            </button>
          </p>

          {message && (
            <p className="rg6-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
