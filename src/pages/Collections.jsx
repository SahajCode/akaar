import { useState } from 'react';
import { Link } from 'react-router-dom';
import { collections } from '../data/products';
import './Collections.css';

const tabs = [
  { id: 'all', name: 'All Lines' },
  { id: 'bridal', name: 'Bridal & Couture' },
  { id: 'festive', name: 'Festive & Pret' },
  { id: 'jewellery', name: 'Jewellery & Accessories' },
  { id: 'bespoke', name: 'Studio & Co-Ed' }
];

export default function Collections() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all'
    ? collections
    : collections.filter(c => c.group === activeTab);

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
        {/* Curated Tabs Navigation */}
        <div className="collections-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`collections-tab-btn ${activeTab === tab.id ? 'collections-tab-btn--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Collections Grid */}
        <div className="collections-grid-refined">
          {filtered.map(col => (
            <Link to={`/products?collection=${col.slug}`} key={col.id} className="collection-refined-card">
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
