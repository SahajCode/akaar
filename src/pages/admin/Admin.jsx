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
  const [search, setSearch] = useState('');
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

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
        <button className="btn btn-gold btn-sm"><Plus size={16} /> Add Product</button>
      </div>

      <div className="admin-card">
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
                    <img src={p.images[0]} alt={p.name} />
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
                    <button className="admin-action-btn admin-action-btn--edit" title="Edit"><Edit size={15} /></button>
                    <button className="admin-action-btn admin-action-btn--delete" title="Delete"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---- Collections Tab ---- */
function CollectionsTab() {
  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Manage Collections</h2>
        <button className="btn btn-gold btn-sm"><Plus size={16} /> Add Collection</button>
      </div>
      <div className="admin-collections-grid">
        {collections.map(col => (
          <div key={col.id} className="admin-col-card">
            <img src={col.image} alt={col.name} className="admin-col-card__img" />
            <div className="admin-col-card__info">
              <h3>{col.name}</h3>
              <p className="body-sm">{col.tagline}</p>
              <p className="body-sm mt-sm">{col.productCount} products · {col.season}</p>
            </div>
            <div className="admin-actions">
              <button className="admin-action-btn admin-action-btn--edit"><Edit size={15} /></button>
              <button className="admin-action-btn admin-action-btn--delete"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Blog Tab ---- */
function BlogTab() {
  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Blog Posts</h2>
        <button className="btn btn-gold btn-sm"><Plus size={16} /> New Post</button>
      </div>
      <div className="admin-card">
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
            {blogs.map(b => (
              <tr key={b.id}>
                <td>
                  <div className="admin-table__product">
                    <img src={b.image} alt={b.title} />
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
                    <button className="admin-action-btn admin-action-btn--edit"><Edit size={15} /></button>
                    <button className="admin-action-btn admin-action-btn--delete"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---- Banners Tab ---- */
function BannersTab() {
  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Homepage Banners</h2>
        <button className="btn btn-gold btn-sm"><Plus size={16} /> Add Banner</button>
      </div>
      <div className="admin-banners">
        {[
          { img: '/hero-banner-1.png', label: 'Bridal Collection', active: true },
          { img: '/collection-festive.png', label: 'Festive Edit', active: true },
          { img: '/collection-emerald.png', label: 'Everyday Grace', active: false },
        ].map((b, i) => (
          <div key={i} className="admin-banner-card">
            <img src={b.img} alt={b.label} className="admin-banner-card__img" />
            <div className="admin-banner-card__info">
              <p className="admin-banner-card__label">{b.label}</p>
              <span className={`badge ${b.active ? 'badge-featured' : 'badge-oos'}`}>
                {b.active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <div className="admin-actions">
              <button className="admin-action-btn admin-action-btn--edit"><Edit size={15} /></button>
              <button className="admin-action-btn admin-action-btn--delete"><Trash2 size={15} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Enquiries Tab ---- */
function EnquiriesTab() {
  const enquiries = [
    { id: 1, name: 'Shreya Gupta', product: 'Ivory Zardozi Lehenga', message: 'Hi, I need custom sizing for my wedding. Can you share details?', time: '2h ago', status: 'New' },
    { id: 2, name: 'Pooja Sharma', product: 'Banarasi Wine Saree', message: 'What is the delivery timeline for this saree?', time: '5h ago', status: 'Replied' },
    { id: 3, name: 'Riya Mehta',   product: 'Royal Blue Anarkali', message: 'Do you have this in a size XL? And can I see more photos?', time: '1d ago', status: 'Replied' },
  ];

  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Customer Enquiries</h2>
        <span className="badge badge-new">3 new</span>
      </div>
      <div className="admin-card">
        {enquiries.map(e => (
          <div key={e.id} className="admin-enquiry">
            <div className="admin-enquiry__avatar">{e.name[0]}</div>
            <div className="admin-enquiry__body">
              <div className="admin-enquiry__header">
                <strong>{e.name}</strong>
                <span className="body-sm" style={{color:'var(--warm-gray)'}}>{e.time}</span>
                <span className={`badge ${e.status === 'New' ? 'badge-new' : 'badge-featured'}`}>{e.status}</span>
              </div>
              <p className="body-sm" style={{color:'var(--gold-dk)', marginTop:'2px'}}>Re: {e.product}</p>
              <p className="body-sm mt-sm">{e.message}</p>
              <div className="admin-enquiry__actions">
                <a href={`https://wa.me/91XXXXXXXXXX`} className="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer">Reply on WhatsApp</a>
                <button className="btn btn-outline btn-sm">Mark Replied</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Reviews Tab ---- */
function ReviewsTab() {
  return (
    <div className="admin-tab">
      <div className="admin-tab__header">
        <h2 className="heading-sm">Customer Reviews</h2>
      </div>
      <div className="admin-card">
        {[
          { name: 'Priya S.', product: 'Ivory Zardozi Lehenga', rating: 5, text: 'Absolutely stunning piece!', approved: true },
          { name: 'Meera K.', product: 'Banarasi Wine Saree', rating: 5, text: 'Color is even more beautiful in person.', approved: true },
          { name: 'Ananya R.', product: 'Royal Blue Anarkali', rating: 4, text: 'Great craftsmanship!', approved: false },
        ].map((r, i) => (
          <div key={i} className="admin-enquiry">
            <div className="admin-enquiry__avatar">{r.name[0]}</div>
            <div className="admin-enquiry__body">
              <div className="admin-enquiry__header">
                <strong>{r.name}</strong>
                <span className="body-sm" style={{color:'var(--gold)'}}>{'★'.repeat(r.rating)}</span>
                <span className={`badge ${r.approved ? 'badge-featured' : 'badge-oos'}`}>{r.approved ? 'Approved' : 'Pending'}</span>
              </div>
              <p className="body-sm" style={{color:'var(--gold-dk)', marginTop:'2px'}}>Re: {r.product}</p>
              <p className="body-sm mt-sm">"{r.text}"</p>
              <div className="admin-enquiry__actions">
                {!r.approved && <button className="btn btn-gold btn-sm">Approve</button>}
                <button className="btn btn-outline btn-sm"><Trash2 size={14} /> Delete</button>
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
  return (
    <div className="admin-tab">
      <div className="admin-card" style={{maxWidth:'600px'}}>
        <h3 className="admin-card__title">Site Settings</h3>
        <div className="contact-form" style={{marginTop:'var(--space-xl)'}}>
          {[
            { label: 'WhatsApp Number', val: '+91XXXXXXXXXX', type: 'text' },
            { label: 'Email', val: 'hello@akaar.in', type: 'email' },
            { label: 'Store Name', val: 'AKAAR', type: 'text' },
            { label: 'SEO Title', val: 'AKAAR – Shaped by Design | Premium Indian Boutique', type: 'text' },
          ].map(f => (
            <div key={f.label} className="form-group">
              <label className="form-label">{f.label}</label>
              <input type={f.type} className="form-input" defaultValue={f.val} />
            </div>
          ))}
          <button className="btn btn-gold btn-sm">Save Settings</button>
        </div>
      </div>
    </div>
  );
}
