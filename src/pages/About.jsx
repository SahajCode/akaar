import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { siteTexts } from '../data/products';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Editorial Hero */}
      <div className="editorial-hero zari-trim" style={{ backgroundImage: `url(${siteTexts.about.heroImage || '/about-artisan.png'})` }}>
        <div className="editorial-hero__overlay" />
        <div className="editorial-hero__content container">
          <span className="label">The Studio Persona</span>
          <h1 className="heading-xl">About AKAAR</h1>
          <p className="body-lg">
            आकार — <em>Shape. Form. Identity.</em> We co-create wearable art, bridging Indian heritage with contemporary self-reliance.
          </p>
        </div>
      </div>

      {/* SECTION 1: THE FOUNDER'S GENESIS */}
      <section className="section container about-story-section authentic-texture">
        <div className="about-section-grid">
          <div className="about-section-text">
            <span className="label">Chapter 01</span>
            <h2 className="heading-lg mt-sm">{siteTexts.about.storyTitle}</h2>
            <div className="motif-divider">✦ ❦ ✦</div>
            <p className="body-lg" style={{fontWeight: '500', color: 'var(--maroon)'}}>
              {siteTexts.about.storySubtitle}
            </p>
            <div className="mt-md">
              {siteTexts.about.storyBio.split('\n\n').map((para, idx) => (
                <p key={idx} className="body-lg mt-md">{para}</p>
              ))}
            </div>
          </div>
          <div className="about-section-img-wrap gold-double-border">
            <img src={siteTexts.about.storyImage || '/product-lehenga.png'} alt={`${siteTexts.about.founderName} designer sketches`} className="about-section-img" />
          </div>
        </div>
      </section>

      {/* SECTION 2: PATH OF PERSISTENCE */}
      <section className="section about-philosophy-section">
        <div className="container">
          <div className="about-section-grid about-section-grid--reverse">
            <div className="about-section-text">
              <span className="label">Chapter 02</span>
              <h2 className="heading-lg mt-sm">{siteTexts.about.philosophyTitle}</h2>
              <div className="motif-divider">✦ ❦ ✦</div>
              <p className="body-lg">
                {siteTexts.about.philosophyDesc}
              </p>
            </div>
            <div className="about-section-img-wrap gold-double-border">
              <img src={siteTexts.about.philosophyImage || '/collection-emerald.png'} alt="AKAAR design philosophy" className="about-section-img" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CRAFTSMANSHIP & WEAVES */}
      <section className="section container about-craft-section authentic-texture">
        <div className="about-section-grid">
          <div className="about-section-text">
            <span className="label">Chapter 03</span>
            <h2 className="heading-lg mt-sm">{siteTexts.about.craftsmanshipTitle}</h2>
            <div className="motif-divider">✦ ❦ ✦</div>
            <p className="body-lg">
              {siteTexts.about.craftsmanshipDesc}
            </p>
          </div>
          <div className="about-section-img-wrap gold-double-border">
            <img src={siteTexts.about.craftsmanshipImage || '/about-artisan.png'} alt="Karigar at work" className="about-section-img" />
          </div>
        </div>
      </section>

      {/* SECTION 4: TOLLYWOOD & MILESTONES */}
      <section className="section about-celeb-section">
        <div className="container text-center">
          <span className="label">Chapter 04</span>
          <h2 className="heading-lg mt-sm">Tollywood & Design Milestones</h2>
          <div className="motif-divider">✦ ❦ ✦</div>
          <p className="body-lg max-w-600">
            From styling screens to lecture halls, Ankita's creative direction has earned national and international recognition.
          </p>
          <div className="celeb-badges-grid mt-xl">
            {[
              { title: siteTexts.about.milestone1Title || 'Tollywood & Ads (2022-2023)', desc: siteTexts.about.milestone1Desc || 'Worked on Tollywood projects and advertisement shoots, gaining valuable experience in styling, creative direction, and designer fashion.' },
              { title: siteTexts.about.milestone2Title || 'International Shipments', desc: siteTexts.about.milestone2Desc || 'Expanding internationally with overseas shipping and growing global recognition for her premium outfits and heritage jewellery.' },
              { title: siteTexts.about.milestone3Title || 'IIT Hyderabad (2025)', desc: siteTexts.about.milestone3Desc || 'Invited as a Guest Lecturer at IIT Hyderabad — a proud milestone reflecting her journey from a small village dreamer to a recognized designer.' }
            ].map((b, i) => (
              <div key={i} className="celeb-badge-card gold-double-border">
                <div className="celeb-badge-card__icon"><Sparkles size={20} /></div>
                <h3 className="heading-xs mt-sm" style={{color: 'var(--maroon)'}}>{b.title}</h3>
                <p className="body-sm mt-xs">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: THE AKAAR EXPERIENCE */}
      <section className="section container about-experience-section authentic-texture">
        <div className="about-section-grid about-section-grid--reverse">
          <div className="about-section-text">
            <span className="label">Chapter 05</span>
            <h2 className="heading-lg mt-sm">{siteTexts.about.founderName}'s World</h2>
            <div className="motif-divider">✦ ❦ ✦</div>
            <p className="body-lg">
              AKAAR is not simply a boutique or designer studio. It is {siteTexts.about.founderName}’s world — shaped through emotion, culture, art, and timeless design. And this is only the beginning.
            </p>
            <p className="body-lg mt-md">
              Whether you choose from our online drops or book a bespoke couture order, our pattern makers and {siteTexts.about.founderName} consult with you directly to ensure that your outfit feels like an extension of your own form.
            </p>
            <div className="mt-xl">
              <Link to="/custom-studio" className="btn btn-gold btn-lg">
                Book Bespoke Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="about-section-img-wrap gold-double-border">
            <img src={siteTexts.about.experienceImage || '/collection-festive.png'} alt="Akaar client styling consultation" className="about-section-img" />
          </div>
        </div>
      </section>
    </div>
  );
}
