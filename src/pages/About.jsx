import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart, Scissors, ShieldAlert, Award } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      {/* Editorial Hero */}
      <div className="editorial-hero" style={{ backgroundImage: `url('/about-artisan.png')` }}>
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
      <section className="section container about-story-section">
        <div className="about-section-grid">
          <div className="about-section-text">
            <span className="label">Chapter 01</span>
            <h2 className="heading-lg mt-sm">The Spark in Adilabad</h2>
            <div className="ornament mt-md mb-md"><div className="ornament-diamond" /></div>
            <p className="body-lg">
              AKAAR was never created as just a fashion label. It was born from emotion, identity, and the dream of expressing feelings through art and design.
            </p>
            <p className="body-lg mt-md">
              Founded by <strong>Ankita Sarkar</strong>, a Bengali girl from a small village in Adilabad, AKAAR reflects a journey filled with passion, courage, and persistence. From a very young age, Ankita saw fashion as more than clothing — it was a form of storytelling. While studying in 9th class, she discovered her love for art, colors, fabrics, and design. Fashion became the language through which she could express emotions that words could not fully capture.
            </p>
          </div>
          <div className="about-section-img-wrap">
            <img src="/product-lehenga.png" alt="Ankita Sarkar early sketches" className="about-section-img" />
          </div>
        </div>
      </section>

      {/* SECTION 2: PATH OF PERSISTENCE */}
      <section className="section about-philosophy-section">
        <div className="container">
          <div className="about-section-grid about-section-grid--reverse">
            <div className="about-section-text">
              <span className="label">Chapter 02</span>
              <h2 className="heading-lg mt-sm">Path of Persistence</h2>
              <div className="ornament mt-md mb-md"><div className="ornament-diamond" /></div>
              <p className="body-lg">
                With dreams far bigger than her surroundings, she moved to Hyderabad to pursue her vision of becoming a designer and building something meaningful of her own. The path was not easy. To continue funding her passion and keep her dream alive, she worked in different places while constantly learning, creating, and growing.
              </p>
              <p className="body-lg mt-md">
                Through every phase of the journey, her sister stood beside her as one of her biggest sources of support and strength. Slowly, that dream began transforming into AKAAR. Every AKAAR design carries a piece of that story: the struggle, the ambition, the emotions, and the belief that art has the power to connect people.
              </p>
            </div>
            <div className="about-section-img-wrap">
              <img src="/collection-emerald.png" alt="AKAAR design philosophy" className="about-section-img" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CRAFTSMANSHIP & WEAVES */}
      <section className="section container about-craft-section">
        <div className="about-section-grid">
          <div className="about-section-text">
            <span className="label">Chapter 03</span>
            <h2 className="heading-lg mt-sm">Craftsmanship & Heritage</h2>
            <div className="ornament mt-md mb-md"><div className="ornament-diamond" /></div>
            <p className="body-lg">
              Every fold and thread in an AKAAR outfit is checked by our master karigars. Ankita directly collaborates with master weavers in Banaras and zardozi embroiderers in Lucknow, ensuring fair wages and keeping ancient heritage alive in every thread.
            </p>
            <p className="body-lg mt-md">
              Our hand embroideries — including grand Zardozi, intricate Gota Patti, and delicate Phulkari — take anywhere from 60 to 180 hours of meticulous hand-stitching per outfit. For our jewellery, our Jaipur artisans plate copper in 22k champagne gold, hand-setting raw uncut polki stones and pearls.
            </p>
          </div>
          <div className="about-section-img-wrap">
            <img src="/about-artisan.png" alt="Karigar at work" className="about-section-img" />
          </div>
        </div>
      </section>

      {/* SECTION 4: TOLLYWOOD & MILESTONES */}
      <section className="section about-celeb-section">
        <div className="container text-center">
          <span className="label">Chapter 04</span>
          <h2 className="heading-lg mt-sm">Tollywood & Design Milestones</h2>
          <div className="ornament mt-md mb-md"><div className="ornament-diamond" /></div>
          <p className="body-lg max-w-600">
            From styling screens to lecture halls, Ankita's creative direction has earned national and international recognition.
          </p>
          <div className="celeb-badges-grid mt-xl">
            {[
              { title: 'Tollywood & Ads (2022-2023)', desc: 'Worked on Tollywood projects and advertisement shoots, gaining valuable experience in styling, creative direction, and designer fashion.' },
              { title: 'International Shipments', desc: 'Expanding internationally with overseas shipping and growing global recognition for her premium outfits and heritage jewellery.' },
              { title: 'IIT Hyderabad (2025)', desc: 'Invited as a Guest Lecturer at IIT Hyderabad — a proud milestone reflecting her journey from a small village dreamer to a recognized designer.' }
            ].map((b, i) => (
              <div key={i} className="celeb-badge-card">
                <div className="celeb-badge-card__icon"><Sparkles size={20} /></div>
                <h3 className="heading-xs mt-sm">{b.title}</h3>
                <p className="body-sm mt-xs">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: THE AKAAR EXPERIENCE */}
      <section className="section container about-experience-section">
        <div className="about-section-grid about-section-grid--reverse">
          <div className="about-section-text">
            <span className="label">Chapter 05</span>
            <h2 className="heading-lg mt-sm">Ankita's World</h2>
            <div className="ornament mt-md mb-md"><div className="ornament-diamond" /></div>
            <p className="body-lg">
              AKAAR is not simply a boutique or designer studio. It is Ankita’s world — shaped through emotion, culture, art, and timeless design. And this is only the beginning.
            </p>
            <p className="body-lg mt-md">
              Whether you choose from our online drops or book a bespoke couture order, our pattern makers and Ankita consult with you directly to ensure that your outfit feels like an extension of your own form.
            </p>
            <div className="mt-xl">
              <Link to="/custom-studio" className="btn btn-gold btn-lg">
                Book Bespoke Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="about-section-img-wrap">
            <img src="/collection-festive.png" alt="Akaar client styling consultation" className="about-section-img" />
          </div>
        </div>
      </section>
    </div>
  );
}
