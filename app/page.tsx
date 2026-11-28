"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const imageUrl = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const menuItems = [
  {
    name: "Burrata & Heirloom Tomato",
    category: "Starters",
    description: "Stone fruit, basil oil, grilled sourdough",
    price: "$18",
    image: "photo-1608039829572-78524f79c4c7",
  },
  {
    name: "Hand-cut Beef Tartare",
    category: "Starters",
    description: "Caper, smoked egg yolk, crisp potato",
    price: "$22",
    image: "photo-1547592180-85f173990554",
  },
  {
    name: "Butter-poached Halibut",
    category: "Main Courses",
    description: "Spring pea, lemon beurre blanc, dill",
    price: "$39",
    image: "photo-1519708227418-c8fd9a32b7a2",
  },
  {
    name: "Dry-aged Ribeye",
    category: "Main Courses",
    description: "Shallot jus, pommes anna, watercress",
    price: "$58",
    image: "photo-1544025162-d76694265947",
  },
  {
    name: "Vanilla Bean Mille-feuille",
    category: "Desserts",
    description: "Caramelised pastry, seasonal berries",
    price: "$16",
    image: "photo-1488477181946-6428a0291777",
  },
  {
    name: "Dark Chocolate Crémeux",
    category: "Desserts",
    description: "Olive oil, sea salt, hazelnut praline",
    price: "$15",
    image: "photo-1551024506-0bccd828d307",
  },
  {
    name: "Élan 75",
    category: "Drinks",
    description: "Gin, elderflower, lemon, brut champagne",
    price: "$19",
    image: "photo-1514362545857-3bc16c4c7d1b",
  },
  {
    name: "Blood Orange Spritz",
    category: "Drinks",
    description: "Bitter orange, rosemary, sparkling wine",
    price: "$17",
    image: "photo-1544145945-f90425340c7e",
  },
];

