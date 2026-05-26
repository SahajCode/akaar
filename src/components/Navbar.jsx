import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { categories } from '../data/products';
import './Navbar.css';

const navLinks = [
  { label: 'Collections', href: '/collections' },
  { label: 'Jewellery', href: '/jewellery' },
  { label: 'Custom Studio', href: '/custom-studio' },
  { label: 'New Arrivals', href: '/products?filter=new' },
  { label: 'Styling Blog', href: '/blog' },
  { label: 'Our Story', href: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [menuOpen, setMenuOpen]         = useState(false);
  const [searchOpen, setSearchOpen]     = useState(false);
  const [searchQuery, setSearchQuery]   = useState('');
  const [shopDropOpen, setShopDropOpen] = useState(false);
  const location  = useLocation();
  const navigate  = useNavigate();
  const searchRef = useRef(null);
  const dropRef   = useRef(null);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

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

  const navClass = [
    'navbar',
    isHome && !scrolled ? 'navbar--transparent' : 'navbar--solid',
    scrolled ? 'navbar--scrolled' : '',
  ].filter(Boolean).join(' ');

  const containerClass = [
    'header-container',
    isHome && !scrolled ? 'header-container--transparent' : 'header-container--solid',
    scrolled ? 'header-container--scrolled' : '',
  ].filter(Boolean).join(' ');

  const settings = typeof window !== 'undefined' && localStorage.getItem('akaar_settings')
    ? JSON.parse(localStorage.getItem('akaar_settings'))
    : { shippingThreshold: '5000' };
  
  const thresholdVal = Number(settings.shippingThreshold || '5000').toLocaleString('en-IN');

  return (
    <>
      <div className={containerClass}>
        {/* Announcement bar */}
        <div className="announcement-bar">
          <p>✦ Free Shipping on Orders Above ₹{thresholdVal} &nbsp;|&nbsp; Custom Sizes Available &nbsp;|&nbsp; WhatsApp Us for Styling Help ✦</p>
        </div>

        <header className={navClass}>
          <div className="navbar__inner container--wide">

            {/* Left Nav */}
            <nav className="navbar__links navbar__links--left" aria-label="Primary navigation">
              {navLinks.slice(0, 3).map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`navbar__link ${location.pathname === link.href ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link to="/" className="navbar__logo" onClick={handleLogoClick} aria-label="AKAAR home">
              <span className="navbar__logo-text">AKAAR</span>
              <span className="navbar__logo-tagline">आकार</span>
            </Link>

            {/* Right Nav */}
            <nav className="navbar__links navbar__links--right" aria-label="Secondary navigation">
              {navLinks.slice(3).map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`navbar__link ${location.pathname === link.href ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="navbar__icons">
              <button
                className="navbar__icon-btn"
                onClick={() => setSearchOpen(s => !s)}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link to="/wishlist" className="navbar__icon-btn" aria-label="Wishlist">
                <Heart size={20} />
              </Link>
              <Link to="/cart" className="navbar__icon-btn" aria-label="Cart">
                <ShoppingBag size={20} />
                <span className="navbar__cart-count">0</span>
              </Link>
              <button
                className="navbar__icon-btn navbar__hamburger"
                onClick={() => setMenuOpen(m => !m)}
                aria-label="Menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Search overlay */}
          {searchOpen && (
            <div className="search-overlay">
              <form onSubmit={handleSearch} className="search-form">
                <Search size={20} className="search-icon" />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for lehengas, sarees, jewellery…"
                  className="search-input"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="search-close">
                  <X size={20} />
                </button>
              </form>
            </div>
          )}
        </header>
      </div>

      {/* Mobile menu drawer */}
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        <div className="mobile-menu__overlay" onClick={() => setMenuOpen(false)} />
        <nav className="mobile-menu__drawer">
          <div className="mobile-menu__header">
            <Link to="/" onClick={(e) => { handleLogoClick(e); setMenuOpen(false); }} className="navbar__logo" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
              <span className="navbar__logo-text">AKAAR</span>
              <span className="navbar__logo-tagline" style={{ display: 'block', fontSize: '0.6rem', textAlign: 'center', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>आकार</span>
            </Link>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={24} /></button>
          </div>

          <div className="mobile-menu__search">
            <form onSubmit={handleSearch}>
              <Search size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search…"
              />
            </form>
          </div>

          <ul className="mobile-menu__links">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link to={link.href} className="mobile-menu__link">{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="mobile-menu__cats">
            <p className="label mb-md">Shop by Category</p>
            {categories.map(cat => (
              <Link key={cat.id} to={`/products?category=${cat.id}`} className="mobile-menu__cat">
                {cat.name}
                <span className="mobile-menu__cat-count">{cat.count}</span>
              </Link>
            ))}
          </div>

          <div className="mobile-menu__footer">
            <Link to="/contact" className="btn btn-gold btn-sm w-full text-center">
              WhatsApp Us
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
