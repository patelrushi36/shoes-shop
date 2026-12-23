import { Link } from 'react-router-dom';
import ShoeImage from './ShoeImage';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-img-wrap">
        <ShoeImage src={product.image} alt={product.name} />
        {product.featured && <span className="product-badge">Featured</span>}
      </Link>

      <div className="product-body">
        <div className="product-meta">
          <span>{product.brand}</span>
          <span>{product.category}</span>
        </div>

        <Link to={`/products/${product._id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>

        <div className="product-footer">
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          <Link to={`/products/${product._id}`} className="btn btn-secondary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
