import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to ShopSphere</h1>

        <p>
          Discover • Shop • Enjoy
        </p>

        <TypeAnimation
  sequence={[
    "Discover Amazing Products",
    1500,
    "",
    500,
    "Discover Amazing Fashion",
    1500,
    "",
    500,
    "Discover Amazing Electronics",
    1500,
    "",
    500,
    "Discover Amazing Jewellery",
    1500,
  ]}
  speed={50}
  repeat={Infinity}
  wrapper="h2"
  className="typing-text"
/>

        <Link to="/products">
          <button className="shop-btn">
            Shop Now
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Home;