
import { useState } from "react";
import "./design7.css";

export default function LoginDesign7() {
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="lg7-section">
      <div className="lg7-card">
        <div className="lg7-diagonal" />

        <div className="lg7-welcome">
          <h2>
            {isRegister ? "JOIN US TODAY!" : "WELCOME BACK!"}
          </h2>

          <p>
            {isRegister
              ? "Create your account to get started."
              : "Already a Member? Please Login."}
          </p>
        </div>

        <form
          className="lg7-form"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(
              isRegister
                ? "Registration submitted — Demo"
                : "Login submitted — Demo"
            );
          }}
        >
          <h2>{isRegister ? "Sign Up" : "Login"}</h2>

          <div className="lg7-input">
            <span>♙</span>
            <input
              type="text"
              placeholder="Username"
              aria-label="Username"
              required
            />
          </div>

          {isRegister && (
            <div className="lg7-input">
              <span>✉</span>
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                required
              />
            </div>
          )}

          <div className="lg7-input">
            <span>♙</span>
            <input
              type="password"
              placeholder="Password"
              aria-label="Password"
              required
            />
          </div>

          <button type="submit" className="lg7-submit">
            {isRegister ? "Sign Up" : "Login"}
          </button>

          <p className="lg7-switch">
            {isRegister
              ? "Already have an account? "
              : "Don't have an account? "}

            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setMessage("");
              }}
            >
              {isRegister ? "Login" : "Sign Up"}
            </button>
          </p>

          <button
            type="button"
            className="lg7-forgot"
            onClick={() => setMessage("Password recovery demo")}
          >
            Forgot Password?
          </button>

          {message && (
            <p className="lg7-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
