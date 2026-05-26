import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './styles/WhatsAppFAB.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Collections from './pages/Collections';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Admin from './pages/admin/Admin';
import Jewellery from './pages/Jewellery';
import CustomStudio from './pages/CustomStudio';

const settings = typeof window !== 'undefined' && localStorage.getItem('akaar_settings')
  ? JSON.parse(localStorage.getItem('akaar_settings'))
  : { whatsapp: '919063843137' };

const WA_NUMBER = settings.whatsapp;
const WA_MSG    = encodeURIComponent('Hi AKAAR! I would like to enquire about a piece.');

function WhatsAppFAB() {
  const [visible, setVisible] = useState(false);

  // Slide in after 1.5 s so it doesn't compete with page load
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-fab ${visible ? 'wa-fab--visible' : ''}`}
      aria-label="Chat with AKAAR on WhatsApp"
    >
      {/* Pulse rings */}
      <span className="wa-fab__ring wa-fab__ring--1" aria-hidden="true" />
      <span className="wa-fab__ring wa-fab__ring--2" aria-hidden="true" />

      {/* WhatsApp SVG icon */}
      <svg
        className="wa-fab__icon"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>

      {/* Hover tooltip */}
      <span className="wa-fab__label" aria-hidden="true">Chat with us</span>
    </a>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function Layout({ children }) {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}

function SEOUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem('akaar_settings')) || {
      seoTitle: 'AKAAR – Shaped by Design | Premium Indian Boutique',
      seoDescription: 'Premium Indian fashion designer studio offering ethnic wear, custom designer outfits, and designer jewellery.',
      seoKeywords: 'designer studio, indian wear, wedding lehenga, custom outfits, designer jewellery, hyderabad fashion',
      aboutSeoTitle: 'Our Heritage & Journey | AKAAR Studio',
      aboutSeoDescription: 'Read the story of Ankita Sarkar, creative visionary behind AKAAR, and our commitment to weavers and craftsmanship.',
      customStudioSeoTitle: 'Bespoke Custom Couture Room | AKAAR',
      customStudioSeoDescription: 'Co-create your wedding lehenga or matching polki suites with our designers and karigars.'
    };

    let title = savedSettings.seoTitle;
    let description = savedSettings.seoDescription;
    let keywords = savedSettings.seoKeywords;

    if (pathname === '/about') {
      title = savedSettings.aboutSeoTitle || title;
      description = savedSettings.aboutSeoDescription || description;
    } else if (pathname === '/custom-studio') {
      title = savedSettings.customStudioSeoTitle || title;
      description = savedSettings.customStudioSeoDescription || description;
    } else if (pathname === '/jewellery') {
      title = `Fine Handcrafted Jewellery Room | ${savedSettings.storeName || 'AKAAR'}`;
      description = `Discover 22k gold plated Kundan necklaces, Polki jhumkas and statement heirloom accessories.`;
    } else if (pathname === '/collections') {
      title = `Signature Couture Collections | ${savedSettings.storeName || 'AKAAR'}`;
    }

    document.title = title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = keywords;
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <SEOUpdater />
      <Layout>
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/collections"       element={<Collections />} />
          <Route path="/jewellery"         element={<Jewellery />} />
          <Route path="/custom-studio"     element={<CustomStudio />} />
          <Route path="/products"          element={<ProductListing />} />
          <Route path="/products/:slug"    element={<ProductDetail />} />
          <Route path="/about"             element={<About />} />
          <Route path="/blog"              element={<Blog />} />
          <Route path="/blog/:slug"        element={<BlogPost />} />
          <Route path="/contact"           element={<Contact />} />
          <Route path="/admin"             element={<Admin />} />
          <Route path="/admin/*"           element={<Admin />} />
          {/* Catch-all */}
          <Route path="*" element={
            <div style={{paddingTop:'calc(var(--nav-height) + 4rem)', textAlign:'center', padding:'8rem 1rem'}}>
              <h1 className="heading-xl">404</h1>
              <p className="body-lg mt-md">Page not found</p>
              <a href="/" className="btn btn-gold btn-lg mt-xl" style={{display:'inline-flex'}}>Go Home</a>
            </div>
          } />
        </Routes>
      </Layout>
    </>
  );
}
