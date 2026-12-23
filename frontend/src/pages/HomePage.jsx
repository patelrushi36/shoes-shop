import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import ProductCard from '../components/ProductCard';
import ShoeImage from '../components/ShoeImage';

const COLLECTIONS = [
  { name: 'Running', icon: '⚡', desc: 'Speed & Cushioning' },
  { name: 'Sneakers', icon: '👟', desc: 'Streetwear Icons' },
  { name: 'Basketball', icon: '🏀', desc: 'Court Performance' },
  { name: 'Casual', icon: '✨', desc: 'Everyday Comfort' },
  { name: 'Training', icon: '🏋️', desc: 'Gym & Stability' },
];

export default function HomePage() {
  const [featuredShoes, setFeaturedShoes] = useState([]);
  const [latestShoes, setLatestShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiRequest('/products?featured=true'),
      apiRequest('/products?sort=newest'),
    ])
      .then(([featured, latest]) => {
        setFeaturedShoes(featured.slice(0, 4));
        setLatestShoes(latest.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-tag">New Season 2026 Collection</span>
            <h1>Step Into Comfort, Style &amp; Speed.</h1>
            <p>
              Discover curated running shoes, court classics, and everyday sneakers crafted for
              all-day performance.
            </p>
            <div className="hero-cta">
              <Link to="/products" className="btn btn-primary btn-lg">
                Shop Now →
              </Link>
              <Link to="/products?category=Running" className="btn btn-secondary btn-lg">
                Explore Running
              </Link>
            </div>
          </div>

          <div className="hero-showcase">
            <ShoeImage
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
              alt="Featured Running Sneaker"
            />
          </div>
        </div>
      </section>

      <div className="container">
        {/* Collections */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2>Latest Collections</h2>
              <p>Browse footwear tailored to your daily routine.</p>
            </div>
            <Link to="/products" className="btn btn-secondary btn-sm">
              View All
            </Link>
          </div>

          <div className="collections-grid">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.name}
                to={`/products?category=${encodeURIComponent(col.name)}`}
                className="collection-card"
              >
                <div className="collection-icon">{col.icon}</div>
                <h3>{col.name}</h3>
                <span>{col.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Shoes */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2>Featured Shoes</h2>
              <p>Top-rated picks loved by our community.</p>
            </div>
            <Link to="/products" className="btn btn-secondary btn-sm">
              Shop All Shoes
            </Link>
          </div>

          {loading ? (
            <p>Loading featured shoes...</p>
          ) : featuredShoes.length === 0 ? (
            <div className="empty-state">
              <p>No featured shoes found. Check back soon!</p>
            </div>
          ) : (
            <div className="products-grid">
              {featuredShoes.map((shoe) => (
                <ProductCard key={shoe._id} product={shoe} />
              ))}
            </div>
          )}
        </section>

        {/* New Arrivals */}
        <section className="section-block">
          <div className="section-header">
            <div>
              <h2>Fresh Arrivals</h2>
              <p>Just landed in our store.</p>
            </div>
          </div>

          {!loading && latestShoes.length > 0 && (
            <div className="products-grid">
              {latestShoes.map((shoe) => (
                <ProductCard key={shoe._id} product={shoe} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