const categories = ["All", "Starters", "Main Courses", "Desserts", "Drinks"];
const navigation = [
  ["Home", "#home"],
  ["Our Story", "#story"],
  ["Menu", "#menu"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const visibleItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  function handleReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = formData.get("name");
    setConfirmation(
      `Thank you${typeof name === "string" && name ? `, ${name}` : ""}. Your request is ready. This demo doesn't send bookings to the restaurant.`,
    );
    form.reset();
  }

  return (
    <main>
      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          aria-label="Maison Élan, home"
          onClick={() => setMenuOpen(false)}
        >
          <span>Maison Élan</span>
          <span className="wordmark-caption">A TABLE FOR THE SENSES</span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="button button-dark nav-reserve"
            href="#reserve"
            onClick={() => setMenuOpen(false)}
          >
            Reserve a Table <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <Image
          className="hero-image"
          src={imageUrl("photo-1414235077428-338989a2e8c0", 2200)}
          alt="An intimate candlelit dinner table set in an elegant restaurant"
          fill
          priority
          unoptimized
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow eyebrow-light">A little Paris, a little elsewhere</p>
          <h1 id="hero-title">
            An Experience
            <br />
            Beyond <em>Dining.</em>
          </h1>
          <p className="hero-copy">
            Thoughtful cooking, generous pours, and the kind of evening that
            stays with you.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#menu">
              Explore Our Menu <ArrowIcon />
            </a>
            <a className="text-link text-link-light" href="#reserve">
              Reserve a table <ArrowIcon diagonal />
            </a>
          </div>
        </div>
        <div className="hero-note">
          <span>48°51&apos; N&nbsp; 2°21&apos; E</span>
          <span>AN EVENING AT ÉLAN</span>
        </div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to our story">
          <span />
        </a>
      </section>

      <section className="story section-pad" id="story">
        <div className="story-image-wrap">
          <Image
            src={imageUrl("photo-1414235077428-338989a2e8c0", 1200)}
            alt="Warmly lit dining room with set tables ready for an evening service"
            fill
            unoptimized
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <div className="image-stamp">
            <span>EST.</span>
            <strong>MMXIX</strong>
            <span>WITH LOVE</span>
          </div>
        </div>
        <div className="story-copy">
          <p className="eyebrow">The Maison Élan philosophy</p>
          <h2>Where Taste<br />Meets <em>Art.</em></h2>
          <p className="body-copy">
            We believe a remarkable meal is never just about what&apos;s on the
            plate. It&apos;s the glow of the room, the ease of good company, and
            ingredients treated with the respect they deserve.
          </p>
          <p className="body-copy">
            Rooted in French tradition and guided by the seasons, our kitchen
            makes space for the unexpected — and always one more at the table.
          </p>
          <a className="text-link" href="#experience">
            Discover our story <ArrowIcon diagonal />
          </a>
          <span className="story-signature">À bientôt,</span>
          <span className="signature-name">The Élan family</span>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Made for lingering</p>
            <h2>A taste of <em>Élan.</em></h2>
          </div>
          <p className="section-intro">
            A menu that follows the seasons, finds joy in the details, and
            always leaves room for dessert.
          </p>
        </div>
        <div className="menu-filters" role="group" aria-label="Filter menu by category">
          {categories.map((category) => (
            <button
              className={activeCategory === category ? "filter-active" : ""}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="menu-grid" aria-live="polite">
          {visibleItems.map((item) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-card-image">
                <Image
                  src={imageUrl(item.image, 800)}
                  alt={`${item.name}, prepared at Maison Élan`}
                  fill
                  unoptimized
                  sizes="(max-width: 600px) 100vw, (max-width: 950px) 50vw, 25vw"
                />
              </div>
              <div className="menu-card-details">
                <div>
                  <p className="menu-category">{item.category}</p>
                  <h3>{item.name}</h3>
                  <p className="menu-description">{item.description}</p>
                </div>
                <span className="menu-price">{item.price}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="menu-footnote">
          Our menu changes with the seasons. Please let us know about any
          dietary requirements when you reserve.
        </p>
      </section>

      <section className="experience" id="experience">
        <div className="experience-image">
          <Image
            src={imageUrl("photo-1544025162-d76694265947", 1500)}
            alt="Chef's signature dry-aged steak with seasonal accompaniments"
            fill
            unoptimized
            sizes="(max-width: 760px) 100vw, 55vw"
          />
          <span className="image-index">01 / THE CHEF&apos;S TABLE</span>
        </div>
        <div className="experience-copy">
          <p className="eyebrow eyebrow-light">A little something special</p>
          <h2>The Chef&apos;s<br /><em>Table.</em></h2>
          <p>
            A beautiful cut, patiently dry-aged for thirty days and finished
            over open flame. Served with pomme anna, garden herbs, and the
            moment&apos;s best from our market.
          </p>
          <div className="experience-meta">
            <span>FOR TWO TO SHARE</span>
            <span>$96</span>
          </div>
          <a className="button button-outline-light" href="#reserve">
            Make an evening of it <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <div className="section-heading gallery-heading">
          <div>
            <p className="eyebrow">A glimpse inside</p>
            <h2>Gathered <em>moments.</em></h2>
          </div>
          <a
            className="text-link"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            Follow along <ArrowIcon diagonal />
          </a>
        </div>
        <div className="gallery-grid">
          <figure className="gallery-item gallery-tall">
            <Image
              src={imageUrl("photo-1414235077428-338989a2e8c0", 1000)}
              alt="A warmly lit table set for a special dinner"
              fill
              unoptimized
              sizes="(max-width: 760px) 50vw, 32vw"
            />
            <figcaption>Evenings at Élan</figcaption>
          </figure>
          <figure className="gallery-item gallery-wide">
            <Image
              src={imageUrl("photo-1517248135467-4c7edcad34c4", 1000)}
              alt="The welcoming interior of a neighborhood restaurant"
              fill
              unoptimized
              sizes="(max-width: 760px) 50vw, 32vw"
            />
            <figcaption>Our little corner</figcaption>
          </figure>
          <figure className="gallery-item">
            <Image
              src={imageUrl("photo-1547592180-85f173990554", 900)}
              alt="A colorful seasonal dish plated with fresh herbs"
              fill
              unoptimized
              sizes="(max-width: 760px) 50vw, 32vw"
            />
            <figcaption>From the market</figcaption>
          </figure>
          <figure className="gallery-item">
            <Image
              src={imageUrl("photo-1504674900247-0877df9cc836", 900)}
              alt="A freshly prepared plate made for sharing"
              fill
              unoptimized
              sizes="(max-width: 760px) 50vw, 32vw"
            />
            <figcaption>Made with care</figcaption>
          </figure>
          <figure className="gallery-item gallery-wide gallery-last">
            <Image
              src={imageUrl("photo-1514933651103-005eec06c04b", 1000)}
              alt="Candlelit restaurant interior prepared for evening service"
              fill
              unoptimized
              sizes="(max-width: 760px) 50vw, 32vw"
            />
            <figcaption>Stay a little longer</figcaption>
          </figure>
        </div>
      </section>

      <section className="reservation section-pad" id="reserve">
        <div className="reservation-copy">
          <p className="eyebrow">There&apos;s a place for you</p>
          <h2>Come as you are.<br />Leave a little <em>happier.</em></h2>
          <p className="body-copy">
            For a long lunch, a first date, or no reason at all. We&apos;ll save
            you a seat.
          </p>
          <div className="reservation-note">
            <span className="note-star">✳</span>
            <p>
              For parties of seven or more, please call us and we&apos;ll make
              something special.
            </p>
          </div>
        </div>
        <form className="reservation-form" onSubmit={handleReservation}>
          <div className="form-heading">
            <h3>Find your table</h3>
            <span>All fields marked * are required</span>
          </div>
          <div className="form-grid">
            <label>
              Full name *
              <input autoComplete="name" name="name" placeholder="Your name" required />
            </label>
            <label>
              Email address *
              <input
                autoComplete="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Phone number *
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                required
              />
            </label>
            <label>
              Date *
              <input name="date" type="date" required />
            </label>
            <label>
              Time *
              <select name="time" defaultValue="" required>
                <option value="" disabled>Select a time</option>
                <option>5:30 pm</option>
                <option>6:00 pm</option>
                <option>6:30 pm</option>
                <option>7:00 pm</option>
                <option>7:30 pm</option>
                <option>8:00 pm</option>
                <option>8:30 pm</option>
              </select>
            </label>
            <label>
              Guests *
              <select name="guests" defaultValue="2" required>
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4 guests</option>
                <option value="5">5 guests</option>
                <option value="6">6 guests</option>
              </select>
            </label>
            <label className="form-full">
              A note for our team
              <textarea
                name="requests"
                rows={3}
                placeholder="Dietary needs, a special occasion, or anything else we should know..."
              />
            </label>
          </div>
          <button className="button button-dark form-submit" type="submit">
            Request a table <ArrowIcon />
          </button>
          {confirmation && (
            <p className="form-confirmation" role="status">
              {confirmation}
            </p>
          )}
          <p className="form-disclaimer">
            This is a sample form. Your details aren&apos;t sent or stored.
          </p>
        </form>
      </section>

      <section className="testimonials section-pad" aria-labelledby="guest-title">
        <div className="testimonial-heading">
          <p className="eyebrow eyebrow-light">Kind words from our guests</p>
          <h2 id="guest-title">The best part is<br />sharing <em>the table.</em></h2>
        </div>
        <div className="testimonial-grid">
          <article className="testimonial-card">
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>
              “The sort of place where the evening slips away and you suddenly
              realise you&apos;ve been talking for three hours. Just lovely.”
            </blockquote>
            <p>— Camille R. <span>· A regular since 2021</span></p>
          </article>
          <article className="testimonial-card">
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>
              “Every detail felt considered without ever feeling fussy. The
              halibut was extraordinary, and so was the welcome.”
            </blockquote>
            <p>— James &amp; Sophie <span>· Visited in October</span></p>
          </article>
          <article className="testimonial-card">
            <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote>
              “We came for an anniversary and left already planning our next
              visit. Ask for the chocolate crémeux. Trust me.”
            </blockquote>
            <p>— Alex M. <span>· Celebrated with us</span></p>
          </article>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-wordmark" href="#home">Maison Élan</a>
            <p>Good food. Good company.<br />A little more time together.</p>
            <a className="footer-social" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram <ArrowIcon diagonal />
            </a>
          </div>
          <div className="footer-column">
            <h3>Find us</h3>
            <address>
              18 Rue des Fleurs<br />
              Willowmere, NY 10018<br />
              <span>Fictional sample address</span>
            </address>
            <a href="tel:+15550140189">+1 (555) 014-0189</a>
            <a href="mailto:hello@maisonelan.example">hello@maisonelan.example</a>
          </div>
          <div className="footer-column">
            <h3>Come by</h3>
            <p>Tuesday – Thursday<br />5:30 pm – 10:00 pm</p>
            <p>Friday – Sunday<br />5:00 pm – 11:00 pm</p>
            <p>Monday · Taking a little rest</p>
          </div>
          <div className="footer-column footer-links">
            <h3>Explore</h3>
            {navigation.slice(1).map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <a href="#reserve">Reserve a table</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Maison Élan. Made for the love of gathering.</span>
          <span>AN EVENING, WELL SPENT.</span>
        </div>
      </footer>
    </main>
  );
}
