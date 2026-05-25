import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { blogs } from '../data/products';
import './Blog.css';

const categories = ['All', 'Styling Guide', 'Style Tips', 'Occasion Guide', 'Fabric & Care'];

export default function Blog() {
  const featured = blogs[0];
  const rest = blogs.slice(1);

  return (
    <div className="blog-page">
      {/* Editorial Hero */}
      <div className="editorial-hero" style={{ backgroundImage: `url('/product-jewellery-1.png')` }}>
        <div className="editorial-hero__overlay" />
        <div className="editorial-hero__content container">
          <span className="label">AKAAR Styling Guide</span>
          <h1 className="heading-xl">The Journal</h1>
          <p className="body-lg">
            Style inspiration, fabric care wisdom, color coordination guidelines, and stories of craftsmanship curated by our studio designers.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="blog-page__cats">
        <div className="container">
          <div className="blog-cats">
            {categories.map(c => (
              <button key={c} className={`blog-cat-btn ${c === 'All' ? 'blog-cat-btn--active' : ''}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured */}
      <section className="section container">
        <div className="blog-featured">
          <Link to={`/blog/${featured.slug}`} className="blog-featured__img-wrap">
            <img src={featured.image} alt={featured.title} className="blog-featured__img" />
            <span className="blog-featured__cat">{featured.category}</span>
          </Link>
          <div className="blog-featured__content">
            <span className="label">Featured Story</span>
            <h2 className="heading-lg mt-sm">
              <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
            </h2>
            <p className="body-lg mt-md">{featured.excerpt}</p>
            <div className="blog-featured__meta">
              <Calendar size={14} />
              <span>{new Date(featured.publishedAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</span>
              <span>·</span>
              <span>{featured.readTime}</span>
              <span>·</span>
              <span>{featured.author}</span>
            </div>
            <Link to={`/blog/${featured.slug}`} className="btn btn-gold btn-lg mt-xl">
              Read Article <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Other posts */}
        <div className="grid-3 mt-xl">
          {rest.map(post => (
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
                  <span className="blog-card__read">Read Article <ArrowRight size={12} /></span>
                </div>
              </div>
            </Link>
          ))}

          {/* More blogs placeholders */}
          {[
            { title: 'How to Choose Fabric by Season', cat: 'Fabric & Care', img: '/collection-emerald.png', time: '4 min read' },
            { title: 'Matching Jewelry & Footwear for Indian Wear', cat: 'Styling Guide', img: '/product-saree.png', time: '5 min read' },
            { title: 'Outfit Care Tips for Silk and Embroidery', cat: 'Fabric & Care', img: '/about-artisan.png', time: '3 min read' },
          ].map((p, i) => (
            <div key={`extra-${i}`} className="blog-card">
              <div className="blog-card__img-wrap">
                <img src={p.img} alt={p.title} className="blog-card__img" loading="lazy" />
                <span className="blog-card__category">{p.cat}</span>
              </div>
              <div className="blog-card__content">
                <h3 className="blog-card__title">{p.title}</h3>
                <p className="blog-card__excerpt">Expert styling tips and guidance to help you dress your best for every Indian occasion.</p>
                <div className="blog-card__meta">
                  <span>{p.time}</span>
                  <span className="blog-card__read">Coming Soon</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
