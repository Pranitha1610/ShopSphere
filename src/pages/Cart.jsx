import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      {cart.length === 0 ? (
        <div className="empty-cart">
          <h1>Your Cart is Empty 🛒</h1>

          <Link to="/products">
            <button className="checkout-btn">
              Continue Shopping
            </button>
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            <h1>Shopping Cart</h1>

            {cart.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="cart-info">
                  <h3>{item.title}</h3>

                  <p className="cart-price">
                    ₹{item.price}
                  </p>

                  <div className="qty-box">
                    <button
                      className="qty-btn"
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      className="qty-btn"
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>
                    Subtotal: ₹
                    {(
                      item.price *
                      item.quantity
                    ).toFixed(2)}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <p>
              Items Total:
              <strong>
                ₹{totalPrice.toFixed(2)}
              </strong>
            </p>

            <p>
              Delivery:
              <strong> Free</strong>
            </p>

            <hr />

            <h3>
              Total:
              ₹{totalPrice.toFixed(2)}
            </h3>

            <Link to="/payment">
              <button className="checkout-btn">
                Proceed To Checkout
              </button>
            </Link>

            <button
              className="clear-btn"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;