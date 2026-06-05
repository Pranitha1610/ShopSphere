import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/Products";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === parseInt(id)
  );

  const [qty, setQty] = useState(1);

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const originalPrice = Math.round(product.price * 1.3);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: qty,
    });

    alert("Added to cart");
  };

  const handleBuyNow = () => {
  navigate("/payment", {
    state: {
      buyNowItem: {
        ...product,
        quantity: qty,
      },
    },
  });
};

  return (
    <div className="product-page">

      {/* LEFT */}

      <div className="product-images">
        <img
          src={product.image}
          alt={product.title}
          className="main-product-image"
        />

        <div className="thumbnail-row">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
      </div>

      {/* RIGHT */}

      <div className="product-info">

        <span className="category-badge">
          Electronics
        </span>

        <h1>{product.title}</h1>

        <div className="rating">
          ⭐⭐⭐⭐☆ 4.4 (234 Reviews)
        </div>

        <div className="price-section">
          <span className="current-price">
            ₹{product.price}
          </span>

          <span className="old-price">
            ₹{originalPrice}
          </span>

          <span className="discount">
            23% OFF
          </span>
        </div>

        <div className="offers">
          <h3>Available Offers</h3>

          <p>🏷️ 10% Instant Discount on Cards</p>

          <p>🚚 Free Delivery</p>

          <p>🔄 7 Days Return Policy</p>

          <p>💰 Cash on Delivery Available</p>
        </div>

        <div className="quantity-section">
          <h3>Quantity</h3>

          <div className="qty-box">

            <button
              onClick={() =>
                qty > 1 && setQty(qty - 1)
              }
            >
              -
            </button>

            <span>{qty}</span>

            <button
              onClick={() =>
                setQty(qty + 1)
              }
            >
              +
            </button>

          </div>
        </div>

        <div className="product-buttons">

          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>

          <button
            className="buy-now-btn"
            onClick={handleBuyNow}
          >
            Buy Now
          </button>

        </div>
      </div>

      {/* DESCRIPTION */}

      <div className="product-description">

        <h2>Description</h2>

        <p>
          Experience premium performance with
          this high-quality product designed
          for modern users. Built using durable
          materials and advanced technology,
          it offers excellent reliability,
          comfort, and performance.
        </p>

      </div>

      {/* SPECIFICATIONS */}

      <div className="specifications">

        <h2>Specifications</h2>

        <table>

          <tbody>

            <tr>
              <td>Brand</td>
              <td>ShopSphere</td>
            </tr>

            <tr>
              <td>Category</td>
              <td>Electronics</td>
            </tr>

            <tr>
              <td>Warranty</td>
              <td>1 Year</td>
            </tr>

            <tr>
              <td>Return Policy</td>
              <td>7 Days</td>
            </tr>

          </tbody>

        </table>

      </div>

      {/* REVIEWS */}

      <div className="reviews">

        <h2>Customer Reviews</h2>

        <div className="review-card">
          ⭐⭐⭐⭐⭐ Amazing product. Worth buying.
        </div>

        <div className="review-card">
          ⭐⭐⭐⭐ Good quality and fast delivery.
        </div>

        <div className="review-card">
          ⭐⭐⭐⭐⭐ Excellent value for money.
        </div>

      </div>

    </div>
  );
}

export default ProductDetails;