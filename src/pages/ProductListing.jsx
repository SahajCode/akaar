import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, Check } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories, collections, formatPrice } from '../data/products';
import './ProductListing.css';

const occasions   = ['Bridal / Wedding', 'Festive / Party', 'Office / Casual', 'Wedding / Puja', 'Cocktail / Sangeet', 'Casual / Travel'];
const fabrics     = ['Pure Silk', 'Georgette', 'Banarasi Silk', 'Chanderi Silk', 'Net & Satin', 'Cotton Silk', 'Tissue Silk', 'Linen Cotton'];
const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'];
const styleTypes  = ['Bridal', 'Festive', 'Casual'];
const colors      = ['Ivory', 'Blue', 'Wine', 'Emerald', 'Rose', 'Maroon', 'Sage', 'Gold'];

const colorHexMap = {
  Ivory: '#FAF8F3',
  Blue: '#1E3A8A',
  Wine: '#6B1D2F',
  Emerald: '#065F46',
  Rose: '#DB2777',
  Maroon: '#6B1A2A',
  Sage: '#86EFAC',
  Gold: '#C9A84C'
};

const metalTones  = ['Champagne Gold', 'Antique Gold', 'Rose Gold', 'Oxidized Silver'];
const stoneTypes  = ['Kundan & Emerald', 'Polki & Ruby', 'Pearls'];
const jewelleryStyles = ['Choker Set', 'Jhumkas', 'Earrings'];

