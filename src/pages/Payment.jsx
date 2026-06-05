import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";

function Payment() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();

const buyNowItem = location.state?.buyNowItem;
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [upiApp, setUpiApp] = useState("gpay");
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [address, setAddress] = useState(() => {
  const savedAddress = localStorage.getItem("address");

  return savedAddress
    ? JSON.parse(savedAddress)
    : {
        name: "",
        phone: "",
        house: "",
        city: "",
        state: "",
        pincode: "",
      };
});

const [cardName, setCardName] = useState("");
const [cardNumber, setCardNumber] = useState("");
const [expiry, setExpiry] = useState("");
const [cvv, setCvv] = useState("");

const [upiId, setUpiId] = useState("");
  
const productsToPay = buyNowItem
  ? [buyNowItem]
  : cart;


const totalPrice = productsToPay.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

  const finalPrice = Math.max(totalPrice - 150, 0);

  const handlePayment = () => {
  if (
    !address.name ||
    !address.phone ||
    !address.house ||
    !address.city ||
    !address.state ||
    !address.pincode
  ) {
    alert("Please add complete delivery address");
    return;
  }

  if (paymentMethod === "card") {
    if (
      !cardName ||
      !cardNumber ||
      !expiry ||
      !cvv
    ) {
      alert("Please fill card details");
      return;
    }
  }

  if (paymentMethod === "upi") {
    if (!upiId) {
      alert("Please enter UPI ID");
      return;
    }
  }
  if (address.phone.length !== 10) {
  alert("Phone number must be 10 digits");
  return;
}

if (address.pincode.length !== 6) {
  alert("Pincode must be 6 digits");
  return;
}
  alert("Order Placed Successfully!");

  clearCart();
  navigate("/success");
};

  return (
    <div className="payment-page">
      <div className="payment-container">

        {/* LEFT SECTION */}

        <div className="payment-left">
          <h1>Payment Details</h1>

          {/* ADDRESS */}

          <div className="address-card">
            <h3>📍 Delivery Address</h3>

            {!showAddressForm ? (
              <>
                {address.name ? (
                  <div className="saved-address">
                    <p>
                      <strong>{address.name}</strong>
                    </p>

                    <p>{address.house}</p>

                    <p>
                      {address.city}, {address.state}
                    </p>

                    <p>{address.pincode}</p>

                    <p>{address.phone}</p>

                    <button
                      className="address-btn"
                      onClick={() => setShowAddressForm(true)}
                    >
                      Edit Address
                    </button>
                  </div>
                ) : (
                  <button
                    className="address-btn"
                    onClick={() => setShowAddressForm(true)}
                  >
                    + Add New Address
                  </button>
                )}
              </>
            ) : (
              <>
                <input
                  className="payment-input"
                  placeholder="Full Name"
                  value={address.name}
                  onChange={(e) =>
                    setAddress({
                      ...address,
                      name: e.target.value,
                    })
                  }
                />

                <input
  type="tel"
  className="payment-input"
  placeholder="Phone Number"
  value={address.phone}
  maxLength={10}
  onChange={(e) =>
    setAddress({
      ...address,
      phone: e.target.value.replace(/\D/g, ""),
    })
  }
/>

                <input
                 type="tel"
                  className="payment-input"
                  placeholder="House / Street"
                  value={address.house}
                  onChange={(e) =>
                    setAddress({
                      ...address,
                      house: e.target.value,
                    })
                  }
                />

                <input
                  className="payment-input"
                  placeholder="City"
                  value={address.city}
                  onChange={(e) =>
                    setAddress({
                      ...address,
                      city: e.target.value,
                    })
                  }
                />

                <input
                  className="payment-input"
                  placeholder="State"
                  value={address.state}
                  onChange={(e) =>
                    setAddress({
                      ...address,
                      state: e.target.value,
                    })
                  }
                />

                <input
  className="payment-input"
  placeholder="Pincode"
  value={address.pincode}
  maxLength={6}
  onChange={(e) =>
    setAddress({
      ...address,
      pincode: e.target.value.replace(/\D/g, ""),
    })
  }
/>

                <button
                  className="save-address-btn"
                  onClick={() => {
                    if (
                      !address.name ||
                      !address.phone ||
                      !address.house ||
                      !address.city ||
                      !address.state ||
                      !address.pincode
                    ) {
                      alert("Please fill all fields");
                      return;
                    }
                    localStorage.setItem(
  "address",
  JSON.stringify(address)
);

setShowAddressForm(false);
                    
                  }}
                >
                  Save Address
                </button>
              </>
            )}
          </div>

          {/* CARD PAYMENT */}

          <div className="payment-option">
            <label>
              <input
                type="radio"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
              />
              💳 Card Payment
            </label>
          </div>

          {paymentMethod === "card" && (
            <div className="payment-box">
              <input
  type="text"
  placeholder="Card Holder Name"
  className="payment-input"
  value={cardName}
  onChange={(e) => setCardName(e.target.value)}
/>

              <input
  type="text"
  placeholder="Card Number"
  className="payment-input"
  value={cardNumber}
  onChange={(e) => setCardNumber(e.target.value)}
/>

              <div className="row">
                <input
  type="text"
  placeholder="MM/YY"
  className="payment-input"
  value={expiry}
  onChange={(e) => setExpiry(e.target.value)}
/>

                <input
  type="password"
  placeholder="CVV"
  className="payment-input"
  value={cvv}
  onChange={(e) => setCvv(e.target.value)}
/>
              </div>
            </div>
          )}

          {/* UPI */}

          <div className="payment-option">
            <label>
  <input
    type="radio"
    checked={paymentMethod === "upi"}
    onChange={() => setPaymentMethod("upi")}
  />
  📱 UPI Payment
</label>
          </div>

         <input
  type="text"
  placeholder="Enter UPI ID"
  className="payment-input"
  value={upiId}
  onChange={(e) => setUpiId(e.target.value)}
/>

          {/* COD */}

          <div className="payment-option">
            <label>
              <input
                type="radio"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
              💰 Cash On Delivery
            </label>
          </div>

          {paymentMethod === "cod" && (
            <div className="payment-box">
              Pay when your order is delivered.
            </div>
          )}

          <div className="security-box">
            🔒 Secure Payment Gateway
            <br />
            ✓ SSL Protected
            <br />
            ✓ Safe Checkout
          </div>

          <button
            className="place-order-btn"
            onClick={handlePayment}
          >
            Place Order ₹{finalPrice.toFixed(2)}
          </button>
        </div>

        {/* RIGHT SECTION */}

        <div className="payment-right">
          <h2>Order Summary</h2>

          {productsToPay.map((item) => (
            <div
              className="summary-item"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
                width="70"
              />

              <div>
                <h4>{item.title}</h4>

                <p>Qty: {item.quantity}</p>

                <p>
                  ₹
                  {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}

          <hr />

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row">
            <span>Discount</span>
            <span>-₹150</span>
          </div>

          <hr />

          <div className="summary-total">
            ₹{finalPrice.toFixed(2)}
          </div>

          <div className="delivery-box">
            🚚 Expected Delivery
            <br />
            8 June 2026
          </div>
        </div>

      </div>
    </div>
  );
}

export default Payment;