import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, MessageCircle, Ruler, Star, X, ZoomIn, ChevronLeft, ChevronRight, Shield, Truck, RefreshCw, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, formatPrice, getDiscount } from '../data/products';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug }         = useParams();
  const product          = products.find(p => p.slug === slug) || products[0];
  const related          = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  
  // Resolve "Complete the Look" matching items
  const matchingItems    = products.filter(p => product.matchingItems?.includes(p.id));

  const [mainImgIdx, setMainImgIdx] = useState(0);
  const [selectedSize, setSelectedSize]   = useState('');
  const [wishlisted, setWishlisted]       = useState(false);
  const [lightboxOpen, setLightboxOpen]   = useState(false);
  const [lightboxIdx, setLightboxIdx]     = useState(0);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  // Hover zoom state
  const [zoomStyle, setZoomStyle] = useState({});
  const [isZoomed, setIsZoomed] = useState(false);

  const discount = getDiscount(product.price, product.originalPrice);

  // Keyboard nav for lightbox
  const handleKey = useCallback((e) => {
    if (!lightboxOpen) return;
    if (e.key === 'ArrowRight') setLightboxIdx(i => (i + 1) % product.images.length);
    if (e.key === 'ArrowLeft')  setLightboxIdx(i => (i - 1 + product.images.length) % product.images.length);
    if (e.key === 'Escape')     setLightboxOpen(false);
  }, [lightboxOpen, product.images.length]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen || sizeChartOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen, sizeChartOpen]);

  useEffect(() => { 
    setMainImgIdx(0); 
    setIsZoomed(false);
    setZoomStyle({});
    setSelectedSize('');
  }, [slug]);

  const openLightbox = (idx) => { setLightboxIdx(idx); setLightboxOpen(true); };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)',
    });
  };

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
    setZoomStyle({});
  };

  const settings = typeof window !== 'undefined' && localStorage.getItem('akaar_settings')
    ? JSON.parse(localStorage.getItem('akaar_settings'))
    : { whatsapp: '919063843137' };

  const waMsg = encodeURIComponent(
    `Hi AKAAR! I'm interested in: ${product.name} (SKU: ${product.sku})${selectedSize ? `, Size: ${selectedSize}` : ''}. Please share more details.`
  );

  // Details rendering by category
  const details = product.category === 'jewellery'
    ? [
        { label: 'Metal Tone',  value: product.metalTone },
        { label: 'Stone Type',  value: product.stoneType },
        { label: 'Craft/Work',  value: product.work },
        { label: 'Occasion',    value: product.occasion },
        { label: 'SKU',         value: product.sku },
      ]
    : [
        { label: 'Fabric',   value: product.fabric },
        { label: 'Color',    value: product.color },
        { label: 'Work',     value: product.work },
        { label: 'Occasion', value: product.occasion },
        { label: 'SKU',      value: product.sku },
      ];

  return (
    <div className="pdp">
      {/* Breadcrumb */}
      <div className="pdp__breadcrumb container--wide">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/products">Products</Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div className="pdp__layout container--wide">
        {/* ---- GALLERY ---- */}
        <div className="pdp__gallery">
          {/* Thumbnails */}
          <div className="pdp__thumbs">
            {product.images.map((img, i) => (
              <button
                key={i}
                className={`pdp__thumb ${i === mainImgIdx ? 'pdp__thumb--active' : ''}`}
                onClick={() => setMainImgIdx(i)}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} />
              </button>
            ))}
          </div>

          {/* Main image with Magnifier Zoom */}
          <div 
            className="pdp__main-img-wrap"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={product.images[mainImgIdx]}
              alt={product.name}
              className={`pdp__main-img ${isZoomed ? 'pdp__main-img--zoomed' : ''}`}
              style={zoomStyle}
              onClick={() => openLightbox(mainImgIdx)}
            />
            {/* Badges */}
            <div className="pdp__img-badges">
              {product.isNew && <span className="badge badge-new">New</span>}
              {product.isBestSeller && <span className="badge badge-featured">Best Seller</span>}
              {discount > 0 && <span className="badge badge-sale">{discount}% Off</span>}
            </div>
            
            <div className="pdp__zoom-indicator">
              <ZoomIn size={14} /> Hover image to examine detail
            </div>
            
            <button className="pdp__zoom-btn" onClick={() => openLightbox(mainImgIdx)} aria-label="Zoom image">
              <ZoomIn size={18} />
            </button>
          </div>
        </div>

        {/* ---- PRODUCT INFO ---- */}
        <div className="pdp__info">
          <span className="label pdp__category">{product.category}</span>
          <h1 className="pdp__name heading-lg">{product.name}</h1>

          {/* Rating */}
          <div className="pdp__rating">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                fill={i < Math.floor(product.rating) ? 'var(--gold)' : 'none'}
                stroke={i < Math.floor(product.rating) ? 'var(--gold)' : 'var(--warm-gray-lt)'}
              />
            ))}
            <span className="pdp__rating-val">{product.rating}</span>
            <span className="pdp__rating-count">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="pdp__price-row">
            <span className="pdp__price">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="pdp__original">{formatPrice(product.originalPrice)}</span>
                <span className="pdp__discount">{discount}% Off</span>
              </>
            )}
          </div>
          <p className="pdp__tax body-sm">Inclusive of all taxes. Free shipping on orders above ₹5,000.</p>

          <div className="pdp__divider" />

          {/* Details grid */}
          <div className="pdp__details-grid">
            {details.map(d => (
              <div key={d.label} className="pdp__detail">
                <span className="pdp__detail-label">{d.label}</span>
                <span className="pdp__detail-value">{d.value}</span>
              </div>
            ))}
          </div>

          <div className="pdp__divider" />

          {/* Size / Fit Section */}
          {product.category !== 'jewellery' ? (
            <div className="pdp__size-section">
              <div className="pdp__size-header">
                <span className="pdp__section-label">Select Size</span>
                <button className="pdp__size-guide" onClick={() => setSizeChartOpen(true)}>
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="pdp__sizes">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`pdp__size-btn ${selectedSize === size ? 'pdp__size-btn--active' : ''} ${size === 'Custom' ? 'pdp__size-btn--custom' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize === 'Custom' && (
                <p className="pdp__custom-note body-sm mt-sm">
                  ✦ Bespoke sizing available — our studio karigars will contact you for measurements after booking.
                </p>
              )}
            </div>
          ) : (
            <div className="pdp__size-section">
              <span className="pdp__section-label">Ornament Fit</span>
              <p className="body-sm mt-sm">
                ✦ <strong>{product.sizes[0]}</strong> — Handcrafted with an adjustable gold thread drawstring (dori) or links for custom drop length.
              </p>
            </div>
          )}

          {/* Stock indicator */}
          {product.stock <= 5 && (
            <div className="pdp__stock-warn">
              ⚠ Only {product.stock} designer pieces left in inventory.
            </div>
          )}

          {/* CTA buttons */}
          <div className="pdp__ctas">
            <a
              href={`https://wa.me/${settings.whatsapp}?text=${waMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg pdp__cta-btn"
            >
              <MessageCircle size={18} /> WhatsApp Enquiry
            </a>
            <button
              className={`pdp__wish-btn ${wishlisted ? 'pdp__wish-btn--active' : ''}`}
              onClick={() => setWishlisted(w => !w)}
              aria-label="Add to wishlist"
            >
              <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Trust row */}
          <div className="pdp__trust">
            <div className="pdp__trust-item"><Shield size={14} /> Heritage Studio piece</div>
            <div className="pdp__trust-item"><Truck size={14} /> Global insured dispatch</div>
            <div className="pdp__trust-item"><RefreshCw size={14} /> Tailor consultations</div>
          </div>

          <div className="pdp__divider" />

          {/* Description */}
          <div className="pdp__desc">
            <h3 className="pdp__section-label">About this piece</h3>
            <p className="body-lg mt-sm">{product.description}</p>
          </div>

          {/* Care */}
          <div className="pdp__care mt-lg">
            <h3 className="pdp__section-label">Care Instructions</h3>
            <p className="body-sm mt-sm">{product.care}</p>
          </div>
        </div>
      </div>

      {/* ---- COMPLETE THE LOOK (Styling Suggestion) ---- */}
      {matchingItems.length > 0 && (
        <section className="pdp__complete-look section container--wide">
          <div className="section-header">
            <span className="label">Studio Coordination</span>
            <h2 className="heading-md">Complete the Look</h2>
            <p className="body-sm">Style this designer piece together with these curated accessories.</p>
          </div>
          <div className="pdp__complete-look-grid mt-xl">
            {matchingItems.map(item => (
              <div key={item.id} className="pdp__complete-look-card">
                <div className="complete-look-card__inner">
                  <div className="complete-look-card__img-wrap">
                    <img src={item.images[0]} alt={item.name} />
                  </div>
                  <div className="complete-look-card__info">
                    <span className="label complete-look-card__category">{item.category}</span>
                    <h3 className="heading-xs mt-xs">{item.name}</h3>
                    <p className="complete-look-card__price">{formatPrice(item.price)}</p>
                    <div className="complete-look-card__actions mt-md">
                      <Link to={`/products/${item.slug}`} className="btn btn-outline btn-sm">View Details</Link>
                      <a
                        href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hi AKAAR Studio! I am looking to styled-pair the: "${product.name}" with the matching "${item.name}". Please help.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold btn-sm"
                      >
                        <MessageCircle size={14} /> Style Set Enquiry
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- REVIEWS ---- */}
      <section className="pdp__reviews section container--wide">
        <h2 className="heading-md mb-xl">Customer Reviews</h2>
        <div className="reviews-grid">
          {[
            { name: 'Priya S.', location: 'Delhi', rating: 5, text: 'Absolutely stunning piece! The embroidery quality is exceptional and the fabric feels luxurious. Worth every rupee.', img: '/product-lehenga.png' },
            { name: 'Meera K.', location: 'Mumbai', rating: 5, text: 'Got this for my sister\'s wedding. The color is even more beautiful in person. Delivery was prompt and packaging was gorgeous!', img: '/product-saree.png' },
            { name: 'Ananya R.', location: 'Bangalore', rating: 4, text: 'Lovely craftsmanship and great communication from the AKAAR team. Custom size was perfect. Would recommend!', img: '/product-anarkali.png' },
          ].map((r, i) => (
            <div key={i} className="review-card">
              <div className="review-card__header">
                <div className="review-card__avatar">{r.name[0]}</div>
                <div>
                  <p className="review-card__name">{r.name}</p>
                  <p className="review-card__location">{r.location}</p>
                </div>
                <div className="review-card__stars">
                  {[...Array(r.rating)].map((_,j) => <Star key={j} size={14} fill="var(--gold)" stroke="none" />)}
                </div>
              </div>
              <p className="review-card__text">"{r.text}"</p>
              <img src={r.img} alt="Customer photo" className="review-card__img" />
            </div>
          ))}
        </div>
      </section>

      {/* ---- RELATED PRODUCTS ---- */}
      {related.length > 0 && (
        <section className="pdp__related section container--wide">
          <div className="section-header">
            <span className="label">You May Also Love</span>
            <h2 className="heading-md">Related Products</h2>
          </div>
          <div className="grid-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* ---- LIGHTBOX ---- */}
      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <button className="lightbox__close" onClick={() => setLightboxOpen(false)}>
            <X size={28} />
          </button>
          <button className="lightbox__arrow lightbox__arrow--prev" onClick={e => { e.stopPropagation(); setLightboxIdx(i => (i - 1 + product.images.length) % product.images.length); }}>
            <ChevronLeft size={32} />
          </button>
          <div className="lightbox__img-wrap" onClick={e => e.stopPropagation()}>
            <img src={product.images[lightboxIdx]} alt={product.name} className="lightbox__img" />
          </div>
          <button className="lightbox__arrow lightbox__arrow--next" onClick={e => { e.stopPropagation(); setLightboxIdx(i => (i + 1) % product.images.length); }}>
            <ChevronRight size={32} />
          </button>
          <div className="lightbox__dots">
            {product.images.map((_, i) => (
              <button
                key={i}
                className={`hero__dot ${i === lightboxIdx ? 'hero__dot--active' : ''}`}
                onClick={e => { e.stopPropagation(); setLightboxIdx(i); }}
              />
            ))}
          </div>
        </div>
      )}

      {/* ---- SIZE CHART MODAL ---- */}
      {sizeChartOpen && (
        <div className="modal-overlay" onClick={() => setSizeChartOpen(false)}>
          <div className="modal size-chart-modal" onClick={e => e.stopPropagation()}>
            <div className="modal__header">
              <h3 className="heading-sm">Size Chart</h3>
              <button className="modal__close" onClick={() => setSizeChartOpen(false)}><X size={20} /></button>
            </div>
            <div className="modal__body">
              <table className="size-table">
                <thead>
                  <tr><th>Size</th><th>Bust (in)</th><th>Waist (in)</th><th>Hips (in)</th><th>Length (in)</th></tr>
                </thead>
                <tbody>
                  {[
                    ['XS', '32', '26', '36', '40'],
                    ['S',  '34', '28', '38', '41'],
                    ['M',  '36', '30', '40', '42'],
                    ['L',  '38', '32', '42', '43'],
                    ['XL', '40', '34', '44', '43'],
                    ['XXL','42', '36', '46', '44'],
                  ].map(([s, ...vals]) => (
                    <tr key={s} className={selectedSize === s ? 'size-table__active' : ''}>
                      <td><strong>{s}</strong></td>
                      {vals.map((v, i) => <td key={i}>{v}"</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="body-sm mt-lg">For custom sizing, WhatsApp us your measurements. Our team will ensure a perfect fit.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
