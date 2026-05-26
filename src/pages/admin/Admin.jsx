import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, FolderOpen, FileText, Image,
  MessageSquare, Star, Settings, LogOut, Plus, Search,
  Edit, Trash2, Eye, ChevronUp, ChevronDown, Bell, X, Menu
} from 'lucide-react';
import { products, blogs, collections, siteTexts, defaultTexts } from '../../data/products';
import './Admin.css';

const navItems = [
  { label: 'Dashboard',    icon: LayoutDashboard, tab: 'dashboard' },
  { label: 'Products',     icon: Package,          tab: 'products' },
  { label: 'Collections',  icon: FolderOpen,       tab: 'collections' },
  { label: 'Blog',         icon: FileText,         tab: 'blog' },
  { label: 'Site Content', icon: FileText,         tab: 'content' },
  { label: 'Banners',      icon: Image,            tab: 'banners' },
  { label: 'Enquiries',    icon: MessageSquare,    tab: 'enquiries' },
  { label: 'Reviews',      icon: Star,             tab: 'reviews' },
  { label: 'Settings',     icon: Settings,         tab: 'settings' },
];

const stats = [
  { label: 'Total Products',  value: '8',  change: '+2 this week',  up: true,  color: 'var(--gold)' },
  { label: 'Enquiries',       value: '47', change: '+12 this week', up: true,  color: 'var(--emerald)' },
  { label: 'Reviews',         value: '203',change: '+8 this week',  up: true,  color: 'var(--maroon)' },
  { label: 'Collections',     value: '4',  change: 'No change',     up: null,  color: 'var(--charcoal)' },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email:'', password:'' });
  const [loginError, setLoginError] = useState('');

  // Demo login
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.email === 'admin@akaar.in' && loginForm.password === 'akaar2024') {
      setLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use admin@akaar.in / akaar2024');
    }
  };

  if (!loggedIn) {
    return (
      <div className="admin-login">
        <div className="admin-login__card">
          <div className="admin-login__logo">
            <span>AKAAR</span>
            <span className="admin-login__sub">Admin Panel</span>
          </div>
          <form onSubmit={handleLogin} className="admin-login__form">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="admin@akaar.in"
                value={loginForm.email}
                onChange={e => setLoginForm(f => ({...f, email: e.target.value}))}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={loginForm.password}
                onChange={e => setLoginForm(f => ({...f, password: e.target.value}))}
                required
              />
            </div>
            {loginError && <p className="admin-login__error">{loginError}</p>}
            <p className="body-sm" style={{color:'var(--warm-gray)'}}>Demo: admin@akaar.in / akaar2024</p>
            <button type="submit" className="btn btn-gold w-full" style={{justifyContent:'center', display:'flex'}}>
              Sign In
            </button>
          </form>
          <Link to="/" className="admin-login__back">← Back to Website</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`admin ${sidebarOpen ? 'admin--sidebar-open' : ''}`}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__header">
          <span className="admin-sidebar__logo">AKAAR</span>
          <button className="admin-sidebar__toggle" onClick={() => setSidebarOpen(s => !s)}>
            <X size={18} />
          </button>
        </div>

        <nav className="admin-sidebar__nav">
          {navItems.map(item => (
            <button
              key={item.tab}
              className={`admin-nav-item ${activeTab === item.tab ? 'admin-nav-item--active' : ''}`}
              onClick={() => setActiveTab(item.tab)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-user">
            <div className="admin-user__avatar">A</div>
            <div className="admin-user__info">
              <p className="admin-user__name">Admin User</p>
              <p className="admin-user__email">admin@akaar.in</p>
            </div>
          </div>
          <button className="admin-logout" onClick={() => setLoggedIn(false)}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <button className="admin-topbar__menu" onClick={() => setSidebarOpen(s => !s)}>
            <Menu size={20} />
          </button>
          <h1 className="admin-topbar__title">{navItems.find(n => n.tab === activeTab)?.label}</h1>
          <div className="admin-topbar__right">
            <button className="admin-topbar__icon"><Bell size={18} /></button>
            <Link to="/" target="_blank" className="admin-topbar__icon" title="View website">
              <Eye size={18} />
            </Link>
          </div>
        </header>

        {/* Content */}
        <div className="admin-content">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'products'  && <ProductsTab />}
          {activeTab === 'collections' && <CollectionsTab />}
          {activeTab === 'blog'      && <BlogTab />}
          {activeTab === 'content'   && <ContentTab />}
          {activeTab === 'banners'   && <BannersTab />}
          {activeTab === 'enquiries' && <EnquiriesTab />}
          {activeTab === 'reviews'   && <ReviewsTab />}
          {activeTab === 'settings'  && <SettingsTab />}
        </div>
      </div>
    </div>
  );
}

/* ---- Dashboard ---- */
function Dashboard() {
  return (
    <div className="admin-dashboard">
      <div className="admin-stats">
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{'--stat-color': s.color}}>
            <div className="stat-card__value">{s.value}</div>
            <div className="stat-card__label">{s.label}</div>
            {s.up !== null && (
              <div className={`stat-card__change ${s.up ? 'stat-card__change--up' : 'stat-card__change--down'}`}>
                {s.up ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                {s.change}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h3 className="admin-card__title">Recent Enquiries</h3>
          {[
            { name: 'Shreya Gupta', product: 'Ivory Zardozi Lehenga', time: '2h ago', status: 'New' },
            { name: 'Pooja Sharma', product: 'Banarasi Wine Saree', time: '5h ago', status: 'Replied' },
            { name: 'Riya Mehta',   product: 'Custom Anarkali',        time: '1d ago', status: 'Replied' },
          ].map(e => (
            <div key={e.name} className="admin-list-item">
              <div className="admin-list-item__avatar">{e.name[0]}</div>
              <div className="admin-list-item__info">
                <p className="admin-list-item__name">{e.name}</p>
                <p className="admin-list-item__sub">{e.product}</p>
              </div>
              <div>
                <span className={`badge ${e.status === 'New' ? 'badge-new' : 'badge-featured'}`}>{e.status}</span>
                <p className="body-sm mt-sm" style={{textAlign:'right'}}>{e.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="admin-card">
          <h3 className="admin-card__title">Top Products</h3>
          {products.slice(0, 4).map(p => (
            <div key={p.id} className="admin-list-item">
              <img src={p.images[0]} alt={p.name} className="admin-list-item__img" />
              <div className="admin-list-item__info">
                <p className="admin-list-item__name">{p.name}</p>
                <p className="admin-list-item__sub">₹{p.price.toLocaleString('en-IN')} · {p.reviewCount} reviews</p>
              </div>
              <div className="admin-list-item__stock">
                {p.stock <= 3
                  ? <span className="badge badge-sale">{p.stock} left</span>
                  : <span className="badge badge-featured">In Stock</span>
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- SEO Sitemap & Robots.txt Disk Generator ---- */
const generateSeoFiles = async (updatedProducts) => {
  const baseUrl = window.location.origin;
  const staticPages = [
    '',
    '/collections',
    '/jewellery',
    '/custom-studio',
    '/products',
    '/about',
    '/blog',
    '/contact'
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // Static Pages
  staticPages.forEach(page => {
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}${page}</loc>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>${page === '' ? '1.0' : '0.8'}</priority>\n`;
    xml += `  </url>\n`;
  });

  // Dynamic Product Pages
  updatedProducts.forEach(prod => {
    const slug = prod.slug || prod.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}/products/${slug}</loc>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>0.9</priority>\n`;
    xml += `  </url>\n`;
  });

  // Dynamic Blog Pages
  try {
    const localBlogs = JSON.parse(localStorage.getItem('akaar_blogs')) || [];
    localBlogs.forEach(b => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/blog/${b.slug}</loc>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += `  </url>\n`;
    });
  } catch (e) {}

  xml += `</urlset>`;

  const robots = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`;

  try {
    const res = await fetch('/api/write-seo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sitemap: xml, robots: robots })
    });
    if (res.ok) {
      console.log('Automated SEO sitemap & robots update: Success.');
    }
  } catch (err) {
    console.warn('Vite dev server hook not available for disk write:', err);
  }
};

/* ---- Products Tab ---- */
function ProductsTab() {
  const [localProducts, setLocalProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('akaar_products')) || products;
  });
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [seoOpen, setSeoOpen] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '', category: 'saree', collection: 'bridal', price: 0, originalPrice: 0,
    sku: '', fabric: '', color: '', work: '', occasion: '', care: 'Dry Clean Only',
    stock: 5, sizes: 'XS, S, M, L, XL, XXL, Custom', description: '', images: '',
    isNew: false, isFeatured: false, isBestSeller: false,
    matchingItems: [],
    // SEO & Google Shopping fields
    seoTitle: '', metaDescription: '', focusKeywords: '', slug: '', altText: '',
    googleCategory: 'Apparel & Accessories > Clothing > Traditional Clothing',
    brand: 'AKAAR', gtinMpn: '', condition: 'new', availability: 'in_stock',
    canonicalUrl: '', customSchema: '', ogTitle: '', ogDescription: '', ogImage: ''
  });

  const [prodSearchQuery, setProdSearchQuery] = useState('');

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setProdSearchQuery('');
    setSeoOpen(false);
    setFormData({
      name: '', category: 'saree', collection: 'bridal', price: 10000, originalPrice: 12000,
      sku: 'AKR-' + Math.random().toString(36).substr(2, 9).toUpperCase(), fabric: 'Pure Silk',
      color: 'Ivory', work: 'Zari Embroidery', occasion: 'Festive / Party', care: 'Dry Clean Only',
      stock: 5, sizes: 'XS, S, M, L, XL, XXL, Custom', description: '', images: '/product-saree.png',
      isNew: true, isFeatured: false, isBestSeller: false,
      matchingItems: [],
      // SEO & Google Shopping defaults
      seoTitle: '', metaDescription: '', focusKeywords: '', slug: '', altText: '',
      googleCategory: 'Apparel & Accessories > Clothing > Traditional Clothing',
      brand: 'AKAAR', gtinMpn: '', condition: 'new', availability: 'in_stock',
      canonicalUrl: '', customSchema: '', ogTitle: '', ogDescription: '', ogImage: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingProduct(p);
    setProdSearchQuery('');
    setSeoOpen(false);
    setFormData({
      name: p.name, category: p.category, collection: p.collection || 'bridal', price: p.price, originalPrice: p.originalPrice || p.price,
      sku: p.sku || 'AKR-SKU', fabric: p.fabric || '', color: p.color || '', work: p.work || '',
      occasion: p.occasion || '', care: p.care || 'Dry Clean Only', stock: p.stock || 5,
      sizes: p.sizes ? p.sizes.join(', ') : 'Free Size', description: p.description || '',
      images: p.images ? p.images.join(', ') : '', isNew: !!p.isNew, isFeatured: !!p.isFeatured, isBestSeller: !!p.isBestSeller,
      matchingItems: p.matchingItems || [],
      // SEO & Google Shopping values
      seoTitle: p.seoTitle || '',
      metaDescription: p.metaDescription || '',
      focusKeywords: p.focusKeywords || '',
      slug: p.slug || '',
      altText: p.altText || '',
      googleCategory: p.googleCategory || 'Apparel & Accessories > Clothing > Traditional Clothing',
      brand: p.brand || 'AKAAR',
      gtinMpn: p.gtinMpn || '',
      condition: p.condition || 'new',
      availability: p.availability || 'in_stock',
      canonicalUrl: p.canonicalUrl || '',
      customSchema: p.customSchema || '',
      ogTitle: p.ogTitle || '',
      ogDescription: p.ogDescription || '',
      ogImage: p.ogImage || ''
    });
    setIsModalOpen(true);
  };

  // Linked items actions
  const handleAddLinked = (productId) => {
    setFormData(prev => ({
      ...prev,
      matchingItems: [...(prev.matchingItems || []), productId]
    }));
    setProdSearchQuery('');
  };

  const handleRemoveLinked = (productId) => {
    setFormData(prev => ({
      ...prev,
      matchingItems: (prev.matchingItems || []).filter(id => id !== productId)
    }));
  };

  // Drag and drop handlers
  const handleDragStart = (e, index) => {
    e.dataTransfer.setData('text/plain', index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    const sourceIndex = parseInt(e.dataTransfer.getData('text/plain'), 10);
    if (isNaN(sourceIndex) || sourceIndex === targetIndex) return;

    const newMatching = [...(formData.matchingItems || [])];
    const [movedId] = newMatching.splice(sourceIndex, 1);
    newMatching.splice(targetIndex, 0, movedId);

    setFormData(prev => ({ ...prev, matchingItems: newMatching }));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updated = localProducts.filter(p => p.id !== id);
      setLocalProducts(updated);
      localStorage.setItem('akaar_products', JSON.stringify(updated));
      await generateSeoFiles(updated);
      window.location.reload(); // Reload to sync state with outer modules
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const sizesArray = formData.sizes.split(',').map(s => s.trim()).filter(Boolean);
    const imagesArray = formData.images.split(',').map(img => img.trim()).filter(Boolean);
    
    // Auto-generate slug from name if blank
    const finalSlug = formData.slug.trim() || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const payload = {
      ...formData,
      slug: finalSlug,
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice),
      stock: Number(formData.stock),
      sizes: sizesArray,
      images: imagesArray,
    };

    let updated;
    if (editingProduct) {
      updated = localProducts.map(p => p.id === editingProduct.id ? { ...p, ...payload } : p);
    } else {
      updated = [...localProducts, { id: Date.now(), ...payload, rating: 4.8, reviewCount: 1 }];
    }

    localStorage.setItem('akaar_products', JSON.stringify(updated));
    setLocalProducts(updated);
    await generateSeoFiles(updated);
    setIsModalOpen(false);
    window.location.reload();
  };

  const filtered = localProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const searchResults = prodSearchQuery.trim() === ''
    ? []
    : localProducts.filter(p => 
        p.id !== editingProduct?.id &&
        p.name.toLowerCase().includes(prodSearchQuery.toLowerCase()) &&
        !(formData.matchingItems || []).includes(p.id)
      ).slice(0, 5);

  const linkedProducts = (formData.matchingItems || [])
    .map(id => localProducts.find(p => p.id === id))
    .filter(Boolean);

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <div className="admin-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-gold btn-sm" onClick={handleOpenAdd}><Plus size={16} /> Add Product</button>
      </div>

      <div className="admin-card" style={{overflowX: 'auto'}}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Flags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="admin-table__product">
                    <img src={p.images?.[0] || '/product-saree.png'} alt={p.name} />
                    <div>
                      <p className="admin-table__product-name">{p.name}</p>
                      <p className="admin-table__product-sku">{p.sku}</p>
                    </div>
                  </div>
                </td>
                <td><span className="tag">{p.category}</span></td>
                <td>₹{p.price.toLocaleString('en-IN')}</td>
                <td>
                  <span className={`badge ${p.stock <= 3 ? 'badge-sale' : 'badge-featured'}`}>
                    {p.stock}
                  </span>
                </td>
                <td>
                  <div className="admin-flags">
                    {p.isNew       && <span className="badge badge-new">New</span>}
                    {p.isFeatured  && <span className="badge badge-featured">Featured</span>}
                    {p.isBestSeller&& <span className="badge badge-sale">Best</span>}
                  </div>
                </td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn admin-action-btn--edit" title="Edit" onClick={() => handleOpenEdit(p)}><Edit size={15} /></button>
                    <button className="admin-action-btn admin-action-btn--delete" title="Delete" onClick={() => handleDelete(p.id)}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="admin-modal__close" onClick={() => setIsModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal__body">
                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">SKU</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.sku}
                      onChange={e => setFormData({ ...formData, sku: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-input"
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="saree">Designer Sarees</option>
                      <option value="lehenga">Lehengas</option>
                      <option value="kurta">Kurtis & Kurta Sets</option>
                      <option value="gown">Gowns</option>
                      <option value="indowestern">Indo-Western Wear</option>
                      <option value="custom">Custom Outfits</option>
                      <option value="jewellery">Designer Jewellery</option>
                      <option value="accessory">Festive Accessories</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Collection Group</label>
                    <select
                      className="form-input"
                      value={formData.collection}
                      onChange={e => setFormData({ ...formData, collection: e.target.value })}
                    >
                      <option value="bridal">Bridal Couture</option>
                      <option value="festive">Festive & Pret</option>
                      <option value="classic">Classic Heritage</option>
                      <option value="jewellery">Fine Jewels</option>
                      <option value="bespoke">Bespoke Studio</option>
                    </select>
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Price (₹)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.price}
                      onChange={e => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Original Price (₹)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.originalPrice}
                      onChange={e => setFormData({ ...formData, originalPrice: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Fabric / Metal Tone</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.fabric}
                      onChange={e => setFormData({ ...formData, fabric: e.target.value })}
                      placeholder="e.g. Pure Silk, 22k Gold Plated"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Color</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.color}
                      onChange={e => setFormData({ ...formData, color: e.target.value })}
                      placeholder="e.g. Ivory & Rose Gold"
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Work / Stone Type</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.work}
                      onChange={e => setFormData({ ...formData, work: e.target.value })}
                      placeholder="e.g. Zardozi Embroidery, Kundan & Emerald"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock Count</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.stock}
                      onChange={e => setFormData({ ...formData, stock: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Occasion / Style</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.occasion}
                      onChange={e => setFormData({ ...formData, occasion: e.target.value })}
                      placeholder="e.g. Bridal / Wedding, Choker Set"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Sizes (comma-separated)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.sizes}
                      onChange={e => setFormData({ ...formData, sizes: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Image URLs (comma-separated)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.images}
                    onChange={e => setFormData({ ...formData, images: e.target.value })}
                    placeholder="e.g. /product-saree.png, /product-lehenga.png"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>

                {/* Collapsible SEO & Google Shopping Section */}
                <div className="seo-collapsible-section" style={{ marginTop: '1.25rem', border: '1px solid rgba(201, 168, 76, 0.2)', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1.25rem' }}>
                  <button
                    type="button"
                    className="seo-collapsible-header"
                    onClick={() => setSeoOpen(!seoOpen)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      background: 'var(--cream-light)',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: 'var(--gold-dk)',
                      fontSize: '0.85rem',
                      fontFamily: 'var(--font-body)'
                    }}
                  >
                    <span>✦ Search Engine Optimization (SEO) & Google Shopping</span>
                    <span style={{ fontSize: '0.7rem' }}>{seoOpen ? '▼' : '►'}</span>
                  </button>
                  {seoOpen && (
                    <div className="seo-collapsible-body" style={{ padding: '1rem', background: '#faf9f6', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div className="admin-form-grid">
                        <div className="form-group">
                          <label className="form-label">SEO Title</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.seoTitle}
                            onChange={e => setFormData({ ...formData, seoTitle: e.target.value })}
                            placeholder="e.g. Ivory Zardozi Bridal Lehenga - Handcrafted Couture"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Focus Keywords</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.focusKeywords}
                            onChange={e => setFormData({ ...formData, focusKeywords: e.target.value })}
                            placeholder="e.g. bridal lehenga, zardozi lehenga, wedding wear"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Meta Description</label>
                        <textarea
                          className="form-input"
                          rows="2"
                          value={formData.metaDescription}
                          onChange={e => setFormData({ ...formData, metaDescription: e.target.value })}
                          placeholder="Recommended under 160 characters..."
                        />
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group">
                          <label className="form-label">Product URL Slug</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.slug}
                            onChange={e => setFormData({ ...formData, slug: e.target.value })}
                            placeholder="e.g. ivory-zardozi-bridal-lehenga"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Image Alt Text</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.altText}
                            onChange={e => setFormData({ ...formData, altText: e.target.value })}
                            placeholder="Describe image content for accessibility"
                          />
                        </div>
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group">
                          <label className="form-label">Google Product Category</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.googleCategory}
                            onChange={e => setFormData({ ...formData, googleCategory: e.target.value })}
                            placeholder="e.g. Apparel & Accessories > Clothing > Traditional Clothing"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Brand</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.brand}
                            onChange={e => setFormData({ ...formData, brand: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group">
                          <label className="form-label">GTIN / MPN (Product ID)</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.gtinMpn}
                            onChange={e => setFormData({ ...formData, gtinMpn: e.target.value })}
                            placeholder="e.g. MPN-AKR-LHG-001"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Product Condition</label>
                          <select
                            className="form-input"
                            value={formData.condition}
                            onChange={e => setFormData({ ...formData, condition: e.target.value })}
                          >
                            <option value="new">New Condition</option>
                            <option value="refurbished">Refurbished</option>
                            <option value="used">Used / Pre-owned</option>
                          </select>
                        </div>
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group">
                          <label className="form-label">Availability Status</label>
                          <select
                            className="form-input"
                            value={formData.availability}
                            onChange={e => setFormData({ ...formData, availability: e.target.value })}
                          >
                            <option value="in_stock">In Stock</option>
                            <option value="out_of_stock">Out of Stock</option>
                            <option value="preorder">Pre-order</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Canonical URL</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.canonicalUrl}
                            onChange={e => setFormData({ ...formData, canonicalUrl: e.target.value })}
                            placeholder="Auto-generated if blank"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Custom Schema Fields (JSON-LD overrides)</label>
                        <textarea
                          className="form-input"
                          rows="2"
                          value={formData.customSchema}
                          onChange={e => setFormData({ ...formData, customSchema: e.target.value })}
                          placeholder='{"additionalType": "https://en.wikipedia.org/wiki/Lehenga"}'
                        />
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group">
                          <label className="form-label">Open Graph Title</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.ogTitle}
                            onChange={e => setFormData({ ...formData, ogTitle: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Open Graph Image (URL)</label>
                          <input
                            type="text"
                            className="form-input"
                            value={formData.ogImage}
                            onChange={e => setFormData({ ...formData, ogImage: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Open Graph Description</label>
                        <textarea
                          className="form-input"
                          rows="2"
                          value={formData.ogDescription}
                          onChange={e => setFormData({ ...formData, ogDescription: e.target.value })}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Studio Coordination / Complete the Look */}
                <div className="form-group admin-coordination-section">
                  <label className="form-label font-bold" style={{ color: 'var(--gold-dk)', marginTop: '1rem', display: 'block' }}>
                    ✦ Studio Coordination / Complete the Look
                  </label>
                  <p className="body-sm" style={{ color: 'var(--warm-gray)', marginBottom: '0.75rem' }}>
                    Select matching items that will display as recommendations for this product.
                  </p>

                  <div className="coordination-search-wrap" style={{ position: 'relative', marginBottom: '1rem' }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Search products by name to link..."
                      value={prodSearchQuery}
                      onChange={e => setProdSearchQuery(e.target.value)}
                    />
                    {searchResults.length > 0 && (
                      <div className="coordination-search-results">
                        {searchResults.map(p => (
                          <div
                            key={p.id}
                            className="search-result-item"
                            onClick={() => handleAddLinked(p.id)}
                          >
                            <img src={p.images?.[0] || '/product-saree.png'} alt={p.name} className="search-result-item__img" />
                            <div className="search-result-item__info">
                              <p className="search-result-item__name">{p.name}</p>
                              <p className="search-result-item__sub">₹{p.price.toLocaleString('en-IN')} · {p.category}</p>
                            </div>
                            <span className="search-result-item__action">+ Link</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Linked Products list */}
                  <div className="linked-products-container">
                    <span className="form-label" style={{ fontSize: '0.8rem', color: 'var(--charcoal)' }}>Linked Styling Items ({linkedProducts.length})</span>
                    {linkedProducts.length === 0 ? (
                      <p className="body-sm" style={{ fontStyle: 'italic', color: 'var(--warm-gray)', padding: '0.75rem', border: '1px dashed var(--cream-dark)', borderRadius: 'var(--radius-md)', textAlign: 'center', marginTop: '0.5rem' }}>
                        No products linked. Category fallbacks will be used automatically.
                      </p>
                    ) : (
                      <div className="linked-products-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                        {linkedProducts.map((p, idx) => (
                          <div
                            key={p.id}
                            draggable
                            onDragStart={e => handleDragStart(e, idx)}
                            onDragOver={handleDragOver}
                            onDrop={e => handleDrop(e, idx)}
                            className="linked-product-row gold-double-border"
                          >
                            <div className="linked-product-row__drag-handle">☰</div>
                            <img src={p.images?.[0] || '/product-saree.png'} alt={p.name} className="linked-product-row__img" />
                            <div className="linked-product-row__info">
                              <p className="linked-product-row__name">{p.name}</p>
                              <p className="linked-product-row__sub">₹{p.price.toLocaleString('en-IN')} · {p.category}</p>
                            </div>
                            <button
                              type="button"
                              className="linked-product-row__remove-btn"
                              onClick={() => handleRemoveLinked(p.id)}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        <p className="body-sm" style={{ color: 'var(--warm-gray)', fontSize: '0.72rem', fontStyle: 'italic', marginTop: '0.25rem' }}>
                          💡 Drag and drop cards by the handle (☰) to change display order.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Designer Studio Tags</label>
                  <div className="admin-checkbox-group">
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.isNew}
                        onChange={e => setFormData({ ...formData, isNew: e.target.checked })}
                      />
                      <span>New Arrival</span>
                    </label>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.isFeatured}
                        onChange={e => setFormData({ ...formData, isFeatured: e.target.checked })}
                      />
                      <span>Featured Studio Collection</span>
                    </label>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.isBestSeller}
                        onChange={e => setFormData({ ...formData, isBestSeller: e.target.checked })}
                      />
                      <span>Bestseller / Client Favorite</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="admin-modal__footer">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-gold btn-sm">Save Ensembles</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- Collections Tab ---- */
function CollectionsTab() {
  const [localCollections, setLocalCollections] = useState(() => {
    return JSON.parse(localStorage.getItem('akaar_collections')) || collections;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCol, setEditingCol] = useState(null);
  const [formData, setFormData] = useState({
    name: '', tagline: '', description: '', image: '', group: 'bridal', season: '', productCount: 10
  });

  const handleOpenAdd = () => {
    setEditingCol(null);
    setFormData({
      name: '', tagline: '', description: '', image: '/collection-festive.png', group: 'bridal', season: 'Summer 2025', productCount: 10
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (col) => {
    setEditingCol(col);
    setFormData({
      name: col.name, tagline: col.tagline, description: col.description, image: col.image, group: col.group || 'bridal', season: col.season || '', productCount: col.productCount || 10
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this collection?')) {
      const updated = localCollections.filter(c => c.id !== id);
      setLocalCollections(updated);
      localStorage.setItem('akaar_collections', JSON.stringify(updated));
      window.location.reload();
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const payload = {
      ...formData,
      slug,
      productCount: Number(formData.productCount)
    };

    let updated;
    if (editingCol) {
      updated = localCollections.map(c => c.id === editingCol.id ? { ...c, ...payload } : c);
    } else {
      updated = [...localCollections, { id: Date.now(), ...payload }];
    }

    localStorage.setItem('akaar_collections', JSON.stringify(updated));
    setLocalCollections(updated);
    setIsModalOpen(false);
    window.location.reload();
  };

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Manage Collections</h2>
        <button className="btn btn-gold btn-sm" onClick={handleOpenAdd}><Plus size={16} /> Add Collection</button>
      </div>
      <div className="admin-collections-grid">
        {localCollections.map(col => (
          <div key={col.id} className="admin-col-card">
            <img src={col.image || '/collection-festive.png'} alt={col.name} className="admin-col-card__img" />
            <div className="admin-col-card__info">
              <h3>{col.name}</h3>
              <p className="body-sm" style={{color: 'var(--gold-dk)'}}>{col.tagline}</p>
              <p className="body-sm mt-xs">{col.productCount} products · {col.season}</p>
            </div>
            <div className="admin-actions">
              <button className="admin-action-btn admin-action-btn--edit" onClick={() => handleOpenEdit(col)}><Edit size={15} /></button>
              <button className="admin-action-btn admin-action-btn--delete" onClick={() => handleDelete(col.id)}><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editingCol ? 'Edit Collection' : 'Add Collection'}</h2>
              <button className="admin-modal__close" onClick={() => setIsModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal__body">
                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Collection Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tagline</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.tagline}
                      onChange={e => setFormData({ ...formData, tagline: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Category Group</label>
                    <select
                      className="form-input"
                      value={formData.group}
                      onChange={e => setFormData({ ...formData, group: e.target.value })}
                    >
                      <option value="bridal">Bridal & Couture</option>
                      <option value="festive">Occasion & Festive</option>
                      <option value="jewellery">Fine Jewels & Accoutrements</option>
                      <option value="bespoke">Bespoke Studio & Co-Ed</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Season / Line Tag</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.season}
                      onChange={e => setFormData({ ...formData, season: e.target.value })}
                      placeholder="e.g. Winter Couture, Heirloom 2025"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Cover Image URL</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.image}
                      onChange={e => setFormData({ ...formData, image: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Mock Product Count</label>
                    <input
                      type="number"
                      className="form-input"
                      value={formData.productCount}
                      onChange={e => setFormData({ ...formData, productCount: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="admin-modal__footer">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-gold btn-sm">Save Collection</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- Blog Tab ---- */
function BlogTab() {
  const [localBlogs, setLocalBlogs] = useState(() => {
    return JSON.parse(localStorage.getItem('akaar_blogs')) || blogs;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: '', category: 'Styling Guide', excerpt: '', content: '', image: '', readTime: '6 min read', slug: ''
  });

  const handleOpenAdd = () => {
    setEditingBlog(null);
    setFormData({
      title: '', category: 'Styling Guide', excerpt: '', content: '', image: '/hero-banner-1.png', readTime: '5 min read', slug: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (b) => {
    setEditingBlog(b);
    setFormData({
      title: b.title, category: b.category, excerpt: b.excerpt, content: b.content, image: b.image, readTime: b.readTime || '5 min read', slug: b.slug
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      const updated = localBlogs.filter(b => b.id !== id);
      setLocalBlogs(updated);
      localStorage.setItem('akaar_blogs', JSON.stringify(updated));
      window.location.reload();
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const slug = formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const payload = {
      ...formData,
      slug,
      publishedAt: new Date().toISOString().split('T')[0],
      author: 'AKAAR Design Studio'
    };

    let updated;
    if (editingBlog) {
      updated = localBlogs.map(b => b.id === editingBlog.id ? { ...b, ...payload } : b);
    } else {
      updated = [...localBlogs, { id: Date.now(), ...payload }];
    }

    localStorage.setItem('akaar_blogs', JSON.stringify(updated));
    setLocalBlogs(updated);
    setIsModalOpen(false);
    window.location.reload();
  };

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Blog Posts</h2>
        <button className="btn btn-gold btn-sm" onClick={handleOpenAdd}><Plus size={16} /> New Post</button>
      </div>
      <div className="admin-card" style={{overflowX: 'auto'}}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Category</th>
              <th>Published</th>
              <th>Read Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {localBlogs.map(b => (
              <tr key={b.id}>
                <td>
                  <div className="admin-table__product">
                    <img src={b.image || '/hero-banner-1.png'} alt={b.title} />
                    <div>
                      <p className="admin-table__product-name">{b.title}</p>
                      <p className="admin-table__product-sku">/{b.slug}</p>
                    </div>
                  </div>
                </td>
                <td><span className="tag">{b.category}</span></td>
                <td className="body-sm">{b.publishedAt}</td>
                <td className="body-sm">{b.readTime}</td>
                <td>
                  <div className="admin-actions">
                    <button className="admin-action-btn admin-action-btn--edit" onClick={() => handleOpenEdit(b)}><Edit size={15} /></button>
                    <button className="admin-action-btn admin-action-btn--delete" onClick={() => handleDelete(b.id)}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editingBlog ? 'Edit Blog Post' : 'Create Blog Post'}</h2>
              <button className="admin-modal__close" onClick={() => setIsModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal__body">
                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Blog Title</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.title}
                      onChange={e => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Read Time</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.readTime}
                      onChange={e => setFormData({ ...formData, readTime: e.target.value })}
                      placeholder="e.g. 5 min read"
                      required
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-input"
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="Styling Guide">Styling Guide</option>
                      <option value="Occasion Guide">Occasion Guide</option>
                      <option value="Heritage Craft">Heritage Craft</option>
                      <option value="Studio News">Studio News</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Custom Slug (optional)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.slug}
                      onChange={e => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="e.g. pairing-kundan-lehengas"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Feature Image URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Short Excerpt</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.excerpt}
                    onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Content (Markdown supported)</label>
                  <textarea
                    className="form-input"
                    rows="8"
                    value={formData.content}
                    onChange={e => setFormData({ ...formData, content: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="admin-modal__footer">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-gold btn-sm">Publish Journal Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- Banners Tab ---- */
function BannersTab() {
  const [banners, setBanners] = useState(() => {
    const defaultBanners = [
      { id: 1, img: '/hero-banner-1.png', label: 'Bridal Collection', active: true },
      { id: 2, img: '/collection-festive.png', label: 'Festive Edit', active: true },
      { id: 3, img: '/collection-emerald.png', label: 'Everyday Grace', active: false },
    ];
    return JSON.parse(localStorage.getItem('akaar_banners')) || defaultBanners;
  });

  const toggleActive = (id) => {
    const updated = banners.map(b => b.id === id ? { ...b, active: !b.active } : b);
    setBanners(updated);
    localStorage.setItem('akaar_banners', JSON.stringify(updated));
  };

  const deleteBanner = (id) => {
    if (window.confirm('Delete this banner?')) {
      const updated = banners.filter(b => b.id !== id);
      setBanners(updated);
      localStorage.setItem('akaar_banners', JSON.stringify(updated));
    }
  };

  const addBanner = () => {
    const label = window.prompt('Enter banner title:');
    const img = window.prompt('Enter image URL:', '/hero-banner-1.png');
    if (label && img) {
      const updated = [...banners, { id: Date.now(), label, img, active: true }];
      setBanners(updated);
      localStorage.setItem('akaar_banners', JSON.stringify(updated));
    }
  };

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Homepage Banners</h2>
        <button className="btn btn-gold btn-sm" onClick={addBanner}><Plus size={16} /> Add Banner</button>
      </div>
      <div className="admin-banners">
        {banners.map((b) => (
          <div key={b.id} className="admin-banner-card">
            <img src={b.img} alt={b.label} className="admin-banner-card__img" />
            <div className="admin-banner-card__info">
              <p className="admin-banner-card__label">{b.label}</p>
              <button 
                className={`badge ${b.active ? 'badge-featured' : 'badge-oos'}`}
                style={{cursor:'pointer', border:'none'}}
                onClick={() => toggleActive(b.id)}
              >
                {b.active ? 'Active' : 'Inactive'}
              </button>
            </div>
            <div className="admin-actions">
              <button className="admin-action-btn admin-action-btn--delete" onClick={() => deleteBanner(b.id)}><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Enquiries Tab ---- */
function EnquiriesTab() {
  const [enquiries, setEnquiries] = useState(() => {
    const defaultEnquiries = [
      { id: 1, name: 'Shreya Gupta', product: 'Ivory Zardozi Lehenga', message: 'Hi, I need custom sizing for my wedding. Can you share details?', time: '2h ago', status: 'New' },
      { id: 2, name: 'Pooja Sharma', product: 'Banarasi Wine Saree', message: 'What is the delivery timeline for this saree?', time: '5h ago', status: 'Replied' },
      { id: 3, name: 'Riya Mehta',   product: 'Royal Blue Anarkali', message: 'Do you have this in a size XL? And can I see more photos?', time: '1d ago', status: 'Replied' },
    ];
    return JSON.parse(localStorage.getItem('akaar_enquiries')) || defaultEnquiries;
  });

  const settings = JSON.parse(localStorage.getItem('akaar_settings')) || { whatsapp: '919063843137' };

  const markReplied = (id) => {
    const updated = enquiries.map(e => e.id === id ? { ...e, status: 'Replied' } : e);
    setEnquiries(updated);
    localStorage.setItem('akaar_enquiries', JSON.stringify(updated));
  };

  const deleteEnquiry = (id) => {
    if (window.confirm('Delete this enquiry record?')) {
      const updated = enquiries.filter(e => e.id !== id);
      setEnquiries(updated);
      localStorage.setItem('akaar_enquiries', JSON.stringify(updated));
    }
  };

  const newCount = enquiries.filter(e => e.status === 'New').length;

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Customer Enquiries</h2>
        {newCount > 0 && <span className="badge badge-new">{newCount} new</span>}
      </div>
      <div className="admin-card">
        {enquiries.length > 0 ? (
          enquiries.map(e => (
            <div key={e.id} className="admin-enquiry">
              <div className="admin-enquiry__avatar">{e.name[0]}</div>
              <div className="admin-enquiry__body">
                <div className="admin-enquiry__header">
                  <strong>{e.name}</strong>
                  <span className="body-sm" style={{color:'var(--warm-gray)', marginLeft:'var(--space-md)'}}>{e.time}</span>
                  <span className={`badge ${e.status === 'New' ? 'badge-new' : 'badge-featured'}`} style={{marginLeft:'auto'}}>{e.status}</span>
                </div>
                <p className="body-sm" style={{color:'var(--gold-dk)', marginTop:'2px'}}>Re: {e.product}</p>
                <p className="body-sm mt-sm">{e.message}</p>
                <div className="admin-enquiry__actions">
                  <a href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent('Re: ' + e.product + ' - ' + e.message)}`} className="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer">Reply on WhatsApp</a>
                  {e.status === 'New' && <button className="btn btn-outline btn-sm" onClick={() => markReplied(e.id)}>Mark Replied</button>}
                  <button className="btn btn-outline btn-sm" style={{borderColor:'var(--maroon-lt)', color:'var(--maroon)'}} onClick={() => deleteEnquiry(e.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="body-sm text-center" style={{padding:'2rem'}}>No enquiries logged yet.</p>
        )}
      </div>
    </div>
  );
}

/* ---- Reviews Tab ---- */
function ReviewsTab() {
  const [reviews, setReviews] = useState(() => {
    const defaultReviews = [
      { id: 1, productId: 1, productName: 'Ivory Zardozi Lehenga', name: 'Priya Sharma', location: 'Hyderabad', rating: 5, text: 'Absolutely stunning piece! Twirled all night.', date: '2026-05-10', verified: true, approved: true, pinned: true, img: '/product-lehenga.png' },
      { id: 2, productId: 3, productName: 'Banarasi Wine Saree', name: 'Meera Nair', location: 'Mumbai', rating: 5, text: 'Color is even more beautiful in person. Raw silk is top-notch.', date: '2026-05-12', verified: true, approved: true, pinned: false, img: '/product-saree.png' },
    ];
    return JSON.parse(localStorage.getItem('akaar_reviews')) || defaultReviews;
  });

  const [localProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('akaar_products')) || products;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  
  const [formData, setFormData] = useState({
    productId: '',
    name: '',
    location: '',
    rating: 5,
    text: '',
    img: '',
    verified: true,
    approved: true,
    pinned: false,
    date: new Date().toISOString().split('T')[0]
  });

  const handleOpenAdd = () => {
    setEditingReview(null);
    setFormData({
      productId: localProducts[0]?.id || '',
      name: '',
      location: '',
      rating: 5,
      text: '',
      img: '',
      verified: true,
      approved: true,
      pinned: false,
      date: new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (r) => {
    setEditingReview(r);
    setFormData({
      productId: r.productId || localProducts[0]?.id || '',
      name: r.name,
      location: r.location || '',
      rating: r.rating || 5,
      text: r.text || '',
      img: r.img || '',
      verified: !!r.verified,
      approved: !!r.approved,
      pinned: !!r.pinned,
      date: r.date || new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleApproveToggle = (id) => {
    const updated = reviews.map(r => r.id === id ? { ...r, approved: !r.approved } : r);
    setReviews(updated);
    localStorage.setItem('akaar_reviews', JSON.stringify(updated));
  };

  const handlePinToggle = (id) => {
    const updated = reviews.map(r => r.id === id ? { ...r, pinned: !r.pinned } : r);
    setReviews(updated);
    localStorage.setItem('akaar_reviews', JSON.stringify(updated));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      const updated = reviews.filter(r => r.id !== id);
      setReviews(updated);
      localStorage.setItem('akaar_reviews', JSON.stringify(updated));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, img: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const linkedProduct = localProducts.find(p => p.id === Number(formData.productId)) || localProducts[0];
    const payload = {
      ...formData,
      productId: Number(formData.productId),
      productName: linkedProduct ? linkedProduct.name : '',
      rating: Number(formData.rating)
    };

    let updated;
    if (editingReview) {
      updated = reviews.map(r => r.id === editingReview.id ? { ...r, ...payload } : r);
    } else {
      updated = [...reviews, { id: Date.now(), ...payload }];
    }

    setReviews(updated);
    localStorage.setItem('akaar_reviews', JSON.stringify(updated));
    setIsModalOpen(false);
  };

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Customer Reviews</h2>
        <button className="btn btn-gold btn-sm" onClick={handleOpenAdd}><Plus size={16} /> Add Review</button>
      </div>

      <div className="admin-card">
        {reviews.map((r, i) => (
          <div key={r.id} className="admin-enquiry" style={{ borderLeft: r.pinned ? '3px solid var(--gold)' : '' }}>
            <div className="admin-enquiry__avatar" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {r.img ? <img src={r.img} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : r.name[0]}
            </div>
            <div className="admin-enquiry__body">
              <div className="admin-enquiry__header">
                <strong>{r.name}</strong>
                {r.location && <span className="body-sm" style={{ color: 'var(--warm-gray)', marginLeft: '4px' }}>({r.location})</span>}
                <span className="body-sm" style={{ color: 'var(--gold)', marginLeft: 'var(--space-md)' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {r.pinned && <span className="badge badge-featured">Pinned</span>}
                  {r.verified && <span className="badge badge-new">Verified</span>}
                  <span className={`badge ${r.approved ? 'badge-featured' : 'badge-oos'}`}>
                    {r.approved ? 'Visible' : 'Hidden'}
                  </span>
                </div>
              </div>
              <p className="body-sm" style={{ color: 'var(--gold-dk)', marginTop: '2px' }}>
                Re: {r.productName || r.product || 'General / Unknown'} {r.date && `· ${r.date}`}
              </p>
              <p className="body-sm mt-sm">"{r.text}"</p>
              <div className="admin-enquiry__actions">
                <button className="btn btn-outline btn-sm" onClick={() => handleApproveToggle(r.id)}>
                  {r.approved ? 'Hide' : 'Approve'}
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => handlePinToggle(r.id)}>
                  {r.pinned ? 'Unpin' : 'Pin'}
                </button>
                <button className="btn btn-gold btn-sm" onClick={() => handleOpenEdit(r)}><Edit size={14} /> Edit</button>
                <button className="btn btn-outline btn-sm" onClick={() => handleDelete(r.id)}><Trash2 size={14} /> Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '500px' }}>
            <div className="admin-modal__header">
              <h2 className="admin-modal__title">{editingReview ? 'Edit Review' : 'Add New Review'}</h2>
              <button className="admin-modal__close" onClick={() => setIsModalOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal__body">
                <div className="form-group">
                  <label className="form-label">Linked Product</label>
                  <select
                    className="form-input"
                    value={formData.productId}
                    onChange={e => setFormData({ ...formData, productId: e.target.value })}
                    required
                  >
                    <option value="" disabled>Select product...</option>
                    {localProducts.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Customer Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location (City)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Hyderabad"
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="form-group">
                    <label className="form-label">Rating</label>
                    <select
                      className="form-input"
                      value={formData.rating}
                      onChange={e => setFormData({ ...formData, rating: e.target.value })}
                    >
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                      <option value="2">2 Stars</option>
                      <option value="1">1 Star</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Review Date</label>
                    <input
                      type="date"
                      className="form-input"
                      value={formData.date}
                      onChange={e => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Review Text</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    value={formData.text}
                    onChange={e => setFormData({ ...formData, text: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Review Image (optional)</label>
                  <input
                    type="file"
                    className="form-input"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {formData.img && (
                    <div style={{ marginTop: '0.5rem', position: 'relative', width: '80px', height: '60px' }}>
                      <img src={formData.img} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, img: '' }))}
                        style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--maroon)', color: '#fff', border: 'none', borderRadius: '50%', cursor: 'pointer', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <div className="admin-checkbox-group" style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.verified}
                        onChange={e => setFormData({ ...formData, verified: e.target.checked })}
                      />
                      <span>Verified Purchase</span>
                    </label>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.approved}
                        onChange={e => setFormData({ ...formData, approved: e.target.checked })}
                      />
                      <span>Visible / Approved</span>
                    </label>
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formData.pinned}
                        onChange={e => setFormData({ ...formData, pinned: e.target.checked })}
                      />
                      <span>Pin review</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="admin-modal__footer">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-gold btn-sm">Save Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- Settings Tab ---- */
function SettingsTab() {
  const [settings, setSettings] = useState(() => {
    const defaultSettings = {
      whatsapp: '919063843137',
      email: 'hello@akaar.in',
      storeName: 'AKAAR',
      seoTitle: 'AKAAR – Shaped by Design | Premium Indian Boutique',
      seoDescription: 'Premium Indian fashion designer studio offering ethnic wear, custom designer outfits, and designer jewellery.',
      seoKeywords: 'designer studio, indian wear, wedding lehenga, custom outfits, designer jewellery, hyderabad fashion',
      aboutSeoTitle: 'Our Heritage & Journey | AKAAR Studio',
      aboutSeoDescription: 'Read the story of Ankita Sarkar, creative visionary behind AKAAR, and our commitment to weavers and craftsmanship.',
      customStudioSeoTitle: 'Bespoke Custom Couture Room | AKAAR',
      customStudioSeoDescription: 'Co-create your wedding lehenga or matching polki suites with our designers and karigars.',
      shippingThreshold: '5000'
    };
    return JSON.parse(localStorage.getItem('akaar_settings')) || defaultSettings;
  });

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('akaar_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
    window.location.reload();
  };

  return (
    <div className="admin-tab">
      <div className="admin-card" style={{maxWidth:'600px'}}>
        <h3 className="admin-card__title">Site & SEO Settings</h3>
        <form className="contact-form" style={{marginTop:'var(--space-xl)', display:'flex', flexDirection:'column', gap:'var(--space-md)'}} onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Studio WhatsApp Number (with country code)</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.whatsapp} 
              onChange={e => setSettings({...settings, whatsapp: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Studio Email Address</label>
            <input 
              type="email" 
              className="form-input" 
              value={settings.email} 
              onChange={e => setSettings({...settings, email: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Store Brand Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.storeName} 
              onChange={e => setSettings({...settings, storeName: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Global SEO Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.seoTitle} 
              onChange={e => setSettings({...settings, seoTitle: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Global SEO Meta Description</label>
            <textarea 
              className="form-input" 
              rows="3"
              value={settings.seoDescription} 
              onChange={e => setSettings({...settings, seoDescription: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Global SEO Keywords</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.seoKeywords || ''} 
              onChange={e => setSettings({...settings, seoKeywords: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">About Page SEO Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.aboutSeoTitle || ''} 
              onChange={e => setSettings({...settings, aboutSeoTitle: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">About Page SEO Meta Description</label>
            <textarea 
              className="form-input" 
              rows="2"
              value={settings.aboutSeoDescription || ''} 
              onChange={e => setSettings({...settings, aboutSeoDescription: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Custom Studio Page SEO Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={settings.customStudioSeoTitle || ''} 
              onChange={e => setSettings({...settings, customStudioSeoTitle: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Custom Studio Page SEO Meta Description</label>
            <textarea 
              className="form-input" 
              rows="2"
              value={settings.customStudioSeoDescription || ''} 
              onChange={e => setSettings({...settings, customStudioSeoDescription: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Free Shipping Limit Threshold (₹)</label>
            <input 
              type="number" 
              className="form-input" 
              value={settings.shippingThreshold} 
              onChange={e => setSettings({...settings, shippingThreshold: e.target.value})}
              required
            />
          </div>
          <button type="submit" className="btn btn-gold btn-sm mt-md">Save Studio Config</button>
        </form>
      </div>
    </div>
  );
}

/* ---- Image compression helper for localStorage ---- */
const compressImage = (file, callback) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = (event) => {
    const img = new Image();
    img.src = event.target.result;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 900;
      const MAX_HEIGHT = 900;
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      // compress to JPEG with 0.7 quality to keep size under 100KB
      const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
      callback(dataUrl);
    };
  };
};

/* ---- Custom Dynamic Image Upload Component ---- */
function ImageUploadField({ label, value, onChange }) {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      compressImage(file, (base64Str) => {
        onChange(base64Str);
      });
    }
  };

  return (
    <div className="form-group" style={{ border: '1px solid rgba(201,168,76,0.15)', padding: 'var(--space-sm)', borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.4)' }}>
      <label className="form-label">{label}</label>
      <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center', flexWrap: 'wrap' }}>
        {value && (
          <img
            src={value}
            alt="Preview"
            style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--gold)' }}
          />
        )}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', minWidth: '220px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Relative path (e.g. /product-lehenga.png) or URL"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--warm-gray)' }}>Or upload:</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ fontSize: '0.75rem' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Site Content Tab ---- */
function ContentTab() {
  const [texts, setTexts] = useState(() => {
    const stored = JSON.parse(localStorage.getItem('akaar_site_texts')) || {};
    
    // Deep merge stored settings and defaultTexts to prevent crashes on older cache
    const merge = (target, source) => {
      const output = { ...target };
      if (source && typeof source === 'object') {
        Object.keys(source).forEach(key => {
          if (Array.isArray(source[key])) {
            output[key] = Array.isArray(target[key]) && target[key].length > 0 ? target[key] : source[key];
          } else if (source[key] && typeof source[key] === 'object') {
            output[key] = merge(target[key] || {}, source[key]);
          } else {
            output[key] = target[key] !== undefined ? target[key] : source[key];
          }
        });
      }
      return output;
    };
    return merge(stored, defaultTexts);
  });

  const [activeSection, setActiveSection] = useState('home');

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('akaar_site_texts', JSON.stringify(texts));
    alert('Site content saved successfully!');
    window.location.reload();
  };

  const sections = [
    { id: 'home', label: 'Homepage' },
    { id: 'about', label: 'Our Story (About)' },
    { id: 'customStudio', label: 'Custom Studio' },
    { id: 'contact', label: 'Contact Page' },
    { id: 'collections', label: 'Main Collections (6 Cards)' }
  ];

  return (
    <div className="admin-tab">
      <div className="admin-tab__header" style={{flexWrap: 'wrap', gap: 'var(--space-md)', borderBottom: '1px solid rgba(201,168,76,0.2)', paddingBottom: 'var(--space-md)'}}>
        <h2 className="heading-sm">Manage Site Content</h2>
        <div style={{display:'flex', gap:'var(--space-sm)', flexWrap:'wrap'}}>
          {sections.map(s => (
            <button
              key={s.id}
              type="button"
              className={`btn btn-sm ${activeSection === s.id ? 'btn-gold' : 'btn-outline'}`}
              onClick={() => setActiveSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-card" style={{maxWidth: '850px', marginTop: 'var(--space-lg)'}}>
        <form onSubmit={handleSave} style={{display:'flex', flexDirection:'column', gap:'var(--space-md)'}}>
          
          {/* HOMEPAGE SECTION */}
          {activeSection === 'home' && (
            <>
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Homepage Hero Slider</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', background: 'rgba(201,168,76,0.05)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)'}}>
                <h4 style={{color: 'var(--gold-dk)', fontSize: '0.9rem', fontWeight: 600}}>Hero Slide 1 (Couture)</h4>
                <div className="form-group">
                  <label className="form-label">Heading (Use \n for line break)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.home.hero1Heading}
                    onChange={e => setTexts({ ...texts, home: { ...texts.home, hero1Heading: e.target.value } })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subtitle</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.home.hero1Sub}
                    onChange={e => setTexts({ ...texts, home: { ...texts.home, hero1Sub: e.target.value } })}
                    required
                  />
                </div>
                <ImageUploadField
                  label="Slide 1 Background Image"
                  value={texts.home.hero1Image}
                  onChange={val => setTexts({ ...texts, home: { ...texts.home, hero1Image: val } })}
                />
              </div>

              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', background: 'rgba(201,168,76,0.05)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)'}}>
                <h4 style={{color: 'var(--gold-dk)', fontSize: '0.9rem', fontWeight: 600}}>Hero Slide 2 (Jewellery)</h4>
                <div className="form-group">
                  <label className="form-label">Heading</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.home.hero2Heading}
                    onChange={e => setTexts({ ...texts, home: { ...texts.home, hero2Heading: e.target.value } })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subtitle</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.home.hero2Sub}
                    onChange={e => setTexts({ ...texts, home: { ...texts.home, hero2Sub: e.target.value } })}
                    required
                  />
                </div>
                <ImageUploadField
                  label="Slide 2 Background Image"
                  value={texts.home.hero2Image}
                  onChange={val => setTexts({ ...texts, home: { ...texts.home, hero2Image: val } })}
                />
              </div>

              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', background: 'rgba(201,168,76,0.05)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)'}}>
                <h4 style={{color: 'var(--gold-dk)', fontSize: '0.9rem', fontWeight: 600}}>Hero Slide 3 (Bespoke)</h4>
                <div className="form-group">
                  <label className="form-label">Heading</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.home.hero3Heading}
                    onChange={e => setTexts({ ...texts, home: { ...texts.home, hero3Heading: e.target.value } })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subtitle</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.home.hero3Sub}
                    onChange={e => setTexts({ ...texts, home: { ...texts.home, hero3Sub: e.target.value } })}
                    required
                  />
                </div>
                <ImageUploadField
                  label="Slide 3 Background Image"
                  value={texts.home.hero3Image}
                  onChange={val => setTexts({ ...texts, home: { ...texts.home, hero3Image: val } })}
                />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Homepage Core Sections</h3>
              
              <div className="form-group">
                <label className="form-label">New Arrivals Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.arrivalsTitle}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, arrivalsTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">New Arrivals Section Subtitle</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.arrivalsSub}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, arrivalsSub: e.target.value } })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Collections Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.collectionsTitle}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, collectionsTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Collections Section Subtitle</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.collectionsSub}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, collectionsSub: e.target.value } })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Festive Banner Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.festiveTitle}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, festiveTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Festive Banner Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.home.festiveDesc}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, festiveDesc: e.target.value } })}
                  required
                />
              </div>
              <ImageUploadField
                label="Festive Banner Background Image"
                value={texts.home.festiveImage}
                onChange={val => setTexts({ ...texts, home: { ...texts.home, festiveImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Designer Jewellery Section</h3>
              <div className="form-group">
                <label className="form-label">Jewellery Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.jewelleryTitle || 'Designer Jewellery'}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, jewelleryTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Jewellery Section Subtitle</label>
                <textarea
                  className="form-input"
                  rows="2"
                  value={texts.home.jewellerySub || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, jewellerySub: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Highlight Banner Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.jewelleryBannerTitle || '22k Gold Kundan & Polki'}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, jewelleryBannerTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Highlight Banner Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.home.jewelleryBannerDesc || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, jewelleryBannerDesc: e.target.value } })}
                  required
                />
              </div>
              <ImageUploadField
                label="Jewellery Highlight Image"
                value={texts.home.jewelleryBannerImage}
                onChange={val => setTexts({ ...texts, home: { ...texts.home, jewelleryBannerImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Complete the Look (Stylist Pairings)</h3>
              <div className="form-group">
                <label className="form-label">Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.completeLookTitle || 'Complete the Look'}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, completeLookTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Section Subtitle</label>
                <textarea
                  className="form-input"
                  rows="2"
                  value={texts.home.completeLookSub || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, completeLookSub: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Stylist's Note (HTML Supported)</label>
                <textarea
                  className="form-input"
                  rows="4"
                  value={texts.home.completeLookStylistNote}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, completeLookStylistNote: e.target.value } })}
                  required
                />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Bespoke Couture Room Strip</h3>
              <div className="form-group">
                <label className="form-label">Strip Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.customTitle || 'Step Into Our Bespoke Couture Room'}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, customTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description Paragraph 1</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.home.customDesc1 || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, customDesc1: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description Paragraph 2</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.home.customDesc2 || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, customDesc2: e.target.value } })}
                  required
                />
              </div>
              <ImageUploadField
                label="Bespoke Showcase Image"
                value={texts.home.customImage}
                onChange={val => setTexts({ ...texts, home: { ...texts.home, customImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Styling Journal & Customer Looks</h3>
              <div className="form-group">
                <label className="form-label">Journal Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.journalTitle || 'The Styling Journal'}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, journalTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Journal Section Subtitle</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.journalSub || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, journalSub: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Patron Looks Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.patronsTitle || 'Patron & Customer Looks'}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, patronsTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Patron Looks Subtitle</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.patronsSub || ''}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, patronsSub: e.target.value } })}
                  required
                />
              </div>

              <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'var(--space-sm)'}}>
                <ImageUploadField label="Patron Image 1" value={texts.home.patronImage1} onChange={val => setTexts({ ...texts, home: { ...texts.home, patronImage1: val } })} />
                <ImageUploadField label="Patron Image 2" value={texts.home.patronImage2} onChange={val => setTexts({ ...texts, home: { ...texts.home, patronImage2: val } })} />
                <ImageUploadField label="Patron Image 3" value={texts.home.patronImage3} onChange={val => setTexts({ ...texts, home: { ...texts.home, patronImage3: val } })} />
                <ImageUploadField label="Patron Image 4" value={texts.home.patronImage4} onChange={val => setTexts({ ...texts, home: { ...texts.home, patronImage4: val } })} />
                <ImageUploadField label="Patron Image 5" value={texts.home.patronImage5} onChange={val => setTexts({ ...texts, home: { ...texts.home, patronImage5: val } })} />
                <ImageUploadField label="Patron Image 6" value={texts.home.patronImage6} onChange={val => setTexts({ ...texts, home: { ...texts.home, patronImage6: val } })} />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Footer Consultation Banner</h3>
              <div className="form-group">
                <label className="form-label">Consultation Banner Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.home.ctaTitle}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, ctaTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Consultation Banner Subtitle</label>
                <textarea
                  className="form-input"
                  rows="2"
                  value={texts.home.ctaSub}
                  onChange={e => setTexts({ ...texts, home: { ...texts.home, ctaSub: e.target.value } })}
                  required
                />
              </div>
            </>
          )}

          {/* ABOUT SECTION */}
          {activeSection === 'about' && (
            <>
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Ankita Sarkar Story & Biography</h3>
              <div className="form-group">
                <label className="form-label">Founder Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.about.founderName}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, founderName: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Story Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.about.storyTitle}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, storyTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Story Section Subtitle</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.about.storySubtitle}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, storySubtitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Full Biography Story (Use double line breaks \n\n for new paragraphs)</label>
                <textarea
                  className="form-input"
                  rows="10"
                  value={texts.about.storyBio}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, storyBio: e.target.value } })}
                  required
                />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Story Visual Uploads</h3>
              <ImageUploadField
                label="About Page Hero Banner Image"
                value={texts.about.heroImage}
                onChange={val => setTexts({ ...texts, about: { ...texts.about, heroImage: val } })}
              />
              <ImageUploadField
                label="Chapter 01 (Genesis) Image"
                value={texts.about.storyImage}
                onChange={val => setTexts({ ...texts, about: { ...texts.about, storyImage: val } })}
              />
              <ImageUploadField
                label="Chapter 02 (Philosophy) Image"
                value={texts.about.philosophyImage}
                onChange={val => setTexts({ ...texts, about: { ...texts.about, philosophyImage: val } })}
              />
              <ImageUploadField
                label="Chapter 03 (Craftsmanship) Image"
                value={texts.about.craftsmanshipImage}
                onChange={val => setTexts({ ...texts, about: { ...texts.about, craftsmanshipImage: val } })}
              />
              <ImageUploadField
                label="Chapter 05 (Bespoke Experience) Image"
                value={texts.about.experienceImage}
                onChange={val => setTexts({ ...texts, about: { ...texts.about, experienceImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Philosophy & Craftsmanship</h3>
              <div className="form-group">
                <label className="form-label">Philosophy Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.about.philosophyTitle}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, philosophyTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Philosophy Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.about.philosophyDesc}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, philosophyDesc: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Craftsmanship Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.about.craftsmanshipTitle}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, craftsmanshipTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Craftsmanship Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.about.craftsmanshipDesc}
                  onChange={e => setTexts({ ...texts, about: { ...texts.about, craftsmanshipDesc: e.target.value } })}
                  required
                />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Chapter 04: Milestones</h3>
              
              <div style={{display:'flex', flexDirection:'column', gap:'var(--space-sm)', background:'rgba(201,168,76,0.05)', padding:'var(--space-sm)', borderRadius:'4px'}}>
                <div className="form-group">
                  <label className="form-label">Milestone 1 Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.about.milestone1Title || ''}
                    onChange={e => setTexts({ ...texts, about: { ...texts.about, milestone1Title: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Milestone 1 Description</label>
                  <textarea
                    className="form-input"
                    rows="2"
                    value={texts.about.milestone1Desc || ''}
                    onChange={e => setTexts({ ...texts, about: { ...texts.about, milestone1Desc: e.target.value } })}
                  />
                </div>
              </div>

              <div style={{display:'flex', flexDirection:'column', gap:'var(--space-sm)', background:'rgba(201,168,76,0.05)', padding:'var(--space-sm)', borderRadius:'4px', marginTop:'var(--space-sm)'}}>
                <div className="form-group">
                  <label className="form-label">Milestone 2 Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.about.milestone2Title || ''}
                    onChange={e => setTexts({ ...texts, about: { ...texts.about, milestone2Title: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Milestone 2 Description</label>
                  <textarea
                    className="form-input"
                    rows="2"
                    value={texts.about.milestone2Desc || ''}
                    onChange={e => setTexts({ ...texts, about: { ...texts.about, milestone2Desc: e.target.value } })}
                  />
                </div>
              </div>

              <div style={{display:'flex', flexDirection:'column', gap:'var(--space-sm)', background:'rgba(201,168,76,0.05)', padding:'var(--space-sm)', borderRadius:'4px', marginTop:'var(--space-sm)'}}>
                <div className="form-group">
                  <label className="form-label">Milestone 3 Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={texts.about.milestone3Title || ''}
                    onChange={e => setTexts({ ...texts, about: { ...texts.about, milestone3Title: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Milestone 3 Description</label>
                  <textarea
                    className="form-input"
                    rows="2"
                    value={texts.about.milestone3Desc || ''}
                    onChange={e => setTexts({ ...texts, about: { ...texts.about, milestone3Desc: e.target.value } })}
                  />
                </div>
              </div>
            </>
          )}

          {/* CUSTOM STUDIO SECTION */}
          {activeSection === 'customStudio' && (
            <>
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Custom Studio Hero & Steps</h3>
              <div className="form-group">
                <label className="form-label">Hero Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.customStudio.heroTitle}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, heroTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hero Subtitle</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.customStudio.heroSub}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, heroSub: e.target.value } })}
                  required
                />
              </div>
              <ImageUploadField
                label="Hero Background Image Override"
                value={texts.customStudio.heroImage}
                onChange={val => setTexts({ ...texts, customStudio: { ...texts.customStudio, heroImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>The 4-Step Bespoke Process</h3>
              
              <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'var(--space-md)'}}>
                <div>
                  <h4 style={{fontSize:'0.9rem', color:'var(--gold-dk)', fontWeight:600}}>Step 1</h4>
                  <div className="form-group">
                    <label className="form-label">Step 1 Title</label>
                    <input type="text" className="form-input" value={texts.customStudio.step1Title} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step1Title: e.target.value } })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Step 1 Desc</label>
                    <textarea className="form-input" rows="3" value={texts.customStudio.step1Desc} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step1Desc: e.target.value } })} required />
                  </div>
                </div>
                <div>
                  <h4 style={{fontSize:'0.9rem', color:'var(--gold-dk)', fontWeight:600}}>Step 2</h4>
                  <div className="form-group">
                    <label className="form-label">Step 2 Title</label>
                    <input type="text" className="form-input" value={texts.customStudio.step2Title} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step2Title: e.target.value } })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Step 2 Desc</label>
                    <textarea className="form-input" rows="3" value={texts.customStudio.step2Desc} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step2Desc: e.target.value } })} required />
                  </div>
                </div>
                <div>
                  <h4 style={{fontSize:'0.9rem', color:'var(--gold-dk)', fontWeight:600}}>Step 3</h4>
                  <div className="form-group">
                    <label className="form-label">Step 3 Title</label>
                    <input type="text" className="form-input" value={texts.customStudio.step3Title} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step3Title: e.target.value } })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Step 3 Desc</label>
                    <textarea className="form-input" rows="3" value={texts.customStudio.step3Desc} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step3Desc: e.target.value } })} required />
                  </div>
                </div>
                <div>
                  <h4 style={{fontSize:'0.9rem', color:'var(--gold-dk)', fontWeight:600}}>Step 4</h4>
                  <div className="form-group">
                    <label className="form-label">Step 4 Title</label>
                    <input type="text" className="form-input" value={texts.customStudio.step4Title} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step4Title: e.target.value } })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Step 4 Desc</label>
                    <textarea className="form-input" rows="3" value={texts.customStudio.step4Desc} onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, step4Desc: e.target.value } })} required />
                  </div>
                </div>
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Bespoke Creations & Why Choose</h3>
              <div className="form-group">
                <label className="form-label">Creations Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.customStudio.creationsTitle}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, creationsTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Creations Section Subtitle</label>
                <textarea
                  className="form-input"
                  rows="2"
                  value={texts.customStudio.creationsSub}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, creationsSub: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Why Choose Section Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.customStudio.whyChooseTitle}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, whyChooseTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Why Choose Section Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.customStudio.whyChooseSub}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, whyChooseSub: e.target.value } })}
                  required
                />
              </div>
              <ImageUploadField
                label="Why Choose Commitment Image"
                value={texts.customStudio.whyChooseImage}
                onChange={val => setTexts({ ...texts, customStudio: { ...texts.customStudio, whyChooseImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Reserve Form Section</h3>
              <div className="form-group">
                <label className="form-label">Form Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.customStudio.formTitle}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, formTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Form Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.customStudio.formDesc}
                  onChange={e => setTexts({ ...texts, customStudio: { ...texts.customStudio, formDesc: e.target.value } })}
                  required
                />
              </div>
            </>
          )}

          {/* CONTACT SECTION */}
          {activeSection === 'contact' && (
            <>
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Contact Page Core Information</h3>
              <div className="form-group">
                <label className="form-label">Hero Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.heroTitle || 'Contact AKAAR'}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, heroTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hero Subtitle</label>
                <textarea
                  className="form-input"
                  rows="2"
                  value={texts.contact.heroSub || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, heroSub: e.target.value } })}
                  required
                />
              </div>
              <ImageUploadField
                label="Hero Background Image override"
                value={texts.contact.heroImage}
                onChange={val => setTexts({ ...texts, contact: { ...texts.contact, heroImage: val } })}
              />

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <div className="form-group">
                <label className="form-label">WhatsApp Form Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.formTitle || 'Send us a WhatsApp Enquiry'}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, formTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Info Panel Header Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.infoTitle || 'Connect with Us'}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, infoTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Studio/Showroom Address (Use \n for line breaks)</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={texts.contact.address || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, address: e.target.value } })}
                  required
                />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Studio Hours (Format: Day Label | Hours)</h3>
              <div className="form-group">
                <label className="form-label">Hours Block Header</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.hoursTitle || 'Studio Hours'}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, hoursTitle: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hours Row 1</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.hoursLine1 || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, hoursLine1: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hours Row 2</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.hoursLine2 || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, hoursLine2: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hours Row 3</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.hoursLine3 || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, hoursLine3: e.target.value } })}
                  required
                />
              </div>

              <hr style={{borderColor:'rgba(201,168,76,0.15)'}} />
              <h3 className="heading-xs" style={{color:'var(--maroon)'}}>Social Handles</h3>
              <div className="form-group">
                <label className="form-label">Instagram Handle Tag</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.instagram || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, instagram: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Facebook Profile Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={texts.contact.facebook || ''}
                  onChange={e => setTexts({ ...texts, contact: { ...texts.contact, facebook: e.target.value } })}
                  required
                />
              </div>
            </>
          )}

          {/* MAIN COLLECTIONS SECTION */}
          {activeSection === 'collections' && (
            <>
              <h3 className="heading-xs mb-md" style={{color:'var(--maroon)'}}>Manage 6 Main Collections</h3>
              <p className="body-sm mb-lg">These are the 6 primary collections shown in grids on the Homepage and Collections page.</p>
              
              {(texts.mainCollections || []).map((col, idx) => (
                <div key={col.id || idx} className="admin-card" style={{padding:'var(--space-md)', border:'1px solid rgba(201,168,76,0.2)', marginBottom:'var(--space-md)', background:'var(--cream)', borderRadius: 'var(--radius-md)'}}>
                  <h4 className="heading-xs" style={{color:'var(--maroon)', marginBottom:'var(--space-sm)'}}>Collection {idx + 1}: {col.name}</h4>
                  
                  <div className="form-group">
                    <label className="form-label">Collection Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={col.name}
                      onChange={e => {
                        const updated = [...texts.mainCollections];
                        updated[idx] = { ...col, name: e.target.value };
                        setTexts({ ...texts, mainCollections: updated });
                      }}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Tagline Description</label>
                    <input
                      type="text"
                      className="form-input"
                      value={col.tagline}
                      onChange={e => {
                        const updated = [...texts.mainCollections];
                        updated[idx] = { ...col, tagline: e.target.value };
                        setTexts({ ...texts, mainCollections: updated });
                      }}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Season Label</label>
                      <input
                        type="text"
                        className="form-input"
                        value={col.season}
                        onChange={e => {
                          const updated = [...texts.mainCollections];
                          updated[idx] = { ...col, season: e.target.value };
                          setTexts({ ...texts, mainCollections: updated });
                        }}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Display Product Count Label</label>
                      <input
                        type="number"
                        className="form-input"
                        value={col.productCount || 0}
                        onChange={e => {
                          const updated = [...texts.mainCollections];
                          updated[idx] = { ...col, productCount: Number(e.target.value) };
                          setTexts({ ...texts, mainCollections: updated });
                        }}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Redirection Link</label>
                    <input
                      type="text"
                      className="form-input"
                      value={col.link}
                      onChange={e => {
                        const updated = [...texts.mainCollections];
                        updated[idx] = { ...col, link: e.target.value };
                        setTexts({ ...texts, mainCollections: updated });
                      }}
                      required
                    />
                  </div>

                  <ImageUploadField
                    label="Collection Cover Image"
                    value={col.image}
                    onChange={imgVal => {
                      const updated = [...texts.mainCollections];
                      updated[idx] = { ...col, image: imgVal };
                      setTexts({ ...texts, mainCollections: updated });
                    }}
                  />
                </div>
              ))}
            </>
          )}

          <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center', marginTop: 'var(--space-lg)' }}>
            <button type="submit" className="btn btn-gold btn-lg">
              Save Site Content
            </button>
            <span style={{ fontSize: '0.85rem', color: 'var(--warm-gray)' }}>
              ✦ Compression is applied automatically to uploads to optimize browser memory.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

