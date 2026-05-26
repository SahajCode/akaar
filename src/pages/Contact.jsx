import { MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { siteTexts } from '../data/products';
import './Contact.css';

export default function Contact() {
  const settings = JSON.parse(localStorage.getItem('akaar_settings')) || { 
    whatsapp: '919063843137', 
    email: 'hello@akaar.in' 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name    = form.name.value;
    const product = form.product.value;
    const message = form.message.value;
    const wa = encodeURIComponent(`Hi AKAAR! My name is ${name}.\n\nProduct/Enquiry: ${product}\n\nMessage: ${message}`);
    window.open(`https://wa.me/${settings.whatsapp}?text=${wa}`, '_blank');
  };

  const contactTexts = siteTexts.contact || {
    heroTitle: 'Contact AKAAR',
    heroSub: "Connect directly with Ankita Sarkar's studio head for sizing consultations, styling coords, or custom outfit designs.",
    heroImage: '/collection-festive.png',
    formTitle: 'Send us a WhatsApp Enquiry',
    infoTitle: 'Connect with Us',
    address: 'Hyderabad, India\n(Appointment Only)',
    hoursTitle: 'Studio Hours',
    hoursLine1: 'Monday – Friday | 10:00 AM – 7:00 PM',
    hoursLine2: 'Saturday | 11:00 AM – 6:00 PM',
    hoursLine3: 'Sunday | By Appointment',
    instagram: '@akaar.in',
    facebook: 'AKAAR India'
  };

  const hoursRows = [
    contactTexts.hoursLine1 || 'Monday – Friday | 10:00 AM – 7:00 PM',
    contactTexts.hoursLine2 || 'Saturday | 11:00 AM – 6:00 PM',
    contactTexts.hoursLine3 || 'Sunday | By Appointment',
  ].map(line => {
    const parts = line.split('|');
    return [parts[0]?.trim() || '', parts[1]?.trim() || ''];
  });

  return (
    <div className="contact-page">
      {/* Editorial Hero */}
      <div className="editorial-hero zari-trim" style={{ backgroundImage: `url(${contactTexts.heroImage || '/collection-festive.png'})` }}>
        <div className="editorial-hero__overlay" />
        <div className="editorial-hero__content container">
          <span className="label">Get in Touch</span>
          <h1 className="heading-xl">{contactTexts.heroTitle || 'Contact AKAAR'}</h1>
          <p className="body-lg">
            {contactTexts.heroSub}
          </p>
        </div>
      </div>

      <section className="section container">
        <div className="contact-grid">
          {/* Form */}
          <div className="contact-form-card">
            <h2 className="heading-md mb-xl">{contactTexts.formTitle || 'Send us a WhatsApp Enquiry'}</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Your Name</label>
                <input id="name" name="name" type="text" className="form-input" placeholder="Priya Sharma" required />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input id="email" name="email" type="email" className="form-input" placeholder="priya@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="product" className="form-label">Product / Collection</label>
                <input id="product" name="product" type="text" className="form-input" placeholder="e.g. Ivory Zardozi Bridal Lehenga" />
              </div>
              <div className="form-group">
                <label htmlFor="message" className="form-label">Your Message</label>
                <textarea id="message" name="message" className="form-input form-textarea" rows={5} placeholder="Tell us about your requirements, occasion, size, or custom request..." required />
              </div>
              <button type="submit" className="btn btn-whatsapp btn-lg w-full" style={{display:'flex', justifyContent:'center'}}>
                <MessageCircle size={18} /> Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="contact-info">
            <div className="contact-info-card">
              <h3 className="heading-sm mb-lg">{contactTexts.infoTitle || 'Connect with Us'}</h3>

              <div className="contact-detail">
                <div className="contact-detail__icon"><MessageCircle size={20} /></div>
                <div>
                  <p className="contact-detail__label">WhatsApp</p>
                  <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="contact-detail__val">+{settings.whatsapp}</a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail__icon"><Mail size={20} /></div>
                <div>
                  <p className="contact-detail__label">Email</p>
                  <a href={`mailto:${settings.email}`} className="contact-detail__val">{settings.email}</a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail__icon"><Phone size={20} /></div>
                <div>
                  <p className="contact-detail__label">Phone</p>
                  <a href={`tel:+${settings.whatsapp}`} className="contact-detail__val">+{settings.whatsapp}</a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail__icon"><MapPin size={20} /></div>
                <div>
                  <p className="contact-detail__label">Studio / Showroom</p>
                  <p className="contact-detail__val" style={{ whiteSpace: 'pre-line' }}>{contactTexts.address}</p>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <h3 className="heading-sm mb-md">{contactTexts.hoursTitle || 'Studio Hours'}</h3>
              <div className="hours-grid">
                {hoursRows.map(([day, time]) => (
                  <div key={day} className="hours-row">
                    <span className="hours-day">{day}</span>
                    <span className="hours-time">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-info-card">
              <h3 className="heading-sm mb-md">Follow Us</h3>
              <div className="contact-socials">
                <a href="#" className="contact-social">📸 {contactTexts.instagram || '@akaar.in'}</a>
                <a href="#" className="contact-social">📘 {contactTexts.facebook || 'AKAAR India'}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
