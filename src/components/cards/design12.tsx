import { useState } from "react";
import { CheckCircle, X } from "lucide-react";
import "./design12.css";

const imagePath = `${import.meta.env.BASE_URL}images/pricing/`;

const plans = [
  {
    id: "starter",
    name: "STARTER",
    image: "starter.png",
    price: 15,
    accounts: "2 Accounts",
    database: "Database Up to 10 GB",
    trial: "Bot Chat 7 days trial",
  },
  {
    id: "premium",
    name: "PREMIUM",
    image: "premium.png",
    price: 30,
    accounts: "5 Accounts",
    database: "Database Up to 50 GB",
    trial: "Bot Chat 15 days trial",
  },
  {
    id: "ultimate",
    name: "ULTIMATE",
    image: "ultimate.png",
    price: 50,
    accounts: "10 Accounts",
    database: "Database Up to 100 GB",
    trial: "Bot Chat 30 days trial",
  },
];

export default function Design12() {
  const [selectedPlan, setSelectedPlan] = useState<
    (typeof plans)[number] | null
  >(null);

  const [message, setMessage] = useState("");

  return (
    <section className="price12-section">

      <div className="price12-grid">

        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`price12-card ${plan.id}`}
          >

            <div className="price12-image">
              <img
                src={`${imagePath}${plan.image}`}
                alt={`${plan.name} illustration`}
              />
            </div>

            <div className="price12-content">

              <h2>{plan.name}</h2>

              <div className="price12-divider">
                ﹏﹏﹏﹏﹏
              </div>

              <ul>
                {[
                  plan.accounts,
                  plan.database,
                  plan.trial,
                ].map((feature) => (
                  <li key={feature}>
                    <CheckCircle
                      size={23}
                      strokeWidth={1.7}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="price12-price">
                <span>$</span>
                <strong>{plan.price}</strong>
                <small>/mo</small>
              </div>

            </div>

            <button
              className="price12-signup"
              onClick={() => {
                setSelectedPlan(plan);
                setMessage("");
              }}
            >
              Sign Up
            </button>

          </article>
        ))}

      </div>

      {selectedPlan && (
        <div
          className="price12-modal"
          onClick={() => setSelectedPlan(null)}
        >
          <form
            className="price12-modal-content"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              setMessage("Sign up demo completed!");
            }}
          >

            <button
              type="button"
              className="price12-close"
              aria-label="Close"
              onClick={() => setSelectedPlan(null)}
            >
              <X size={22} />
            </button>

            <h2>{selectedPlan.name}</h2>

            <p>
              ${selectedPlan.price} / month
            </p>

            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <button className="price12-confirm">
              Create Account
            </button>

            <small role="status">{message}</small>

          </form>
        </div>
      )}

    </section>
  );
}