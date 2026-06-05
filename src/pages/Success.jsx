import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="success-page">
      <div className="success-card">
        <h1>🎉 Order Successful!</h1>

        <p>
          Thank you for shopping with E-Shop.
        </p>

        <Link to="/products">
          <button>
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Success;