import { useState } from 'react';
import { Sparkles, Compass, Scissors, Award, MessageCircle } from 'lucide-react';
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

  const steps = [
    {
      icon: <Compass size={32} />,
      title: '1. Inspiration & Design Consultation',
      desc: 'Collaborate with our designers via virtual or in-person sessions to share your inspiration, references, and sketch out initial silhouettes.'
    },
    {
      icon: <Scissors size={32} />,
      title: '2. Precision Tailoring & Fit Assessment',
      desc: 'Get precise measurements guided by our master pattern makers. We offer standard virtual guidance to guarantee a flawless, bespoke fit.'
    },
    {
      icon: <Sparkles size={32} />,
      title: '3. Textile & Embroidery Selection',
      desc: 'Browse handloom silks from Varanasi, organic block prints from Jaipur, and choose hand-embroidery styles like Zardozi, Gota Patti, or Chikankari.'
    },
    {
      icon: <Award size={32} />,
      title: '4. Couture Handcrafting & Fitting',
      desc: 'Our senior karigars spend 60 to 120 hours meticulously embroidery-crafting and hand-stitching your ensemble, followed by rigorous quality checks.'
    }
  ];

  return (
    <div className="custom-studio-page">
      {/* Editorial Banner */}
      <section className="studio-hero">
        <div className="studio-hero__overlay" />
        <div className="studio-hero__content container">
          <span className="label">Bespoke Couture</span>
          <h1 className="heading-xl">AKAAR Custom Designer Studio</h1>
          <p className="body-lg">
            Where your dream outfit takes form. We translate your style visions into wearable art, crafted by India's finest artisans.
          </p>
        </div>
      </section>

      {/* The Bespoke Process */}
      <section className="section studio-process container">
        <div className="section-header text-center">
          <span className="label">The Journey</span>
          <h2 className="heading-lg">Crafting Your Masterpiece</h2>
          <p className="body-lg max-w-600">
            From initial sketch to the final fitting, discover the meticulous steps we take to ensure your custom studio design fits you flawlessly.
          </p>
        </div>

        <div className="process-grid mt-xl">
          {steps.map((s, idx) => (
            <div key={idx} className="process-step-card">
              <div className="process-step-card__icon-wrap">
                {s.icon}
              </div>
              <h3 className="process-step-card__title heading-sm">{s.title}</h3>
              <p className="process-step-card__desc body-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form Block */}
      <section className="section studio-form-section">
        <div className="container">
          <div className="studio-form-grid">
            <div className="studio-form-info">
              <span className="label">Reserve a Consultation</span>
              <h2 className="heading-lg mt-sm">Begin Your Custom Creation</h2>
              <p className="body-lg mt-md">
                Complete the design brief below. Once submitted, it will compile your specifications and start a WhatsApp conversation with our studio styling head.
              </p>
              <div className="studio-form-notes mt-xl">
                <div className="note-item">
                  <strong>Consultation Fee:</strong> Complimentary for initial sketches.
                </div>
                <div className="note-item mt-sm">
                  <strong>Timeline:</strong> Custom outfits require 4 to 8 weeks depending on embroidery complexity.
                </div>
                <div className="note-item mt-sm">
                  <strong>Global Shipping:</strong> Secured luxury shipping worldwide with insured tracking.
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
                    placeholder="e.g. +91 98765 43210"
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
