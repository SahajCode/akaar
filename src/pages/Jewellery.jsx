import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, Heart, Eye } from 'lucide-react';
import { products, formatPrice } from '../data/products';
import './Jewellery.css';

const metalTones = ['Champagne Gold', 'Antique Gold', 'Rose Gold', 'Oxidized Silver'];
const stoneTypes = ['Kundan & Emerald', 'Polki & Ruby', 'Pearls'];
const jewelleryStyles = ['Choker Set', 'Jhumkas', 'Earrings'];
const occasions = ['Bridal / Festive', 'Festive / Party', 'Wedding / Puja', 'Cocktail / Sangeet'];

export default function Jewellery() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedMetals, setSelectedMetals] = useState([]);
  const [selectedStones, setSelectedStones] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [selectedOccasions, setSelectedOccasions] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 30000]);
  const [sort, setSort] = useState('featured');
  const [wishlistedItems, setWishlistedItems] = useState([]);

  const jewelleryProducts = products.filter(p => p.category === 'jewellery');

  // Apply filters
  let filtered = jewelleryProducts.filter(p => {
    // Metal Tone filter
    if (selectedMetals.length > 0 && !selectedMetals.includes(p.metalTone)) return false;
    // Stone Type filter
    if (selectedStones.length > 0 && !selectedStones.includes(p.stoneType)) return false;
    // Style filter
    if (selectedStyles.length > 0 && !selectedStyles.includes(p.style)) return false;
    // Occasion filter
    if (selectedOccasions.length > 0 && !selectedOccasions.some(o => p.occasion.includes(o))) return false;
    // Price range
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
    return true;
  });

  // Apply sorting
  if (sort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'popular') {
    filtered.sort((a, b) => b.reviewCount - a.reviewCount);
  }

  const toggleFilter = (list, setList, item) => {
    if (list.includes(item)) {
      setList(list.filter(x => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const toggleWishlist = (id) => {
    setWishlistedItems(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const clearAllFilters = () => {
    setSelectedMetals([]);
    setSelectedStones([]);
    setSelectedStyles([]);
    setSelectedOccasions([]);
    setPriceRange([0, 30000]);
  };

  const filterCount = selectedMetals.length + selectedStones.length + selectedStyles.length + selectedOccasions.length;

  return (
    <div className="jewellery-page">
      {/* Editorial Header */}
      <section className="jewellery-hero">
        <div className="jewellery-hero__overlay" />
        <div className="jewellery-hero__content container">
          <span className="label">The Jewel Room</span>
          <h1 className="heading-xl">Aakaar Designer Jewellery</h1>
          <p className="body-lg">
            Intricately hand-carved ornaments plated in 22k champagne gold, featuring raw uncut stones, pearls, and meenakari back craftsmanship. Curated looks tailored to pair seamlessly with our ethnic ensembles.
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="jewellery-breadcrumbs container--wide">
        <Link to="/">Home</Link>
        <span>›</span>
        <span>Designer Jewellery</span>
      </div>

      <div className="jewellery-layout container--wide">
        {/* Sidebar Filters */}
        <aside className={`jewellery-sidebar ${filtersOpen ? 'jewellery-sidebar--open' : ''}`}>
          <div className="jewellery-sidebar__header">
            <h2 className="heading-sm">Refine Jewels</h2>
            {filterCount > 0 && (
              <button className="clear-all-btn" onClick={clearAllFilters}>
                Clear ({filterCount})
              </button>
            )}
            <button className="close-sidebar-btn" onClick={() => setFiltersOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <JewelleryFilterGroup title="Metal Tone">
            {metalTones.map(metal => (
              <label key={metal} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedMetals.includes(metal)}
                  onChange={() => toggleFilter(selectedMetals, setSelectedMetals, metal)}
                />
                <span>{metal}</span>
              </label>
            ))}
          </JewelleryFilterGroup>

          <JewelleryFilterGroup title="Stone Type">
            {stoneTypes.map(stone => (
              <label key={stone} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedStones.includes(stone)}
                  onChange={() => toggleFilter(selectedStones, setSelectedStones, stone)}
                />
                <span>{stone}</span>
              </label>
            ))}
          </JewelleryFilterGroup>

          <JewelleryFilterGroup title="Jewellery Style">
            {jewelleryStyles.map(style => (
              <label key={style} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedStyles.includes(style)}
                  onChange={() => toggleFilter(selectedStyles, setSelectedStyles, style)}
                />
                <span>{style}</span>
              </label>
            ))}
          </JewelleryFilterGroup>

          <JewelleryFilterGroup title="Occasion">
            {occasions.map(occ => (
              <label key={occ} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedOccasions.includes(occ)}
                  onChange={() => toggleFilter(selectedOccasions, setSelectedOccasions, occ)}
                />
                <span>{occ}</span>
              </label>
            ))}
          </JewelleryFilterGroup>

          <JewelleryFilterGroup title="Price Limit">
            <div className="price-inputs">
              <span>₹{priceRange[0]}</span>
              <span>₹{priceRange[1]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={30000}
              step={1000}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
              className="price-slider"
            />
          </JewelleryFilterGroup>
        </aside>

        {/* Product Catalog */}
        <div className="jewellery-catalog">
          <div className="catalog-toolbar">
            <button className="mobile-filter-trigger" onClick={() => setFiltersOpen(true)}>
              <SlidersHorizontal size={16} /> Filters {filterCount > 0 && `(${filterCount})`}
            </button>
            <span className="results-count">{filtered.length} curated pieces</span>
            <div className="sort-wrapper">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
                <option value="featured">Featured Pieces</option>
                <option value="popular">Most Desired</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="jewellery-grid">
              {filtered.map(p => (
                <div key={p.id} className="jewellery-card">
                  <div className="jewellery-card__image-container">
                    <img src={p.images[0]} alt={p.name} className="jewellery-card__img" loading="lazy" />
                    <button
                      className={`wishlist-heart ${wishlistedItems.includes(p.id) ? 'wishlist-heart--active' : ''}`}
                      onClick={() => toggleWishlist(p.id)}
                      aria-label="Add to wishlist"
                    >
                      <Heart size={18} fill={wishlistedItems.includes(p.id) ? 'currentColor' : 'none'} />
                    </button>
                    <Link to={`/products/${p.slug}`} className="quick-view-overlay-btn">
                      <Eye size={16} /> Examine Details
                    </Link>
                  </div>
                  <div className="jewellery-card__info">
                    <span className="jewellery-card__stone-tag">{p.stoneType}</span>
                    <h3 className="jewellery-card__title">
                      <Link to={`/products/${p.slug}`}>{p.name}</Link>
                    </h3>
                    <p className="jewellery-card__meta">{p.metalTone} · {p.style}</p>
                    <p className="jewellery-card__price">{formatPrice(p.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-catalog">
              <p className="heading-sm">No Jewellery Matches Your Refinements</p>
              <p className="body-sm mt-sm">Try resetting filters to discover more items.</p>
              <button className="btn btn-outline-gold mt-md" onClick={clearAllFilters}>Reset Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function JewelleryFilterGroup({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="jewellery-filter-group">
      <button className="filter-group-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <ChevronDown size={14} className={open ? 'chevron-rotated' : ''} />
      </button>
      {open && <div className="filter-group-content">{children}</div>}
    </div>
  );
}