const sortOptions = [
  { value: 'new',       label: 'New Arrivals' },
  { value: 'popular',   label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc',label: 'Price: High to Low' },
];

export default function ProductListing() {
  const [searchParams]           = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort]          = useState('new');
  
  // Sidebar filters states
  const [selectedCats, setSelectedCats]       = useState([]);
  const [selectedFabrics, setSelectedFabrics]   = useState([]);
  const [selectedOccs, setSelectedOccs]         = useState([]);
  const [selectedSizes, setSelectedSizes]       = useState([]);
  const [selectedStyles, setSelectedStyles]     = useState([]);
  const [selectedColors, setSelectedColors]     = useState([]);
  const [selectedMetals, setSelectedMetals]     = useState([]);
  const [selectedStones, setSelectedStones]     = useState([]);
  const [selectedJStyles, setSelectedJStyles]   = useState([]);
  const [availability, setAvailability]         = useState([]); // ['in-stock', 'made-to-order']
  const [priceRange, setPriceRange]             = useState([0, 60000]);

  const collectionFilter = searchParams.get('collection');
  const categoryFilter   = searchParams.get('category');
  const filterNew        = searchParams.get('filter') === 'new';
  const searchQ          = searchParams.get('q');

  // Sync category filter from search params if it changes
  useEffect(() => {
    if (categoryFilter) {
      setSelectedCats([categoryFilter]);
    } else {
      setSelectedCats([]);
    }
  }, [categoryFilter]);

  // derive active heading & metadata
  const activeCol = collectionFilter ? collections.find(c => c.slug === collectionFilter) : null;
  const pageTitle = searchQ
    ? `Search: "${searchQ}"`
    : activeCol
    ? activeCol.name
    : categoryFilter
    ? categories.find(c => c.id === categoryFilter)?.name || 'Products'
    : filterNew ? 'New Arrivals' : 'All Products';

  const heroImage = activeCol
    ? activeCol.image
    : categoryFilter === 'jewellery'
    ? '/product-jewellery-1.png'
    : '/hero-banner-1.png';

  const heroDesc = activeCol
    ? activeCol.description
    : categoryFilter === 'jewellery'
    ? 'Plated in 22k champagne gold, featuring uncut stones, emeralds, and meenakari artwork.'
    : 'Discover handcrafted ethnic wear, custom designer outfits, and luxury heritage jewellery.';

  let filtered = [...products];
  if (filterNew)        filtered = filtered.filter(p => p.isNew);
  if (collectionFilter) {
    filtered = filtered.filter(p => {
      if (p.collection === collectionFilter) return true;
      if (collectionFilter === 'bridal-couture' && p.collection === 'bridal') return true;
      if (collectionFilter === 'luxury-pret' && p.collection === 'everyday') return true;
      if (collectionFilter === 'celebrity-inspired' && p.collection === 'festive') return true;
      return false;
    });
  }
  
  // Apply state filtering
  if (selectedCats.length)   filtered = filtered.filter(p => selectedCats.includes(p.category));
  if (selectedFabrics.length) filtered = filtered.filter(p => p.fabric && selectedFabrics.some(f => p.fabric.toLowerCase().includes(f.toLowerCase())));
  if (selectedOccs.length)   filtered = filtered.filter(p => p.occasion && selectedOccs.some(o => p.occasion.toLowerCase().includes(o.split(' / ')[0].toLowerCase())));
  if (selectedSizes.length)  filtered = filtered.filter(p => p.sizes && p.sizes.some(s => selectedSizes.includes(s)));
  
  // Style type filtering (Bridal / Festive / Casual)
  if (selectedStyles.length) {
    filtered = filtered.filter(p => p.occasion && selectedStyles.some(s => p.occasion.toLowerCase().includes(s.toLowerCase())));
  }

  // Color filtering
  if (selectedColors.length) {
    filtered = filtered.filter(p => p.color && selectedColors.some(c => p.color.toLowerCase().includes(c.toLowerCase())));
  }

  // Jewellery Specific Filters
  if (selectedMetals.length) filtered = filtered.filter(p => selectedMetals.includes(p.metalTone));
  if (selectedStones.length) filtered = filtered.filter(p => selectedStones.includes(p.stoneType));
  if (selectedJStyles.length) filtered = filtered.filter(p => selectedJStyles.includes(p.style));
  
  // Availability filter (stock > 5 is ready to ship, otherwise custom fitting made-to-order)
  if (availability.length > 0) {
    filtered = filtered.filter(p => {
      if (availability.includes('in-stock') && p.stock > 5) return true;
      if (availability.includes('made-to-order') && p.stock <= 5) return true;
      return false;
    });
  }

  // Price range filtering
  filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

  // Sorting
  if (sort === 'new')       filtered.sort((a,b) => b.id - a.id);
  if (sort === 'popular')   filtered.sort((a,b) => b.reviewCount - a.reviewCount);
  if (sort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  if (sort === 'price-desc')filtered.sort((a,b) => b.price - a.price);

  const toggleFilter = (arr, setArr, val) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const clearAll = () => {
    setSelectedCats([]);
    setSelectedFabrics([]);
    setSelectedOccs([]);
    setSelectedSizes([]);
    setSelectedStyles([]);
    setSelectedColors([]);
    setSelectedMetals([]);
    setSelectedStones([]);
    setSelectedJStyles([]);
    setAvailability([]);
    setPriceRange([0, 60000]);
  };

  const activeFilterCount = 
    selectedCats.length + 
    selectedFabrics.length + 
    selectedOccs.length + 
    selectedSizes.length + 
    selectedStyles.length + 
    selectedColors.length + 
    selectedMetals.length + 
    selectedStones.length + 
    selectedJStyles.length +
    availability.length;

  const isJewelleryActive = selectedCats.includes('jewellery') || categoryFilter === 'jewellery';

  return (
    <div className="plp">
      {/* Editorial Hero */}
      <div className="editorial-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="editorial-hero__overlay" />
        <div className="editorial-hero__content container">
          <span className="label">Couture Catalog</span>
          <h1 className="heading-xl">{pageTitle}</h1>
          <p className="body-lg">{heroDesc}</p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="plp__breadcrumb container--wide">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/collections">Collections</Link>
        <span>›</span>
        <span>{pageTitle}</span>
      </div>

      <div className="plp__layout container--wide">
        {/* Sidebar filters */}
        <aside className={`plp__sidebar ${filtersOpen ? 'plp__sidebar--open' : ''}`}>
          <div className="plp__sidebar-header">
            <h2 className="heading-sm">Refine Catalog</h2>
            {activeFilterCount > 0 && (
              <button className="plp__clear" onClick={clearAll}>
                Clear All ({activeFilterCount})
              </button>
            )}
            <button className="plp__sidebar-close" onClick={() => setFiltersOpen(false)}>
              <X size={20} />
            </button>
          </div>

          {/* Category Filter */}
          <FilterGroup title="Category">
            {categories.map(cat => (
              <label key={cat.id} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedCats.includes(cat.id)}
                  onChange={() => toggleFilter(selectedCats, setSelectedCats, cat.id)}
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </FilterGroup>

          {/* Style Line (Bridal / Festive / Casual) */}
          <FilterGroup title="Style Type">
            {styleTypes.map(s => (
              <label key={s} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedStyles.includes(s)}
                  onChange={() => toggleFilter(selectedStyles, setSelectedStyles, s)}
                />
                <span>{s} Wear</span>
              </label>
            ))}
          </FilterGroup>

          {/* Render Jewellery-specific filters if Jewellery is active */}
          {isJewelleryActive ? (
            <>
              <FilterGroup title="Metal Tone">
                {metalTones.map(m => (
                  <label key={m} className="filter-check">
                    <input
                      type="checkbox"
                      checked={selectedMetals.includes(m)}
                      onChange={() => toggleFilter(selectedMetals, setSelectedMetals, m)}
                    />
                    <span>{m}</span>
                  </label>
                ))}
              </FilterGroup>

              <FilterGroup title="Stone Type">
                {stoneTypes.map(s => (
                  <label key={s} className="filter-check">
                    <input
                      type="checkbox"
                      checked={selectedStones.includes(s)}
                      onChange={() => toggleFilter(selectedStones, setSelectedStones, s)}
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </FilterGroup>

              <FilterGroup title="Jewellery Type">
                {jewelleryStyles.map(st => (
                  <label key={st} className="filter-check">
                    <input
                      type="checkbox"
                      checked={selectedJStyles.includes(st)}
                      onChange={() => toggleFilter(selectedJStyles, setSelectedJStyles, st)}
                    />
                    <span>{st}</span>
                  </label>
                ))}
              </FilterGroup>
            </>
          ) : (
            <>
              {/* Garment Fabric Filters */}
              <FilterGroup title="Fabric">
                {fabrics.map(f => (
                  <label key={f} className="filter-check">
                    <input
                      type="checkbox"
                      checked={selectedFabrics.includes(f)}
                      onChange={() => toggleFilter(selectedFabrics, setSelectedFabrics, f)}
                    />
                    <span>{f}</span>
                  </label>
                ))}
              </FilterGroup>

              {/* Garment Size Filters */}
              <FilterGroup title="Size">
                <div className="filter-size-grid">
                  {sizeOptions.map(s => (
                    <button
                      key={s}
                      className={`filter-size-btn ${selectedSizes.includes(s) ? 'filter-size-btn--active' : ''}`}
                      onClick={() => toggleFilter(selectedSizes, setSelectedSizes, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </FilterGroup>
            </>
          )}

          {/* Color Swatch Selector */}
          <FilterGroup title="Color Palette">
            <div className="filter-color-swatches">
              {colors.map(c => (
                <button
                  key={c}
                  className={`color-swatch-btn ${selectedColors.includes(c) ? 'color-swatch-btn--active' : ''}`}
                  style={{ backgroundColor: colorHexMap[c] }}
                  onClick={() => toggleFilter(selectedColors, setSelectedColors, c)}
                  title={c}
                >
                  {selectedColors.includes(c) && <Check size={12} className="swatch-check" />}
                </button>
              ))}
            </div>
          </FilterGroup>

          {/* Availability Status */}
          <FilterGroup title="Availability">
            <label className="filter-check">
              <input
                type="checkbox"
                checked={availability.includes('in-stock')}
                onChange={() => toggleFilter(availability, setAvailability, 'in-stock')}
              />
              <span>Ready to Dispatch</span>
            </label>
            <label className="filter-check">
              <input
                type="checkbox"
                checked={availability.includes('made-to-order')}
                onChange={() => toggleFilter(availability, setAvailability, 'made-to-order')}
              />
              <span>Bespoke Fitting (Made to Order)</span>
            </label>
          </FilterGroup>

          {/* Occasion Filters */}
          <FilterGroup title="Occasion">
            {occasions.map(o => (
              <label key={o} className="filter-check">
                <input
                  type="checkbox"
                  checked={selectedOccs.includes(o)}
                  onChange={() => toggleFilter(selectedOccs, setSelectedOccs, o)}
                />
                <span>{o}</span>
              </label>
            ))}
          </FilterGroup>

          {/* Price Filter */}
          <FilterGroup title="Price Limit">
            <div className="filter-price">
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>
            <input
              type="range"
              min={0}
              max={60000}
              step={1000}
              value={priceRange[1]}
              onChange={e => setPriceRange([priceRange[0], +e.target.value])}
              className="filter-range"
            />
          </FilterGroup>
        </aside>

        {/* Main Product Listing */}
        <div className="plp__main">
          {/* Toolbar */}
          <div className="plp__toolbar">
            <div className="plp__toolbar-left">
              <button
                className="plp__filter-toggle"
                onClick={() => setFiltersOpen(f => !f)}
              >
                <SlidersHorizontal size={16} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="plp__filter-badge">{activeFilterCount}</span>
                )}
              </button>
              <span className="plp__count body-sm">{filtered.length} matching pieces</span>
            </div>
            <div className="plp__toolbar-right">
              <select
                className="plp__sort"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="plp__grid">
              {filtered.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="plp__empty">
              <p className="heading-sm">No Ensembles Found</p>
              <p className="body-sm mt-md">Adjust filters to find available coordinates.</p>
              <button className="btn btn-outline-gold mt-xl" onClick={clearAll}>Clear Filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter backdrop */}
      {filtersOpen && (
        <div className="plp__backdrop" onClick={() => setFiltersOpen(false)} />
      )}
    </div>
  );
}

function FilterGroup({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="filter-group">
      <button className="filter-group__header" onClick={() => setOpen(o => !o)}>
        <span>{title}</span>
        <ChevronDown size={16} className={`filter-group__chevron ${open ? 'filter-group__chevron--open' : ''}`} />
      </button>
      {open && <div className="filter-group__body">{children}</div>}
    </div>
  );
}
