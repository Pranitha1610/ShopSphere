import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  const displayedProducts = [...filteredProducts];

  if (sort === "low") {
    displayedProducts.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    displayedProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="page">
      <h1>Products</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px",
        }}
      />

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      >
        <option value="all">All Categories</option>
        <option value="electronics">
          Electronics
        </option>
        <option value="fashion">
          Fashion
        </option>
        <option value="accessories">
          Accessories
        </option>
      </select>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        style={{
          padding: "10px",
        }}
      >
        <option value="">Sort By</option>
        <option value="low">
          Price: Low to High
        </option>
        <option value="high">
          Price: High to Low
        </option>
      </select>

      <div className="products-grid">
        {displayedProducts.map((product) => (
          <div
            key={product.id}
            className="product-card"
          >
            <img
              src={product.image}
              alt={product.title}
            />

            <h3>{product.title}</h3>

            <p>₹{product.price}</p>

            <p className="rating">
              ⭐ {product.rating} ({product.reviews} reviews)
            </p>

            <Link to={`/products/${product.id}`}>
              <button className="view-btn">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>

      {displayedProducts.length === 0 && (
        <h3>No products found.</h3>
      )}
    </div>
  );
}

export default Products;