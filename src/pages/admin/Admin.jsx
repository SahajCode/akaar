import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, FolderOpen, FileText, Image,
  MessageSquare, Star, Settings, LogOut, Plus, Search,
  Edit, Trash2, Eye, ChevronUp, ChevronDown, Bell, X, Menu
} from 'lucide-react';
import { products, blogs, collections } from '../../data/products';
import './Admin.css';

const navItems = [
  { label: 'Dashboard',   icon: LayoutDashboard, tab: 'dashboard' },
  { label: 'Products',    icon: Package,          tab: 'products' },
  { label: 'Collections', icon: FolderOpen,       tab: 'collections' },
  { label: 'Blog',        icon: FileText,         tab: 'blog' },
  { label: 'Banners',     icon: Image,            tab: 'banners' },
  { label: 'Enquiries',   icon: MessageSquare,    tab: 'enquiries' },
  { label: 'Reviews',     icon: Star,             tab: 'reviews' },
  { label: 'Settings',    icon: Settings,         tab: 'settings' },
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

/* ---- Products Tab ---- */
function ProductsTab() {
  const [localProducts, setLocalProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('akaar_products')) || products;
  });
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '', category: 'saree', collection: 'bridal', price: 0, originalPrice: 0,
    sku: '', fabric: '', color: '', work: '', occasion: '', care: 'Dry Clean Only',
    stock: 5, sizes: 'XS, S, M, L, XL, XXL, Custom', description: '', images: '',
    isNew: false, isFeatured: false, isBestSeller: false
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '', category: 'saree', collection: 'bridal', price: 10000, originalPrice: 12000,
      sku: 'AKR-' + Math.random().toString(36).substr(2, 9).toUpperCase(), fabric: 'Pure Silk',
      color: 'Ivory', work: 'Zari Embroidery', occasion: 'Festive / Party', care: 'Dry Clean Only',
      stock: 5, sizes: 'XS, S, M, L, XL, XXL, Custom', description: '', images: '/product-saree.png',
      isNew: true, isFeatured: false, isBestSeller: false
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingProduct(p);
    setFormData({
      name: p.name, category: p.category, collection: p.collection || 'bridal', price: p.price, originalPrice: p.originalPrice || p.price,
      sku: p.sku || 'AKR-SKU', fabric: p.fabric || '', color: p.color || '', work: p.work || '',
      occasion: p.occasion || '', care: p.care || 'Dry Clean Only', stock: p.stock || 5,
      sizes: p.sizes ? p.sizes.join(', ') : 'Free Size', description: p.description || '',
      images: p.images ? p.images.join(', ') : '', isNew: !!p.isNew, isFeatured: !!p.isFeatured, isBestSeller: !!p.isBestSeller
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updated = localProducts.filter(p => p.id !== id);
      setLocalProducts(updated);
      localStorage.setItem('akaar_products', JSON.stringify(updated));
      window.location.reload(); // Reload to sync state with outer modules
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const sizesArray = formData.sizes.split(',').map(s => s.trim()).filter(Boolean);
    const imagesArray = formData.images.split(',').map(img => img.trim()).filter(Boolean);
    
    const payload = {
      ...formData,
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
    setIsModalOpen(false);
    window.location.reload();
  };

  const filtered = localProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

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
      { id: 1, name: 'Priya S.', product: 'Ivory Zardozi Lehenga', rating: 5, text: 'Absolutely stunning piece! Twirled all night.', approved: true },
      { id: 2, name: 'Meera K.', product: 'Banarasi Wine Saree', rating: 5, text: 'Color is even more beautiful in person. Raw silk is top-notch.', approved: true },
      { id: 3, name: 'Ananya R.', product: 'Royal Blue Anarkali', rating: 4, text: 'Great craftsmanship! Sleeves were slightly tight but custom fitting solved it.', approved: false },
    ];
    return JSON.parse(localStorage.getItem('akaar_reviews')) || defaultReviews;
  });

  const handleApprove = (id) => {
    const updated = reviews.map(r => r.id === id ? { ...r, approved: true } : r);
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

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Customer Reviews</h2>
      </div>
      <div className="admin-card">
        {reviews.map((r, i) => (
          <div key={r.id} className="admin-enquiry">
            <div className="admin-enquiry__avatar">{r.name[0]}</div>
            <div className="admin-enquiry__body">
              <div className="admin-enquiry__header">
                <strong>{r.name}</strong>
                <span className="body-sm" style={{color:'var(--gold)', marginLeft:'var(--space-md)'}}>{'★'.repeat(r.rating)}</span>
                <span className={`badge ${r.approved ? 'badge-featured' : 'badge-oos'}`} style={{marginLeft:'auto'}}>{r.approved ? 'Approved' : 'Pending'}</span>
              </div>
              <p className="body-sm" style={{color:'var(--gold-dk)', marginTop:'2px'}}>Re: {r.product}</p>
              <p className="body-sm mt-sm">"{r.text}"</p>
              <div className="admin-enquiry__actions">
                {!r.approved && <button className="btn btn-gold btn-sm" onClick={() => handleApprove(r.id)}>Approve</button>}
                <button className="btn btn-outline btn-sm" onClick={() => handleDelete(r.id)}><Trash2 size={14} /> Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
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
