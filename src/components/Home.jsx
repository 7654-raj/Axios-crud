import { Link } from 'react-router-dom';

export default function Home({ products, loading }) {
  return (
    <div className="container">
      <h1>Welcome to Our Store</h1>
      <p className="subtitle">Browse our collection of quality products</p>
      
      {loading && (
        <section className="loading-section">
          <p className="loading-text">Loading products...</p>
        </section>
      )}
      
      {products && !loading && (
        <section className="products-section">
          <h2>Featured Products</h2>
          <div className="products-grid">
            {Array.isArray(products) && products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.title} className="product-image" />
                </div>
                <h3>{product.title}</h3>
                <p className="category">Category: {product.category}</p>
                <p className="description">{product.description.substring(0, 100)}...</p>
                <div className="product-footer">
                  <div className="rating">
                    <span className="stars">⭐ {product.rating.rate}</span>
                    <span className="count">({product.rating.count})</span>
                  </div>
                  <p className="price">${product.price.toFixed(2)}</p>
                </div>
                <button className="btn-add-cart">Add to Cart</button>
              </div>
            ))}
          </div>
        </section>
      )}
      
      <section className="cta-section">
        <h2>Shop Now</h2>
        <p>Explore our amazing collection of products.</p>
        <nav className="button-group">
          <Link to="/about" className="btn btn-primary">Learn About Us</Link>
          <a href="https://fakestoreapi.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">API Documentation</a>
        </nav>
      </section>
    </div>
  );
}