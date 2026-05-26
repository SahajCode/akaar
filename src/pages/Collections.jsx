import { Link } from 'react-router-dom';
import './Collections.css';

import { siteTexts } from '../data/products';
import './Collections.css';

export default function Collections() {
  const mainCollections = siteTexts.mainCollections || [
    {
      id: 'sig',
      name: 'Signature AKAAR Collection',
      tagline: 'Handwoven heritage and bespoke tailoring',
      image: '/hero-banner-1.png',
      season: 'Signature Line',
      link: '/products',
      productCount: 42
    },
    {
      id: 'bridal',
      name: 'Bridal Collection',
      tagline: 'Ornate gold thread zardozi and raw silk vows',
      image: '/product-lehenga.png',
      season: 'Bridal Couture',
      link: '/products?collection=bridal-couture',
      productCount: 24
    },
    {
      id: 'jewel',
      name: 'Designer Jewellery',
      tagline: 'Artisanal 22k gold plated Kundan & Polki ornaments',
      image: '/product-jewellery-1.png',
      season: 'Fine Jewels',
      link: '/jewellery',
      productCount: 25
    },
    {
      id: 'lehenga',
      name: 'Lehenga Collection',
      tagline: 'Intricate gota patti and cutdana wedding ensembles',
      image: '/collection-festive.png',
      season: 'Festive Couture',
      link: '/products?category=lehenga',
      productCount: 30
    },
    {
      id: 'celeb',
      name: 'Celebrity Inspired Collection',
      tagline: 'Recreate iconic red carpet styles by Ankita Sarkar',
      image: '/product-gown-1.png',
      season: 'Studio Picks',
      link: '/products?collection=celebrity-inspired',
      productCount: 14
    },
    {
      id: 'everyday',
      name: 'Everyday / Daily Wear Collection',
      tagline: 'Ready-to-wear premium silk kurtas and palazzo sets',
      image: '/collection-emerald.png',
      season: 'Luxury Pret',
      link: '/products?collection=luxury-pret',
      productCount: 35
    }
  ];
  return (
    <div className="collections-page">
      {/* Editorial Hero */}
      <div className="editorial-hero" style={{ backgroundImage: `url('/hero-banner-1.png')` }}>
        <div className="editorial-hero__overlay" />
        <div className="editorial-hero__content container">
          <span className="label">The Studio Chapters</span>
          <h1 className="heading-xl">Our Collections</h1>
          <p className="body-lg">
            Every collection is a Chapter — handcrafted silk threads, uncut gemstones, and silhouettes co-created with weavers and patrons.
          </p>
        </div>
      </div>

      <section className="section container">
        {/* Collections Grid */}
        <div className="collections-grid-refined">
          {mainCollections.map(col => (
            <Link to={col.link} key={col.id} className="collection-refined-card">
              <div className="collection-refined-card__img-wrap">
                <img src={col.image} alt={col.name} className="collection-refined-card__img" loading="lazy" />
                <div className="collection-refined-card__overlay" />
              </div>
              <div className="collection-refined-card__content">
                <span className="collection-refined-card__season">{col.season}</span>
                <h3 className="collection-refined-card__name">{col.name}</h3>
                <p className="collection-refined-card__tagline">{col.tagline}</p>
                <div className="collection-refined-card__footer">
                  <span className="collection-refined-card__count">{col.productCount} pieces</span>
                  <span className="explore-link">Explore &rsaquo;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
