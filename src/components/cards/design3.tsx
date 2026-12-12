import { useState } from "react";

import {
  Heart,
  Star,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";

import "./design3.css";

const imagePath = "/images/featured-products/";

const products = [
  {
    id: 1,
    name: "Smart Watch",
    description: "Track your fitness and stay connected.",
    price: 89.99,
    rating: 4.6,
    reviews: 89,
    badge: "NEW",
    image: "watch.png",
  },
  {
    id: 2,
    name: "Running Shoes",
    description: "Lightweight and comfortable for everyday run.",
    price: 99.99,
    rating: 4.7,
    reviews: 98,
    badge: "TRENDING",
    image: "shoes.png",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    description: "High quality sound with premium comfort.",
    price: 129.99,
    rating: 4.8,
    reviews: 120,
    badge: "BEST SELLER",
    image: "headphones.png",
  },
  {
    id: 4,
    name: "DSLR Camera",
    description: "Capture moments with perfect clarity.",
    price: 699.99,
    rating: 4.9,
    reviews: 60,
    badge: "POPULAR",
    image: "camera.png",
  },
  {
    id: 5,
    name: "Travel Backpack",
    description: "Spacious, durable and water resistant.",
    price: 59.99,
    rating: 4.5,
    reviews: 75,
    badge: "NEW",
    image: "backpack.png",
  },
];

export default function Design3() {
  const [activeIndex, setActiveIndex] = useState(2);

  const [wishlist, setWishlist] = useState<number[]>([]);

  const [cart, setCart] = useState<number[]>([]);

  const changeSlide = (direction: number) => {
    setActiveIndex(
      (previous) =>
        (previous + direction + products.length) %
        products.length
    );
  };

  const toggleWishlist = (id: number) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleCart = (id: number) => {
    setCart((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const visibleProducts = [-2, -1, 0, 1, 2].map(
    (offset) => {
      const index =
        (activeIndex + offset + products.length) %
        products.length;

      return {
        ...products[index],
        offset,
        originalIndex: index,
      };
    }
  );

  return (
    <section className="fp3-section">

      {/* Section Heading */}

      <div className="fp3-heading">
        <span className="fp3-eyebrow">
          OUR COLLECTION
        </span>

        <h1>Featured Products</h1>

        <p>
          Explore our most popular items loved by customers
        </p>
      </div>

      {/* Product Carousel */}

      <div className="fp3-carousel">

        {/* Previous Button */}

        <button
          type="button"
          className="fp3-arrow fp3-arrow-left"
          onClick={() => changeSlide(-1)}
          aria-label="Previous product"
        >
          <ChevronLeft />
        </button>

        {/* Product Cards */}

        <div className="fp3-track">

          {visibleProducts.map((product) => {
            const isActive = product.offset === 0;

            const isFavorite = wishlist.includes(
              product.id
            );

            const isAdded = cart.includes(product.id);

            return (
              <article
                key={product.id}
                className={`fp3-card ${
                  isActive
                    ? "fp3-card-active"
                    : Math.abs(product.offset) === 1
                    ? "fp3-card-near"
                    : "fp3-card-far"
                }`}
              >

                {/* Badge and Wishlist */}

                <div className="fp3-card-top">

                  <span className="fp3-badge">
                    {product.badge}
                  </span>

                  <button
                    type="button"
                    className={`fp3-heart ${
                      isFavorite ? "fp3-heart-active" : ""
                    }`}
                    onClick={() =>
                      toggleWishlist(product.id)
                    }
                    aria-label={`Wishlist ${product.name}`}
                    aria-pressed={isFavorite}
                  >
                    <Heart
                      size={18}
                      fill={
                        isFavorite
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                </div>

                {/* Product Image */}

                <button
                  type="button"
                  className="fp3-image-box"
                  onClick={() =>
                    setActiveIndex(product.originalIndex)
                  }
                  aria-label={`Select ${product.name}`}
                >
                  <img
                    src={`${imagePath}${product.image}`}
                    alt={product.name}
                    draggable={false}
                  />
                </button>

                {/* Decorative Image Dots */}

                <div
                  className="fp3-image-dots"
                  aria-hidden="true"
                >
                  <span className="fp3-image-dot-active" />
                  <span />
                  <span />
                </div>

                {/* Product Details */}

                <div className="fp3-product-content">

                  <h2>{product.name}</h2>

                  <p className="fp3-description">
                    {product.description}
                  </p>

                  <div className="fp3-rating">

                    <Star
                      size={13}
                      fill="currentColor"
                      strokeWidth={1}
                    />

                    <span>
                      {product.rating} ({product.reviews})
                    </span>

                  </div>

                  {/* Price and Cart */}

                  <div className="fp3-bottom">

                    <strong className="fp3-price">
                      ${product.price.toFixed(2)}
                    </strong>

                    <button
                      type="button"
                      className={`fp3-cart ${
                        isActive
                          ? "fp3-cart-expanded"
                          : ""
                      } ${
                        isAdded
                          ? "fp3-cart-added"
                          : ""
                      }`}
                      onClick={() =>
                        toggleCart(product.id)
                      }
                      aria-label={
                        isAdded
                          ? `Remove ${product.name} from cart`
                          : `Add ${product.name} to cart`
                      }
                      aria-pressed={isAdded}
                    >

                      {isAdded ? (
                        <Check size={16} />
                      ) : (
                        <ShoppingCart size={16} />
                      )}

                      {isActive && (
                        <span>
                          {isAdded
                            ? "Added"
                            : "Add to Cart"}
                        </span>
                      )}

                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* Next Button */}

        <button
          type="button"
          className="fp3-arrow fp3-arrow-right"
          onClick={() => changeSlide(1)}
          aria-label="Next product"
        >
          <ChevronRight />
        </button>

      </div>

      {/* Carousel Pagination */}

      <div className="fp3-pagination">

        {products.map((product, index) => (
          <button
            type="button"
            key={product.id}
            className={
              activeIndex === index
                ? "fp3-pagination-active"
                : ""
            }
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${product.name}`}
            aria-current={activeIndex === index}
          />
        ))}

      </div>

    </section>
  );
}