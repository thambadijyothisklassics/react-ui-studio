import { useState } from "react";
import {
  Armchair,
  Camera,
  ShoppingBag,
  Ruler,
  Pencil,
  UserRound,
  ArrowRight,
  LayoutGrid,
  Plus,
  Minus,
  Smile,
  Lamp,
  Pause,
  Play,
} from "lucide-react";

import "./design2.css";

const products = [
  { name: "Herbs pods", icon: ShoppingBag, color: "#e83e32" },
  { name: "Garden pack", icon: Armchair, color: "#b79574" },
  { name: "Outdoor light", icon: Lamp, color: "#f18a76" },
];

export default function Design2() {
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const [quantities, setQuantities] = useState([0, 0, 0]);
  const [message, setMessage] = useState("");

  function updateQuantity(index: number, amount: number) {
    setQuantities((previous) =>
      previous.map((value, i) =>
        i === index ? Math.max(0, value + amount) : value
      )
    );
  }

  return (
    <section className={`store2-section ${paused ? "paused" : ""}`}>

      <div className="store2-panel">

        <div className="store2-left">

          <div className="store2-green" />

          <div className="store2-plant">
            <i />
            <i />
            <i />
            <div className="store2-pot" />
            <div className="store2-stand" />
          </div>

          <h2 className="store2-title">
            Herb
            <br />
            pod.
          </h2>

          <div className="store2-ball yellow" />
          <div className="store2-ball pink" />
          <div className="store2-piece" />

          <div className="store2-chair">
            <div className="store2-chair-back" />
            <div className="store2-chair-seat" />
            <div className="store2-arm left" />
            <div className="store2-arm right" />
          </div>

          <div className="store2-navigation">
            {[Armchair, Camera, ShoppingBag].map((Icon, i) => (
              <button
                key={i}
                aria-label={["Furniture", "Gallery", "Shopping"][i]}
                className={active === i ? "active" : ""}
                onClick={() => {
                  setActive(i);
                  setMessage(
                    ["Furniture", "Gallery", "Shopping"][i] + " selected"
                  );
                }}
              >
                <Icon size={19} />
              </button>
            ))}
          </div>

        </div>

        <div className="store2-right">

          <div className="store2-smile">
            <Smile size={25} />
          </div>

          <h2>
            My
            <br />
            storehouse
          </h2>

          <div className="store2-heading">
            <span>PRODUCT</span>
            <span>NO</span>
          </div>

          <div className="store2-products">

            {products.map((product, index) => {
              const Icon = product.icon;

              return (
                <div
                  className="store2-product"
                  key={product.name}
                  style={{
                    animationDelay: `${index * 180}ms`,
                  }}
                >
                  <small>110 × 110</small>

                  <Icon
                    size={36}
                    color={product.color}
                    strokeWidth={1.6}
                  />

                  <span>{product.name}</span>

                  <div className="store2-quantity">

                    {quantities[index] > 0 && (
                      <>
                        <button
                          aria-label={`Remove ${product.name}`}
                          onClick={() => updateQuantity(index, -1)}
                        >
                          <Minus size={13} />
                        </button>

                        <small>{quantities[index]}</small>
                      </>
                    )}

                    <button
                      aria-label={`Add ${product.name}`}
                      onClick={() => updateQuantity(index, 1)}
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

          <button
            className="store2-grid"
            aria-label="View collection"
            onClick={() => setMessage("Collection selected")}
          >
            <LayoutGrid size={21} />
          </button>

        </div>

        <div className="store2-toolbar">

          <button
            aria-label="Dimensions"
            onClick={() => setMessage("Dimensions selected")}
          >
            <Ruler size={19} />
          </button>

          <button
            aria-label="Edit"
            onClick={() => setMessage("Edit selected")}
          >
            <Pencil size={19} />
          </button>

          <button
            aria-label="Profile"
            onClick={() => setMessage("Profile selected")}
          >
            <UserRound size={19} />
          </button>

          <button
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>

          <button
            className="store2-next"
            aria-label="View selected products"
            onClick={() =>
              setMessage(
                `${quantities.reduce((a, b) => a + b, 0)} products selected`
              )
            }
          >
            <ArrowRight size={22} />
          </button>

        </div>

        {message && (
          <div className="store2-message" role="status">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

      </div>

    </section>
  );
}