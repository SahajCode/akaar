import { useState } from 'react';
import { Compass, Scissors, Award, MessageCircle, CheckCircle, Sparkles } from 'lucide-react';
import { siteTexts } from '../data/products';
import './CustomStudio.css';

export default function CustomStudio() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    outfitType: 'Bridal Lehenga',
    occasionDate: '',
    budget: '₹30,000 - ₹75,000',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const settings = JSON.parse(localStorage.getItem('akaar_settings')) || { whatsapp: '919063843137' };
    const studioWhatsAppNumber = settings.whatsapp;
    const message = `Hi AKAAR Studio! I would like to book a Custom Couture Consultation.
    
*Details:*
- *Name:* ${formData.name}
- *Phone:* ${formData.phone}
- *Outfit Choice:* ${formData.outfitType}
- *Occasion Date:* ${formData.occasionDate || 'Not specified'}
- *Estimated Budget:* ${formData.budget}
- *Styling Notes:* ${formData.notes || 'None'}`;

    const waLink = `https://wa.me/${studioWhatsAppNumber}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
  };

  const handleScrollToForm = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const steps = [
    {
      icon: <MessageCircle size={28} />,
      title: siteTexts.customStudio.step1Title,
      desc: siteTexts.customStudio.step1Desc
    },
    {
      icon: <Compass size={28} />,
      title: siteTexts.customStudio.step2Title,
      desc: siteTexts.customStudio.step2Desc
    },
    {
      icon: <Scissors size={28} />,
      title: siteTexts.customStudio.step3Title,
      desc: siteTexts.customStudio.step3Desc
    },
    {
      icon: <Award size={28} />,
      title: siteTexts.customStudio.step4Title,
      desc: siteTexts.customStudio.step4Desc
    }
  ];

  const creations = [
    { title: 'Bridal Outfits', desc: 'Heavy wedding lehengas, bridal silk sarees, and handcrafted dupattas.', image: '/product-lehenga.png' },
    { title: 'Lehengas', desc: 'Festive, sangeet, and reception lehengas wreathed in classic embroidery.', image: '/collection-festive.png' },
    { title: 'Sarees', desc: 'Handwoven Banarasi silk, organza, and pre-draped contemporary designer sarees.', image: '/product-saree.png' },
    { title: 'Indo-Western Looks', desc: 'Asymmetric satin drapes, capes, dhoti pants, and modern luxury coordinates.', image: '/product-indowestern-1.png' },
    { title: 'Designer Jewellery Pairing', desc: 'Coordinated Kundan chokers and Polki jhumkas styled specifically for your outfit.', image: '/product-jewellery-1.png' },
    { title: 'Celebrity-Inspired Looks', desc: 'Recreated red-carpet coordinates custom-fitted to your direct measurements.', image: '/product-gown-1.png' }
  ];

  const valueProps = [
    { title: 'Personalized Design', desc: 'Every line is customized to your unique posture, comfort, and ceremony theme.' },
    { title: 'Premium Fabrics', desc: 'Sourced from heritage Indian weaving clusters — Banarasi silks, Chanderi, and organzas.' },
    { title: 'Handcrafted Detailing', desc: 'Stitched by master craftsmen using zardozi, gota patti, dabka, and delicate beadwork.' },
    { title: 'Styling Guidance', desc: 'Complete coordinate consulting including color contrast, draping style, and hair themes.' },
    { title: 'Outfit + Jewellery Coordination', desc: 'We co-design your look so the embroidery gold matches the jewelry tone.' }
  ];

  return (
    <div className="custom-studio-page">
      {/* Editorial Hero */}
      <section 
        className="studio-hero zari-trim"
        style={siteTexts.customStudio.heroImage ? { backgroundImage: `url(${siteTexts.customStudio.heroImage})` } : {}}
      >
        <div className="studio-hero__overlay" />
        <div className="studio-hero__content container">
          <span className="label">Bespoke Couture</span>
          <h1 className="heading-xl">{siteTexts.customStudio.heroTitle}</h1>
          <p className="body-lg">
            {siteTexts.customStudio.heroSub}
          </p>
          <button onClick={handleScrollToForm} className="btn btn-gold btn-lg mt-xl">
            Book a Design Consultation
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section className="section studio-process container">
        <div className="section-header text-center">
          <span className="label">The Journey</span>
          <h2 className="heading-lg">How It Works</h2>
          <p className="body-lg max-w-600">
            From your initial sketch to the final fitting, discover the meticulous steps we take to co-create your custom ensemble.
          </p>
        </div>

        <div className="process-grid mt-xl">
          {steps.map((s, idx) => (
            <div key={idx} className="process-step-card gold-double-border">
              <div className="process-step-card__icon-wrap">
                {s.icon}
              </div>
              <h3 className="process-step-card__title heading-sm">{s.title}</h3>
              <p className="process-step-card__desc body-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Create */}
      <section className="section studio-creations home-products--alt authentic-texture">
        <div className="container">
          <div className="section-header text-center">
            <span className="label">Couture Curation</span>
            <h2 className="heading-lg">{siteTexts.customStudio.creationsTitle}</h2>
            <p className="body-lg max-w-600">
              {siteTexts.customStudio.creationsSub}
            </p>
          </div>

          <div className="creations-grid mt-xl">
            {creations.map((c, idx) => (
              <div key={idx} className="creation-card">
                <div className="creation-card__img-wrap">
                  <img src={c.image} alt={c.title} className="creation-card__img" loading="lazy" />
                  <div className="creation-card__overlay" />
                </div>
                <div className="creation-card__info">
                  <h3 className="heading-xs font-primary">{c.title}</h3>
                  <p className="body-sm mt-xs">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose AKAAR */}
      <section className="section studio-why-choose container">
        <div className="section-header text-center">
          <span className="label">Our Commitment</span>
          <h2 className="heading-lg">{siteTexts.customStudio.whyChooseTitle}</h2>
          <p className="body-lg max-w-600">
            {siteTexts.customStudio.whyChooseSub}
          </p>
        </div>

        <div className="why-choose-layout mt-xl">
          <div className="why-choose-list">
            {valueProps.map((vp, idx) => (
              <div key={idx} className="why-choose-item">
                <div className="why-choose-item__icon">
                  <CheckCircle size={20} />
                </div>
                <div className="why-choose-item__text">
                  <h3 className="heading-xs">{vp.title}</h3>
                  <p className="body-sm mt-xs">{vp.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="why-choose-visual gold-double-border">
            <img src={siteTexts.customStudio.whyChooseImage || '/about-artisan.png'} alt="Karigars handcrafting embroidery" className="why-choose-visual__img" />
            <div className="why-choose-visual__badge">
              <Sparkles size={16} />
              <span>100% Hand-Tailored</span>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form CTA */}
      <section id="booking-form" className="section studio-form-section home-products--alt authentic-texture">
        <div className="container">
          <div className="studio-form-grid">
            <div className="studio-form-info">
              <span className="label">Reserve a Consultation</span>
              <h2 className="heading-lg mt-sm">{siteTexts.customStudio.formTitle}</h2>
              <p className="body-lg mt-md">
                {siteTexts.customStudio.formDesc}
              </p>
              
              <div className="studio-visit-info mt-xl">
                <h4 className="heading-xs font-primary" style={{color: 'var(--maroon)'}}>Studio Visit Option</h4>
                <p className="body-sm mt-xs">
                  We welcome patrons for in-person appointments at our designer studio. Let us know in your notes if you would like to schedule a physical visit.
                </p>
              </div>

              <div className="studio-form-notes mt-xl">
                <div className="note-item">
                  <strong>Consultation Fee:</strong> Complimentary initial design sketches.
                </div>
                <div className="note-item mt-sm">
                  <strong>Timeline:</strong> Custom outfits require 4 to 8 weeks depending on embroidery complexity.
                </div>
                <div className="note-item mt-sm">
                  <strong>Global Shipping:</strong> Insured luxury shipping worldwide.
                </div>
              </div>
            </div>

            <div className="studio-form-wrap">
              <form onSubmit={handleSubmit} className="luxury-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">WhatsApp Contact Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. +91 90638 43137"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="outfitType" className="form-label">Type of Outfit</label>
                    <select
                      id="outfitType"
                      name="outfitType"
                      value={formData.outfitType}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="Bridal Lehenga">Bridal Lehenga</option>
                      <option value="Designer Saree">Designer Saree</option>
                      <option value="Festive Anarkali / Kurta Set">Festive Anarkali / Kurta Set</option>
                      <option value="Indo-Western Drape Dress">Indo-Western Drape Dress</option>
                      <option value="Custom Gown">Custom Gown</option>
                      <option value="Complete Jewellery Suite">Complete Jewellery Suite</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="occasionDate" className="form-label">Target Wear Date</label>
                    <input
                      type="date"
                      id="occasionDate"
                      name="occasionDate"
                      value={formData.occasionDate}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="budget" className="form-label">Estimated Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="Under ₹30,000">Under ₹30,000</option>
                    <option value="₹30,000 - ₹75,000">₹30,000 - ₹75,000</option>
                    <option value="₹75,000 - ₹1.5 Lakhs">₹75,000 - ₹1.5 Lakhs</option>
                    <option value="Above ₹1.5 Lakhs">Above ₹1.5 Lakhs</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="notes" className="form-label">Describe Your Vision / Inspiration</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="4"
                    className="form-textarea"
                    placeholder="Share any details about fabric preference, embroidery styling, color codes, or matching accessories..."
                  />
                </div>

                <button type="submit" className="btn btn-gold btn-lg w-full mt-md">
                  <MessageCircle size={18} /> Send Custom Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
