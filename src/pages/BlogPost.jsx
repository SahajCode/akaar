import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, ArrowRight } from 'lucide-react';
import { blogs, products, formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import './BlogPost.css';

export default function BlogPost() {
  const { slug }  = useParams();
  const post      = blogs.find(b => b.slug === slug) || blogs[0];
  const related   = post.relatedProducts?.map(id => products.find(p => p.id === id)).filter(Boolean) || [];
  const otherBlogs = blogs.filter(b => b.id !== post.id);

  return (
    <div className="blog-post">
      {/* Hero */}
      <div className="blog-post__hero">
        <img src={post.image} alt={post.title} className="blog-post__hero-img" />
        <div className="blog-post__hero-overlay" />
        <div className="blog-post__hero-content container">
          <Link to="/blog" className="blog-post__back">
            <ArrowLeft size={16} /> Back to Journal
          </Link>
          <span className="badge badge-featured" style={{alignSelf:'flex-start'}}>{post.category}</span>
          <h1 className="heading-xl" style={{color:'var(--white)', maxWidth:'700px'}}>{post.title}</h1>
          <div className="blog-post__meta">
            <Calendar size={14} />
            <span>{new Date(post.publishedAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>By {post.author}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="blog-post__layout">
          {/* Main content */}
          <article className="blog-post__article">
            <p className="blog-post__excerpt">{post.excerpt}</p>
            <div className="blog-post__content">
              {post.content.split('\n\n').map((para, i) => {
                if (para.startsWith('**') && para.endsWith('**')) {
                  return <h2 key={i} className="heading-sm mt-xl mb-md">{para.replace(/\*\*/g, '')}</h2>;
                }
                if (para.startsWith('**')) {
                  return <p key={i} className="blog-post__para" dangerouslySetInnerHTML={{
                    __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  }} />;
                }
                return <p key={i} className="blog-post__para">{para}</p>;
              })}
            </div>

            {/* Related products */}
            {related.length > 0 && (
              <div className="blog-post__products">
                <h3 className="heading-sm mb-xl">Shop This Look</h3>
                <div className="grid-3">
                  {related.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="blog-post__sidebar">
            <div className="blog-sidebar-card">
              <h4 className="blog-sidebar-card__title">More from the Journal</h4>
              {otherBlogs.map(b => (
                <Link to={`/blog/${b.slug}`} key={b.id} className="blog-sidebar-item">
                  <img src={b.image} alt={b.title} className="blog-sidebar-item__img" />
                  <div>
                    <span className="label" style={{fontSize:'0.65rem'}}>{b.category}</span>
                    <p className="blog-sidebar-item__title">{b.title}</p>
                    <p className="body-sm">{b.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="blog-sidebar-card">
              <h4 className="blog-sidebar-card__title">Need Styling Help?</h4>
              <p className="body-sm mt-sm">Our stylists are just a WhatsApp message away. We'll help you find the perfect outfit for any occasion.</p>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm w-full text-center mt-lg"
                style={{display:'flex', justifyContent:'center'}}
              >
                Chat with a Stylist
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
