import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Ruler, MessageCircle, Lock, Star, ChevronLeft, ChevronRight, Sparkles, Compass } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, collections, blogs, formatPrice } from '../data/products';
import './Home.css';

/* ---- Intersection observer hook for scroll animations ---- */
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ---- Section wrapper ---- */
function AnimatedSection({ children, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`animated-section ${inView ? 'animated-section--visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export default function Home() {
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const jewelleryItems = products.filter(p => p.category === 'jewellery').slice(0, 2);

  /* Hero carousel */
  const [heroSlide, setHeroSlide] = useState(0);
  const heroSlides = [
    {
      image: '/hero-banner-1.png',
      label: 'The Designer Studio',
      heading: 'Shaped by\nDesign',
      sub: 'A premium Indian fashion designer studio offering ethnic wear, custom designer outfits, and fine jewellery.',
      cta: { label: 'Explore Couture', href: '/products' },
    },
    {
      image: '/product-jewellery-1.png',
      label: 'Designer Jewellery 2025',
      heading: 'Royal\nOrnaments',
      sub: 'Handcrafted in 22k gold plating, uncut polki diamonds, and precious emeralds.',
      cta: { label: 'Browse Jewellery', href: '/jewellery' },
    },
    {
      image: '/about-artisan.png',
      label: 'Couture Customizations',
      heading: 'Artisan\nBespoke',
      sub: 'Collaborate with our studio master designers to tailor your dream wedding ensemble.',
      cta: { label: 'Book Consultation', href: '/custom-studio' },
    },
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroSlide(s => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const prevSlide = () => setHeroSlide(s => (s - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setHeroSlide(s => (s + 1) % heroSlides.length);

  return (
    <main className="home">

      {/* ========== HERO ========== */}
      <section className="hero" aria-label="Hero banner">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`hero__slide ${i === heroSlide ? 'hero__slide--active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden={i !== heroSlide}
          >
            <div className="hero__overlay" />
            <div className="hero__content container--wide">
              <span className="label hero__label">{slide.label}</span>
              <h1 className="hero__heading">
                {slide.heading.split('\n').map((line, j) => (
                  <span key={j}>{line}<br /></span>
                ))}
              </h1>
              <p className="hero__sub">{slide.sub}</p>
              <div className="hero__ctas">
                <Link to={slide.cta.href} className="btn btn-gold btn-lg">
                  {slide.cta.label} <ArrowRight size={16} />
                </Link>
                <Link to="/collections" className="btn btn-outline hero__btn-outline btn-lg">
                  View Collections
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Nav arrows */}
        <button className="hero__arrow hero__arrow--prev" onClick={prevSlide} aria-label="Previous slide">
          <ChevronLeft size={24} />
        </button>
        <button className="hero__arrow hero__arrow--next" onClick={nextSlide} aria-label="Next slide">
          <ChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="hero__dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero__dot ${i === heroSlide ? 'hero__dot--active' : ''}`}
              onClick={() => setHeroSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ========== TRUST STRIP ========== */}
      <div className="trust-strip">
        <div className="trust-strip-inner container--wide">
          {[
            { icon: <Shield size={16} />, text: 'Heritage Handloom Weaves' },
            { icon: <Compass size={16} />, text: 'Bespoke Couture Studio' },
            { icon: <MessageCircle size={16} />, text: 'Personal Stylist Booking' },
            { icon: <Lock size={16} />, text: 'Insured Global Shipping' },
          ].map(b => (
            <div key={b.text} className="trust-badge">
              {b.icon} {b.text}
            </div>
          ))}
        </div>
      </div>

      {/* ========== SECTION 1: NEW DESIGNER ARRIVALS ========== */}
      <AnimatedSection>
        <section className="section home-products">
          <div className="container">
            <div className="section-header">
              <span className="label">Fresh Off the Loom</span>
              <h2 className="heading-lg">New Designer Arrivals</h2>
              <p className="body-lg">Discover our latest collection of hand-embellished couture and bespoke jewellery pieces.</p>
            </div>

            <div className="grid-4">
              {newArrivals.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            <div className="text-center mt-xl">
              <Link to="/products?filter=new" className="btn btn-outline-gold btn-lg">
                View All Arrivals <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 2: SIGNATURE AKAAR COLLECTIONS ========== */}
      <AnimatedSection>
        <section className="section home-collections home-products--alt">
          <div className="container">
            <div className="section-header">
              <span className="label">The Studio Lines</span>
              <h2 className="heading-lg">Signature AKAAR Collections</h2>
              <p className="body-lg">From bridal grandeur to modern coordinates — discover curated aesthetics wreathed in tradition.</p>
            </div>

            <div className="collections-grid">
              {collections.map((col, i) => (
                <Link
                  to={`/products?collection=${col.slug}`}
                  key={col.id}
                  className={`collection-card ${i === 0 ? 'collection-card--hero' : ''}`}
                >
                  <img src={col.image} alt={col.name} className="collection-card__img" loading="lazy" />
                  <div className="collection-card__overlay" />
                  <div className="collection-card__content">
                    <span className="label collection-card__season">{col.season}</span>
                    <h3 className="collection-card__name">{col.name}</h3>
                    <p className="collection-card__tagline">{col.tagline}</p>
                    <span className="collection-card__cta">
                      View Collection <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 3: FESTIVE & BRIDAL EDIT ========== */}
      <AnimatedSection>
        <section className="festive-banner">
          <div className="festive-banner__img-wrap">
            <img src="/collection-festive.png" alt="Festive & Bridal Edit" className="festive-banner__img" loading="lazy" />
            <div className="festive-banner__overlay" />
          </div>
          <div className="festive-banner__content">
            <div className="ornament">
              <div className="ornament-diamond" />
            </div>
            <span className="label">Couture Edit</span>
            <h2 className="heading-lg mt-sm">Festive & Bridal Edit</h2>
            <p className="body-lg mt-md">
              A celebration of royal embroideries, raw hand-spun silks, and elaborate zardozi craft. Curated for the modern bride and family celebrations.
            </p>
            <Link to="/products?collection=bridal" className="btn btn-gold btn-lg mt-xl">
              Explore Bridal Lookbook <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 4: DESIGNER JEWELLERY ========== */}
      <AnimatedSection>
        <section className="section home-jewellery home-products--alt">
          <div className="container">
            <div className="section-header">
              <span className="label">The Jewel Gallery</span>
              <h2 className="heading-lg">Designer Jewellery</h2>
              <p className="body-lg">Complement your couture. Explore premium hand-carved Kundan chokers, Polki jhumkas, and royal ornaments.</p>
            </div>

            <div className="jewellery-highlights-grid">
              <div className="jewellery-highlight-banner">
                <div className="jewellery-highlight-banner__img-wrap">
                  <img src="/product-jewellery-1.png" alt="Bespoke Jewellery Showcase" className="jewellery-highlight-banner__img" />
                  <div className="jewellery-highlight-banner__overlay" />
                </div>
                <div className="jewellery-highlight-banner__content">
                  <h3 className="heading-md">22k Gold Kundan & Polki</h3>
                  <p className="body-sm mt-sm">Each piece is handcrafted using antique filigree work, teardrop emeralds, and fine meenakari. Created to elevate standard bridal ensembles.</p>
                  <Link to="/jewellery" className="btn btn-gold btn-sm mt-md">Visit Jewel Room</Link>
                </div>
              </div>

              <div className="jewellery-highlight-products">
                {jewelleryItems.map(p => (
                  <div key={p.id} className="jewellery-highlight-card">
                    <img src={p.images[0]} alt={p.name} className="jewellery-highlight-card__img" />
                    <div className="jewellery-highlight-card__info">
                      <span className="jewellery-card__stone-tag">{p.stoneType}</span>
                      <h4 className="heading-xs mt-xs"><Link to={`/products/${p.slug}`}>{p.name}</Link></h4>
                      <p className="body-sm price-tag mt-xs">{formatPrice(p.price)}</p>
                      <Link to={`/products/${p.slug}`} className="body-sm text-link mt-xs">Examine detailing &rsaquo;</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 5: COMPLETE THE LOOK ========== */}
      <AnimatedSection>
        <section className="section complete-look-section">
          <div className="container">
            <div className="section-header text-center">
              <span className="label">Stylist Pairings</span>
              <h2 className="heading-lg">Complete the Look</h2>
              <p className="body-lg max-w-600">Discover styling coordination. Our studio stylists align fine jewellery with matching couture for harmonious bridal and sangeet looks.</p>
            </div>

            <div className="complete-look-layout mt-xl">
              {/* Outfit Card */}
              <div className="look-product-box look-product-box--outfit">
                <img src="/product-lehenga.png" alt="Bridal Lehenga" className="look-product-img" />
                <div className="look-product-info">
                  <span className="badge badge-look">The Outfit</span>
                  <h3 className="heading-xs mt-xs">Ivory Zardozi Bridal Lehenga</h3>
                  <p className="body-sm">₹45,000</p>
                  <Link to="/products/ivory-zardozi-bridal-lehenga" className="btn btn-outline btn-sm mt-sm">View Outfit</Link>
                </div>
              </div>

              {/* Stylist Card */}
              <div className="stylist-card">
                <div className="stylist-card__icon"><Sparkles size={24} /></div>
                <h3 className="heading-sm mt-sm font-primary">Stylist's Note</h3>
                <div className="stylist-card__line"></div>
                <p className="body-sm mt-md">
                  "Contrast the pristine ivory silk of the <strong>Zardozi Bridal Lehenga</strong> with the rich forest green drops of our <strong>Royal Kundan Choker Set</strong>. The champagne gold base plating of the jewellery mirrors the intricate, hand-stitched zardozi gold threads, crafting a coordinated heritage statement."
                </p>
                <a href="https://wa.me/919063843137?text=Hi%20AKAAR!%20I%20would%20like%20to%20enquire%20about%20the%20Ivory%20Lehenga%20and%20Kundan%20Choker%20look." 
                   target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm mt-lg">
                  Enquire this Look
                </a>
              </div>

              {/* Jewellery Card */}
              <div className="look-product-box look-product-box--jewels">
                <img src="/product-jewellery-1.png" alt="Kundan Choker Set" className="look-product-img" />
                <div className="look-product-info">
                  <span className="badge badge-look">The Jewellery</span>
                  <h3 className="heading-xs mt-xs">Royal Kundan Choker Set</h3>
                  <p className="body-sm">₹24,500</p>
                  <Link to="/products/royal-kundan-choker-set" className="btn btn-outline btn-sm mt-sm">View Jewels</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 6: CUSTOM STUDIO ========== */}
      <AnimatedSection>
        <section className="about-strip section home-products--alt">
          <div className="container">
            <div className="about-strip__grid">
              <div className="about-strip__img-wrap">
                <img src="/about-artisan.png" alt="AKAAR studio master designer drafting" className="about-strip__img" loading="lazy" />
                <div className="about-strip__img-badge">
                  <span className="about-strip__badge-number">100%</span>
                  <span className="about-strip__badge-text">Bespoke Couture</span>
                </div>
              </div>
              <div className="about-strip__content">
                <span className="label">Custom Studio</span>
                <h2 className="heading-lg mt-sm">Step Into Our Bespoke Couture Room</h2>
                <div className="ornament mt-md mb-md">
                  <div className="ornament-diamond" />
                </div>
                <p className="body-lg">
                  AKAAR Couture functions as a collaborative design studio. If you are looking for a completely custom wedding lehenga, specific necklines on anarkalis, or matching jewellery suites, our studio stylists and karigars will build it for you.
                </p>
                <p className="body-lg mt-md">
                  Submit your outfit sketches, color preferences, and target date. We manage everything from textile sourcing to patterns and hand-embroidery.
                </p>
                <Link to="/custom-studio" className="btn btn-gold btn-lg mt-xl">
                  Explore Custom Couture <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 7: STYLING JOURNAL ========== */}
      <AnimatedSection>
        <section className="section blog-highlight">
          <div className="container">
            <div className="section-header">
              <span className="label">Style Insights</span>
              <h2 className="heading-lg">The Styling Journal</h2>
              <p className="body-lg">Artisanal guides, styling coordination rules, and designer insights from our studio editors.</p>
            </div>

            <div className="grid-3">
              {blogs.map(post => (
                <Link to={`/blog/${post.slug}`} key={post.id} className="blog-card">
                  <div className="blog-card__img-wrap">
                    <img src={post.image} alt={post.title} className="blog-card__img" loading="lazy" />
                    <span className="blog-card__category">{post.category}</span>
                  </div>
                  <div className="blog-card__content">
                    <h3 className="blog-card__title">{post.title}</h3>
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                    <div className="blog-card__meta">
                      <span>{post.readTime}</span>
                      <span className="blog-card__read">Read Journal <ArrowRight size={12} /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-xl">
              <Link to="/blog" className="btn btn-outline btn-lg">
                Visit Styling Journal <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== SECTION 8: CUSTOMER LOOKS ========== */}
      <AnimatedSection>
        <section className="insta-strip section--sm home-products--alt">
          <div className="container">
            <div className="section-header">
              <span className="label">Studio Patrons</span>
              <h2 className="heading-md">Patron & Customer Looks</h2>
              <p className="body-lg">Real brides, statement celebrations. Discover how our patrons styled AKAAR outfits and jewellery.</p>
            </div>
            <div className="insta-grid">
              {[
                '/product-lehenga.png',
                '/product-jewellery-1.png',
                '/collection-festive.png',
                '/product-jewellery-2.png',
                '/collection-emerald.png',
                '/product-gown-1.png',
              ].map((img, i) => (
                <div key={i} className="insta-item">
                  <img src={img} alt={`Patron look ${i + 1}`} className="insta-item__img" loading="lazy" />
                  <div className="insta-item__overlay">
                    <span>AKAAR Studio Patron</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ========== CTA STRIP ========== */}
      <section className="cta-strip">
        <div className="container text-center">
          <div className="ornament mb-xl">
            <div className="ornament-diamond" />
          </div>
          <h2 className="heading-lg">Co-Create Your Dream Ensemble</h2>
          <p className="body-lg mt-md">Connect directly with our head of design for sizing guidelines, jewellery pairings, and bespoke sketch designs.</p>
          <div className="cta-strip__btns mt-xl">
            <a href="https://wa.me/919063843137?text=Hi%20AKAAR!%20I%20would%20like%20to%20schedule%20a%20design%20consultation."
               className="btn btn-whatsapp btn-lg"
               target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> Schedule Design Consultation
            </a>
            <Link to="/custom-studio" className="btn btn-outline-gold btn-lg">
              Visit Bespoke Studio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
