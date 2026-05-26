import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const footerLinks = {
  shop: [
    { label: 'New Arrivals', href: '/products?filter=new' },
    { label: 'Lehengas', href: '/products?category=lehenga' },
    { label: 'Sarees', href: '/products?category=saree' },
    { label: 'Anarkalis', href: '/products?category=anarkali' },
    { label: 'Kurtas & Sets', href: '/products?category=kurta' },
    { label: 'Bridal Collection', href: '/products?collection=bridal' },
  ],
  help: [
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Custom Sizing', href: '/contact#custom' },
    { label: 'Care Instructions', href: '/care' },
    { label: 'Shipping Policy', href: '/shipping' },
    { label: 'Returns & Exchange', href: '/returns' },
    { label: 'WhatsApp Support', href: 'https://wa.me/91XXXXXXXXXX' },
  ],
  company: [
    { label: 'About AKAAR', href: '/about' },
    { label: 'Our Story', href: '/about#story' },
    { label: 'Blog & Styling Guide', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Admin Panel', href: '/admin' },
  ],
};

export default function Footer() {
  const settings = typeof window !== 'undefined' && localStorage.getItem('akaar_settings')
    ? JSON.parse(localStorage.getItem('akaar_settings'))
    : { whatsapp: '919063843137', email: 'hello@akaar.in' };

  const location = useLocation();
  const navigate = useNavigate();

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      navigate('/');
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }, 50);
    }
  };

  return (
    <footer className="footer">
      {/* Top ornament */}
      <div className="footer__top">
        <div className="container">
          <div className="footer__cta">
            <div>
              <p className="label">Stay Connected</p>
              <h3 className="heading-md mt-sm">Get Styling Tips & Exclusive Drops</h3>
            </div>
            <form className="footer__newsletter" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="footer__email-input"
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-gold">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand column */}
            <div className="footer__brand">
              <Link to="/" className="footer__logo" onClick={handleLogoClick}>
                <span>AKAAR</span>
                <span className="footer__logo-devanagari">आकार</span>
              </Link>
              <p className="footer__tagline">
                Shaped by design. Rooted in tradition.<br />
                Premium Indian ethnic wear, handcrafted with love.
              </p>
              <div className="footer__socials">
                <a href="#" aria-label="Instagram" className="footer__social-btn">
                  IG
                </a>
                <a href="#" aria-label="Facebook" className="footer__social-btn">
                  FB
                </a>
                <a href="#" aria-label="YouTube" className="footer__social-btn">
                  YT
                </a>
              </div>
              <div className="footer__contact-info">
                <div className="footer__contact-item">
                  <MapPin size={14} />
                  <span>Hyderabad, India</span>
                </div>
                <div className="footer__contact-item">
                  <Phone size={14} />
                  <span>+{settings.whatsapp}</span>
                </div>
                <div className="footer__contact-item">
                  <Mail size={14} />
                  <span>{settings.email}</span>
                </div>
              </div>
            </div>

            {/* Shop links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Shop</h4>
              <ul className="footer__links">
                {footerLinks.shop.map(l => (
                  <li key={l.href}>
                    <Link to={l.href} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Help & Info</h4>
              <ul className="footer__links">
                {footerLinks.help.map(l => (
                  <li key={l.href}>
                    <a 
                      href={l.label === 'WhatsApp Support' ? `https://wa.me/${settings.whatsapp}` : l.href} 
                      className="footer__link"
                      target={l.label === 'WhatsApp Support' ? '_blank' : undefined}
                      rel={l.label === 'WhatsApp Support' ? 'noopener noreferrer' : undefined}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Company</h4>
              <ul className="footer__links">
                {footerLinks.company.map(l => (
                  <li key={l.href}>
                    <Link to={l.href} className="footer__link">{l.label}</Link>
                  </li>
                ))}
              </ul>

              {/* Trust badges */}
              <div className="footer__trust">
                <div className="footer__trust-badge">✦ Authentic Boutique Wear</div>
                <div className="footer__trust-badge">✦ Custom Size Available</div>
                <div className="footer__trust-badge">✦ Secure Enquiry</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p>© {new Date().getFullYear()} AKAAR. All rights reserved.</p>
            <div className="footer__bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
