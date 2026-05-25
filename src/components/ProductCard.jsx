import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useState } from 'react';
import { formatPrice, getDiscount } from '../data/products';
import './ProductCard.css';

export default function ProductCard({ product, featured = false }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imgIdx, setImgIdx]         = useState(0);

  const discount = getDiscount(product.price, product.originalPrice);

  return (
    <div className={`product-card ${featured ? 'product-card--featured' : ''}`}>
      {/* Image area */}
      <Link to={`/products/${product.slug}`} className="product-card__img-wrap">
        <img
          src={product.images[imgIdx]}
          alt={product.name}
          className="product-card__img"
          loading="lazy"
          onMouseEnter={() => product.images[1] && setImgIdx(1)}
          onMouseLeave={() => setImgIdx(0)}
        />
        {/* Badges */}
        <div className="product-card__badges">
          {product.isNew && <span className="badge badge-new">New</span>}
          {product.isBestSeller && <span className="badge badge-featured">Best Seller</span>}
          {discount > 0 && <span className="badge badge-sale">{discount}% Off</span>}
          {product.stock <= 3 && <span className="badge badge-oos">Only {product.stock} Left</span>}
        </div>

        {/* Wishlist */}
        <button
          className={`product-card__wish ${wishlisted ? 'product-card__wish--active' : ''}`}
          onClick={e => { e.preventDefault(); setWishlisted(w => !w); }}
          aria-label="Add to wishlist"
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick action overlay */}
        <div className="product-card__overlay">
          <span className="btn btn-outline btn-sm product-card__quick-view">
            View Details
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="product-card__info">
        <span className="product-card__category">{product.category}</span>
        <Link to={`/products/${product.slug}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        <p className="product-card__fabric">{product.fabric} · {product.work}</p>

        <div className="product-card__rating">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              fill={i < Math.floor(product.rating) ? 'var(--gold)' : 'none'}
              stroke={i < Math.floor(product.rating) ? 'var(--gold)' : 'var(--warm-gray-lt)'}
            />
          ))}
          <span className="product-card__review-count">({product.reviewCount})</span>
        </div>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="product-card__original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
