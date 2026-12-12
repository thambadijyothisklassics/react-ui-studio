import { useState } from "react";
import "./design4.css";

export default function Design4() {
  const [signIn, setSignIn] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="sl4-section">

      <div className={`sl4-panel ${signIn ? "active" : ""}`}>

        <form
          className="sl4-form sl4-signin"
          inert={!signIn}
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Sign in demo completed.");
          }}
        >
          <h2>Sign In</h2>

          <div className="sl4-social">
            {["G", "f", "◉", "in"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <small>or use your email password</small>

          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button
            type="button"
            className="sl4-forgot"
            onClick={() => setMessage("Password reset demo")}
          >
            Forgot your password?
          </button>

          <button className="sl4-submit">SIGN IN</button>
          <p role="status">{signIn ? message : ""}</p>
        </form>

        <form
          className="sl4-form sl4-signup"
          inert={signIn}
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Registration demo completed.");
          }}
        >
          <h2>Create Account</h2>

          <div className="sl4-social">
            {["G", "f", "◉", "in"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <small>or use your email for registration</small>

          <input placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input
            type="password"
            placeholder="Password"
            minLength={8}
            required
          />

          <button className="sl4-submit">SIGN UP</button>
          <p role="status">{!signIn ? message : ""}</p>
        </form>

        <div className="sl4-overlay">

          <h2>{signIn ? "Hello, Friend!" : "Welcome Back!"}</h2>

          <p>
            {signIn
              ? "Register with your personal details to use all of our site features."
              : "Enter your personal details to use all of our site features."}
          </p>

          <button
            onClick={() => {
              setSignIn(!signIn);
              setMessage("");
            }}
          >
            {signIn ? "SIGN UP" : "SIGN IN"}
          </button>

        </div>

      </div>

    </section>
  );
}