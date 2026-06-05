import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">

      <div className="logo">
        🛍 ShopSphere
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/cart">
          🛒 Cart
          <span className="cart-badge">
            {cart.length}
          </span>
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;