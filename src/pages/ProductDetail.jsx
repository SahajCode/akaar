import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, MessageCircle, Ruler, Star, X, ZoomIn, ChevronLeft, ChevronRight, Shield, Truck, RefreshCw, CheckCircle } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, reviews as defaultReviews, formatPrice, getDiscount } from '../data/products';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug }         = useParams();
  const product          = products.find(p => p.slug === slug) || products[0];
  const related          = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  
  // Resolve "Complete the Look" matching items (dynamic order + category fallbacks)
  const manualItems = product.matchingItems
    ? product.matchingItems.map(id => products.find(p => p.id === id)).filter(Boolean)
    : [];

  const fallbackItems = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const matchingItems = manualItems.length > 0 ? manualItems : fallbackItems;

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

  // Dynamic reviews state
  const [allReviews, setAllReviews] = useState(() => {
    return JSON.parse(localStorage.getItem('akaar_reviews')) || defaultReviews;
  });

  // Keep reviews synced if localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setAllReviews(JSON.parse(localStorage.getItem('akaar_reviews')) || defaultReviews);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Filter state
  const [selectedFilter, setSelectedFilter] = useState('all'); // all, photos, 5star, latest
  // Expanded review state
  const [expandedReviews, setExpandedReviews] = useState({});

  // Review Photo Lightbox state
  const [reviewPhotoModal, setReviewPhotoModal] = useState(null);

  // Filter reviews for current product
  const productReviews = allReviews.filter(r => r.productId === product.id && r.approved);

  // Calculate ratings breakdown
  const totalReviews = productReviews.length;
  const ratingSum = productReviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = totalReviews > 0 ? (ratingSum / totalReviews).toFixed(1) : (product.rating || 4.8);

  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  productReviews.forEach(r => {
    if (starCounts[r.rating] !== undefined) {
      starCounts[r.rating]++;
    }
  });

  // Dynamic head tags & dynamic JSON-LD injection
  useEffect(() => {
    if (!product) return;

    const pageTitle = product.seoTitle || `${product.name} | AKAAR Premium Indian Boutique`;
    const metaDesc = product.metaDescription || product.description.slice(0, 155);
    const focusKeywords = product.focusKeywords || `${product.name}, ${product.category}, Indian wear, bridal boutique`;
    const canonicalUrl = product.canonicalUrl || `${window.location.origin}/products/${product.slug}`;
    
    document.title = pageTitle;

    const setMetaTag = (nameAttr, nameVal, content) => {
      let tag = document.querySelector(`meta[${nameAttr}="${nameVal}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(nameAttr, nameVal);
        document.head.appendChild(tag);
      }
      tag.content = content || '';
    };

    setMetaTag('name', 'description', metaDesc);
    setMetaTag('name', 'keywords', focusKeywords);
    setMetaTag('property', 'og:title', product.ogTitle || pageTitle);
    setMetaTag('property', 'og:description', product.ogDescription || metaDesc);
    setMetaTag('property', 'og:image', product.ogImage || (window.location.origin + product.images[0]));
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', 'product');
    setMetaTag('name', 'robots', 'index, follow');

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    // Structured JSON-LD Data
    const productSchema = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "image": product.images.map(img => window.location.origin + img),
      "description": product.description,
      "sku": product.sku || `AKR-${product.id}`,
      "mpn": product.gtinMpn || product.sku || `AKR-${product.id}`,
      "brand": {
        "@type": "Brand",
        "name": product.brand || "AKAAR"
      },
      "category": product.googleCategory || product.category,
      "offers": {
        "@type": "Offer",
        "url": canonicalUrl,
        "priceCurrency": "INR",
        "price": product.price,
        "priceValidUntil": "2030-12-31",
        "itemCondition": product.condition === 'used' ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition",
        "availability": product.availability === 'out_of_stock' || product.stock === 0 
          ? "https://schema.org/OutOfStock" 
          : "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "AKAAR"
        }
      }
    };

    if (totalReviews > 0) {
      productSchema.aggregateRating = {
        "@type": "AggregateRating",
        "ratingValue": averageRating,
        "reviewCount": totalReviews,
        "bestRating": "5",
        "worstRating": "1"
      };
      productSchema.review = productReviews.map(r => ({
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": r.name
        },
        "datePublished": r.date || new Date().toISOString().split('T')[0],
        "reviewBody": r.text,
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": r.rating,
          "bestRating": "5",
          "worstRating": "1"
        }
      }));
    }

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Products",
          "item": `${window.location.origin}/products`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": product.name,
          "item": canonicalUrl
        }
      ]
    };

    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "AKAAR Premium Indian Boutique",
      "url": window.location.origin,
      "logo": `${window.location.origin}/favicon.svg`,
      "sameAs": [
        "https://www.instagram.com/akaar.in",
        "https://www.facebook.com/AKAAR-India"
      ]
    };

    let scriptTag = document.getElementById('pdp-jsonld-schemas');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'pdp-jsonld-schemas';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify([productSchema, breadcrumbSchema, orgSchema], null, 2);

    return () => {
      const scriptToRemove = document.getElementById('pdp-jsonld-schemas');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [product, allReviews, totalReviews, averageRating, productReviews]);

  // Apply filters to reviews list
  const getFilteredReviews = () => {
    let list = [...productReviews];

    // Priority: Pinned first, then by date descending
    list.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.date || '') - new Date(a.date || '');
    });

    if (selectedFilter === 'photos') {
      list = list.filter(r => r.img && r.img.trim() !== '');
    } else if (selectedFilter === '5star') {
      list = list.filter(r => r.rating === 5);
    } else if (selectedFilter === 'latest') {
      list.sort((a, b) => new Date(b.date || '') - new Date(a.date || ''));
    }

    return list;
  };

  const filteredReviewsList = getFilteredReviews();

  const toggleReviewText = (id) => {
    setExpandedReviews(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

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
    document.body.style.overflow = lightboxOpen || sizeChartOpen || reviewPhotoModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen, sizeChartOpen, reviewPhotoModal]);

  useEffect(() => { 
    setMainImgIdx(0); 
    setIsZoomed(false);
    setZoomStyle({});
    setSelectedSize('');
    setSelectedFilter('all');
    setExpandedReviews({});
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
      <div className="pdp__breadcrumb container">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/products">Products</Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div className="pdp__layout container">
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
                <img src={img} alt={`${product.name} thumbnail ${i + 1}`} loading="lazy" />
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
              alt={product.altText || product.name}
              className={`pdp__main-img ${isZoomed ? 'pdp__main-img--zoomed' : ''}`}
              style={zoomStyle}
              onClick={() => openLightbox(mainImgIdx)}
              loading="eager"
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
                fill={i < Math.round(averageRating) ? 'var(--gold)' : 'none'}
                stroke={i < Math.round(averageRating) ? 'var(--gold)' : 'var(--warm-gray-lt)'}
              />
            ))}
            <span className="pdp__rating-val">{averageRating}</span>
            <span className="pdp__rating-count">({totalReviews} reviews)</span>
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

          {/* Studio Coordination / Complete the Look inside Sidebar */}
          {matchingItems.length > 0 && (
            <div className="pdp__complete-look pdp__complete-look--sidebar">
              <div className="pdp__divider" style={{ margin: '0.5rem 0' }} />
              <div className="section-header section-header--sidebar text-center">
                <span className="label">Studio Coordination</span>
                <h3 className="heading-sm mt-xs">Complete the Look</h3>
              </div>
              
              <div className="pdp__complete-look-container">
                {matchingItems.length > 2 ? (
                  <div className="pdp__complete-look-carousel-wrapper">
                    {matchingItems.length > 1 && (
                      <button 
                        type="button"
                        className="carousel-arrow carousel-arrow--left" 
                        onClick={() => {
                          const el = document.getElementById('complete-look-carousel');
                          if (el) el.scrollBy({ left: -290, behavior: 'smooth' });
                        }} 
                        aria-label="Scroll left"
                      >
                        <ChevronLeft size={16} />
                      </button>
                    )}
                    
                    <div className="pdp__complete-look-carousel" id="complete-look-carousel">
                      {matchingItems.map(item => (
                        <div key={item.id} className="pdp__complete-look-card">
                          <div className="complete-look-card__img-wrap">
                            <img src={item.images[0]} alt={item.name} loading="lazy" />
                          </div>
                          <div className="complete-look-card__info">
                            <div>
                              <span className="complete-look-card__category label">{item.category}</span>
                              <h4 className="complete-look-card__name">{item.name}</h4>
                              <p className="complete-look-card__price">{formatPrice(item.price)}</p>
                            </div>
                            <div className="complete-look-card__actions">
                              <Link to={`/products/${item.slug}`} className="btn btn-outline btn-sm">View</Link>
                              <a
                                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hi AKAAR Studio! I am looking to styled-pair the: "${product.name}" with the matching "${item.name}". Please help.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-gold btn-sm"
                              >
                                Enquire
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {matchingItems.length > 1 && (
                      <button 
                        type="button"
                        className="carousel-arrow carousel-arrow--right" 
                        onClick={() => {
                          const el = document.getElementById('complete-look-carousel');
                          if (el) el.scrollBy({ left: 290, behavior: 'smooth' });
                        }} 
                        aria-label="Scroll right"
                      >
                        <ChevronRight size={16} />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="pdp__complete-look-stack">
                    {matchingItems.map(item => (
                      <div key={item.id} className="pdp__complete-look-card">
                        <div className="complete-look-card__img-wrap">
                          <img src={item.images[0]} alt={item.name} loading="lazy" />
                        </div>
                        <div className="complete-look-card__info">
                          <div>
                            <span className="complete-look-card__category label">{item.category}</span>
                            <h4 className="complete-look-card__name">{item.name}</h4>
                            <p className="complete-look-card__price">{formatPrice(item.price)}</p>
                          </div>
                          <div className="complete-look-card__actions">
                            <Link to={`/products/${item.slug}`} className="btn btn-outline btn-sm">View</Link>
                            <a
                              href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hi AKAAR Studio! I am looking to styled-pair the: "${product.name}" with the matching "${item.name}". Please help.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-gold btn-sm"
                            >
                              Enquire
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ---- DESCRIPTION & CARE SECTION (BELOW THE FOLD) ---- */}
      <section className="pdp__description-section container authentic-texture">
        <div className="pdp__description-grid">
          <div className="pdp__desc-col">
            <div className="editorial-story">
              <span className="editorial-story__label">Atelier Heritage</span>
              <h2 className="editorial-story__title">The Karigari Story</h2>
              <div className="editorial-story__divider">✦ ❦ ✦</div>
              <p className="editorial-story__text">{product.description}</p>
              
              {/* Highlight specs with labels */}
              <div className="editorial-story__specs mt-xl">
                <div className="spec-badge">
                  <span className="spec-badge__title">Fabric</span>
                  <span className="spec-badge__value">{product.fabric}</span>
                </div>
                <div className="spec-badge">
                  <span className="spec-badge__title">Work</span>
                  <span className="spec-badge__value">{product.work}</span>
                </div>
                <div className="spec-badge">
                  <span className="spec-badge__title">Occasion</span>
                  <span className="spec-badge__value">{product.occasion}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pdp__care-col">
            <div className="preservation-block">
              <h3 className="preservation-block__title">Preservation & Care</h3>
              <p className="preservation-block__text">{product.care}</p>
              
              <div className="preservation-block__artisan-note mt-lg">
                <h4 className="artisan-note__title">Karigar Commitment</h4>
                <p className="artisan-note__text">
                  Hand-crafted in our Hyderabad studio using traditional wooden frames. Each Zari stitch and stone placement is individually inspected to guarantee absolute couture excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- REDESIGNED CUSTOMER REVIEWS SECTION (AMAZON/FLIPKART STYLE) ---- */}
      <div className="pdp__editorial-wrapper authentic-texture">
        <section className="pdp__reviews container">
          <div className="section-header">
            <span className="label">Patron Voices</span>
            <h2 className="heading-md">Customer Reviews</h2>
            <p className="body-sm">Stories of fit, fabric, and celebration shared by our studio patrons.</p>
          </div>

          <div className="pdp__reviews-container">
            {/* Left Column: Rating breakdown */}
            <div className="pdp__reviews-breakdown">
              <div className="pdp__rating-overall">
                <div className="overall-score">{averageRating}</div>
                <div className="overall-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < Math.round(averageRating) ? 'var(--gold)' : 'none'}
                      stroke={i < Math.round(averageRating) ? 'var(--gold)' : 'var(--warm-gray-lt)'}
                    />
                  ))}
                </div>
                <div className="overall-count">{totalReviews} Verified Reviews</div>
              </div>
              
              <div className="pdp__rating-bars">
                {[5, 4, 3, 2, 1].map(stars => {
                  const count = starCounts[stars] || 0;
                  const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
                  return (
                    <div key={stars} className="rating-bar-row">
                      <span className="rating-bar-label">{stars} Star</span>
                      <div className="rating-bar-track">
                        <div className="rating-bar-fill" style={{ width: `${percent}%` }} />
                      </div>
                      <span className="rating-bar-percent">{percent}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Filters and reviews list */}
            <div className="pdp__reviews-list-col">
              {/* Reviews Filters */}
              <div className="pdp__reviews-filters">
                <button
                  className={`filter-tab ${selectedFilter === 'all' ? 'filter-tab--active' : ''}`}
                  onClick={() => setSelectedFilter('all')}
                >
                  All reviews
                </button>
                <button
                  className={`filter-tab ${selectedFilter === 'photos' ? 'filter-tab--active' : ''}`}
                  onClick={() => setSelectedFilter('photos')}
                >
                  With photos
                </button>
                <button
                  className={`filter-tab ${selectedFilter === '5star' ? 'filter-tab--active' : ''}`}
                  onClick={() => setSelectedFilter('5star')}
                >
                  5 star
                </button>
                <button
                  className={`filter-tab ${selectedFilter === 'latest' ? 'filter-tab--active' : ''}`}
                  onClick={() => setSelectedFilter('latest')}
                >
                  Latest
                </button>
              </div>

              {/* Reviews Cards List */}
              <div className="pdp__reviews-cards">
                {filteredReviewsList.length === 0 ? (
                  <p className="body-sm text-center py-xl" style={{ color: 'var(--warm-gray)' }}>
                    No reviews fit this filter combination.
                  </p>
                ) : (
                  filteredReviewsList.map(r => {
                    const isLongText = r.text.length > 150;
                    const isExpanded = expandedReviews[r.id];
                    const displayText = isLongText && !isExpanded 
                      ? `${r.text.slice(0, 150)}...` 
                      : r.text;

                    return (
                      <div key={r.id} className={`compact-review-card ${r.pinned ? 'compact-review-card--pinned' : ''}`}>
                        <div className="review-card-meta">
                          <div className="review-card-user">
                            <span className="review-user-name">{r.name}</span>
                            {r.location && <span className="review-user-loc">({r.location})</span>}
                            {r.date && <span className="review-date">{r.date}</span>}
                          </div>
                          
                          {r.verified && (
                            <span className="verified-badge">
                              <CheckCircle size={12} className="verified-badge__icon" />
                              Verified Purchase
                            </span>
                          )}

                          {r.pinned && (
                            <span className="pinned-badge">
                              ✦ Pinned Review
                            </span>
                          )}
                        </div>

                        <div className="review-rating-stars">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              fill={i < r.rating ? 'var(--gold)' : 'none'}
                              stroke={i < r.rating ? 'var(--gold)' : 'var(--warm-gray-lt)'}
                            />
                          ))}
                        </div>

                        <p className="review-text">
                          "{displayText}"
                          {isLongText && (
                            <button
                              type="button"
                              className="read-more-toggle"
                              onClick={() => toggleReviewText(r.id)}
                            >
                              {isExpanded ? ' Show less' : ' Read full review'}
                            </button>
                          )}
                        </p>

                        {r.img && r.img.trim() !== '' && (
                          <div className="review-photos-row">
                            <div 
                              className="review-photo-thumb gold-double-border"
                              onClick={() => setReviewPhotoModal(r.img)}
                              title="Click to view product attachment"
                            >
                              <img src={r.img} alt="Customer product attachment" loading="lazy" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ---- RELATED PRODUCTS ---- */}
      {related.length > 0 && (
        <section className="pdp__related section container">
          <div className="section-header">
            <span className="label">You May Also Love</span>
            <h2 className="heading-md">Related Products</h2>
          </div>
          <div className="grid-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* ---- GALLERY LIGHTBOX ---- */}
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

      {/* ---- REVIEW PHOTO ATTACHMENT MODAL ---- */}
      {reviewPhotoModal && (
        <div className="modal-overlay" onClick={() => setReviewPhotoModal(null)}>
          <div className="modal review-photo-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal__header">
              <h3 className="heading-sm">Review Photo</h3>
              <button className="modal__close" onClick={() => setReviewPhotoModal(null)}><X size={20} /></button>
            </div>
            <div className="modal__body text-center" style={{ padding: '1rem' }}>
              <img 
                src={reviewPhotoModal} 
                alt="Product review attachment preview" 
                style={{ width: '100%', maxHeight: '75vh', objectFit: 'contain', borderRadius: 'var(--radius-md)' }} 
              />
            </div>
          </div>
        </div>
      )}

      {/* ---- SIZE CHART MODAL ---- */}
      {sizeChartOpen && (
        <div className="modal-overlay" onClick={() => setSizeChartOpen(false)}>
          <div className="modal size-chart-modal" onClick={e => e.stopPropagation()}>
            <div className="modal__header">
              <h3 className="heading-sm">Size Guide</h3>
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
