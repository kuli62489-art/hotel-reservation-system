import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────
const ROOMS = [
  {
    id: 1, name: "Celestial Suite", category: "Suite",
    price: 850, rating: 5, size: 95,
    amenities: ["Ocean View", "Private Pool", "Butler", "Jacuzzi", "Bar"],
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    desc: "An ethereal sanctuary perched above the clouds, offering panoramic ocean vistas and bespoke butler service.",
    maxGuests: 4,
  },
  {
    id: 2, name: "Royal Penthouse", category: "Penthouse",
    price: 1200, rating: 5, size: 140,
    amenities: ["City View", "Private Terrace", "Butler", "Jacuzzi", "Bar", "Gym"],
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    desc: "The crown jewel of our collection — an entire floor of refined luxury with a wraparound terrace.",
    maxGuests: 6,
  },
  {
    id: 3, name: "Garden Deluxe", category: "Deluxe",
    price: 380, rating: 4, size: 55,
    amenities: ["Garden View", "Balcony", "Minibar"],
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    desc: "A serene retreat opening onto manicured gardens, blending botanical beauty with modern comfort.",
    maxGuests: 2,
  },
  {
    id: 4, name: "Ocean Premier", category: "Premier",
    price: 520, rating: 4, size: 70,
    amenities: ["Ocean View", "Balcony", "Minibar", "Jacuzzi"],
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    desc: "Wake to the sound of waves and the first light of dawn breaking across the infinite horizon.",
    maxGuests: 3,
  },
  {
    id: 5, name: "Classic Elegance", category: "Classic",
    price: 220, rating: 3, size: 38,
    amenities: ["City View", "Minibar"],
    img: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=80",
    desc: "Timeless design meets contemporary comfort in our thoughtfully appointed classic rooms.",
    maxGuests: 2,
  },
  {
    id: 6, name: "Heritage Duplex", category: "Suite",
    price: 690, rating: 5, size: 110,
    amenities: ["City View", "Private Terrace", "Butler", "Bar", "Fireplace"],
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    desc: "A two-storey haven of old-world grandeur with a dramatic spiral staircase and baronial fireplace.",
    maxGuests: 4,
  },
];

const AMENITY_ICONS = {
  "Ocean View": "🌊", "City View": "🏙️", "Garden View": "🌿",
  "Private Pool": "🏊", "Jacuzzi": "🛁", "Butler": "🎩",
  "Bar": "🍾", "Balcony": "🌅", "Terrace": "🌇",
  "Private Terrace": "☀️", "Minibar": "🥂", "Gym": "💪",
  "Fireplace": "🔥",
};

const STAR = "★";

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C96A;
    --gold-pale: #F5E6C0;
    --gold-dim: rgba(201,168,76,0.15);
    --black: #0A0A0A;
    --dark: #111111;
    --dark2: #1A1A1A;
    --dark3: #242424;
    --glass: rgba(255,255,255,0.04);
    --glass-border: rgba(201,168,76,0.2);
    --white: #FAFAF7;
    --muted: rgba(250,250,247,0.5);
    --radius: 16px;
    --shadow: 0 24px 60px rgba(0,0,0,0.6);
    --shadow-gold: 0 8px 32px rgba(201,168,76,0.25);
    --font-display: 'Playfair Display', Georgia, serif;
    --font-body: 'Cormorant Garamond', Georgia, serif;
    --font-ui: 'Jost', sans-serif;
    --nav-h: 80px;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--white);
    font-family: var(--font-ui);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 999;
    height: var(--nav-h);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px;
    background: rgba(10,10,10,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--glass-border);
    transition: all 0.3s ease;
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--gold);
    cursor: pointer;
    letter-spacing: 0.04em;
  }
  .nav-logo span { font-style: italic; color: var(--white); }
  .nav-links { display: flex; gap: 36px; align-items: center; }
  .nav-link {
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    cursor: pointer;
    transition: color 0.2s;
    background: none; border: none; padding: 0;
  }
  .nav-link:hover, .nav-link.active { color: var(--gold); }
  .nav-cta {
    background: transparent;
    border: 1px solid var(--gold);
    color: var(--gold);
    padding: 10px 24px;
    border-radius: 4px;
    font-family: var(--font-ui);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s;
  }
  .nav-cta:hover { background: var(--gold); color: var(--black); }

  /* ── PAGE WRAPPER ── */
  .page { min-height: 100vh; padding-top: var(--nav-h); }

  /* ── HERO ── */
  .hero {
    position: relative;
    height: 100vh;
    min-height: 700px;
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    overflow: hidden;
    padding-top: 0;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-image: url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=85');
    background-size: cover;
    background-position: center;
    transform: scale(1.05);
    animation: heroZoom 20s ease-in-out infinite alternate;
  }
  @keyframes heroZoom {
    from { transform: scale(1.05); }
    to { transform: scale(1.12); }
  }
  .hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(
      180deg,
      rgba(10,10,10,0.3) 0%,
      rgba(10,10,10,0.55) 50%,
      rgba(10,10,10,0.9) 100%
    );
  }
  .hero-content {
    position: relative; z-index: 2;
    text-align: center;
    padding: 0 24px;
    animation: fadeUp 1s ease both;
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(30px); }
    to { opacity:1; transform:translateY(0); }
  }
  .hero-eyebrow {
    font-family: var(--font-ui);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 20px;
    animation: fadeUp 1s 0.1s ease both;
  }
  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(3rem, 8vw, 6.5rem);
    font-weight: 700;
    line-height: 1.0;
    color: var(--white);
    margin-bottom: 24px;
    animation: fadeUp 1s 0.2s ease both;
  }
  .hero-title em { color: var(--gold); font-style: italic; }
  .hero-sub {
    font-family: var(--font-body);
    font-size: clamp(1.1rem, 2vw, 1.4rem);
    font-weight: 300;
    color: rgba(250,250,247,0.75);
    max-width: 540px;
    margin: 0 auto 48px;
    animation: fadeUp 1s 0.3s ease both;
  }

  /* ── SEARCH BAR ── */
  .search-glass {
    position: relative; z-index: 2;
    background: rgba(10,10,10,0.75);
    backdrop-filter: blur(24px);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    padding: 28px 32px;
    width: 100%;
    max-width: 900px;
    margin: 0 auto;
    animation: fadeUp 1s 0.4s ease both;
    box-shadow: var(--shadow);
  }
  .search-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    gap: 16px;
    align-items: end;
  }
  .search-field { display: flex; flex-direction: column; gap: 6px; }
  .search-label {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .search-input {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(201,168,76,0.25);
    border-radius: 8px;
    color: var(--white);
    font-family: var(--font-ui);
    font-size: 0.95rem;
    padding: 13px 16px;
    transition: border-color 0.2s;
    width: 100%;
    outline: none;
  }
  .search-input:focus { border-color: var(--gold); }
  .search-input::placeholder { color: var(--muted); }
  .search-input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(1) sepia(1) saturate(2) hue-rotate(0deg); opacity: 0.6; cursor: pointer; }
  .search-btn {
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    border: none;
    border-radius: 8px;
    color: var(--black);
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 14px 28px;
    cursor: pointer;
    transition: all 0.25s;
    white-space: nowrap;
    box-shadow: 0 4px 20px rgba(201,168,76,0.3);
  }
  .search-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,168,76,0.45); }

  /* ── DIVIDER ── */
  .gold-divider {
    display: flex; align-items: center; gap: 16px;
    margin: 0 auto 16px;
    max-width: 200px;
  }
  .gold-divider::before, .gold-divider::after {
    content: ''; flex: 1; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold));
  }
  .gold-divider::after { background: linear-gradient(90deg, var(--gold), transparent); }
  .gold-divider-dot { width: 6px; height: 6px; background: var(--gold); border-radius: 50%; }

  /* ── SECTION COMMON ── */
  .section { padding: 100px 48px; }
  .section-eyebrow {
    text-align: center;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 16px;
  }
  .section-title {
    text-align: center;
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 600;
    color: var(--white);
    margin-bottom: 16px;
  }
  .section-sub {
    text-align: center;
    font-family: var(--font-body);
    font-size: 1.15rem;
    color: var(--muted);
    max-width: 540px;
    margin: 0 auto 64px;
    font-weight: 300;
  }

  /* ── FEATURES ── */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
    max-width: 1200px;
    margin: 0 auto;
  }
  .feature-card {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    padding: 40px 32px;
    text-align: center;
    transition: all 0.3s ease;
    cursor: default;
  }
  .feature-card:hover {
    background: var(--gold-dim);
    border-color: var(--gold);
    transform: translateY(-6px);
    box-shadow: var(--shadow-gold);
  }
  .feature-icon { font-size: 2.4rem; margin-bottom: 20px; display: block; }
  .feature-title {
    font-family: var(--font-display);
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--white);
    margin-bottom: 12px;
  }
  .feature-desc { font-family: var(--font-body); color: var(--muted); font-size: 1rem; font-weight: 300; line-height: 1.7; }

  /* ── ROOMS PAGE ── */
  .rooms-page { background: var(--dark); }
  .rooms-header {
    background: linear-gradient(180deg, var(--black), var(--dark));
    padding: 80px 48px 60px;
    text-align: center;
  }
  .rooms-hero-img {
    position: relative;
    height: 360px;
    overflow: hidden;
    margin-bottom: 0;
  }
  .rooms-hero-img img {
    width: 100%; height: 100%; object-fit: cover;
    filter: brightness(0.45);
  }
  .rooms-hero-overlay {
    position: absolute; inset: 0;
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    background: linear-gradient(0deg, var(--dark) 0%, transparent 60%);
  }

  /* ── FILTER BAR ── */
  .filter-bar {
    position: sticky; top: var(--nav-h); z-index: 90;
    background: rgba(17,17,17,0.95);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--glass-border);
    padding: 16px 48px;
    display: flex; flex-wrap: wrap; gap: 16px; align-items: center;
  }
  .filter-label {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-right: 8px;
  }
  .filter-chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: 100px;
    color: var(--muted);
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 500;
    padding: 7px 16px;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }
  .chip:hover { border-color: var(--gold); color: var(--gold); }
  .chip.active { background: var(--gold-dim); border-color: var(--gold); color: var(--gold); }
  .filter-select {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: 8px;
    color: var(--white);
    font-family: var(--font-ui);
    font-size: 0.82rem;
    padding: 8px 14px;
    cursor: pointer;
    outline: none;
    transition: border-color 0.2s;
  }
  .filter-select:focus { border-color: var(--gold); }
  .filter-select option { background: var(--dark2); }

  /* ── ROOMS GRID ── */
  .rooms-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 28px;
    padding: 48px;
    max-width: 1400px;
    margin: 0 auto;
  }
  .room-card {
    background: var(--dark2);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius);
    overflow: hidden;
    transition: all 0.35s ease;
    cursor: pointer;
    animation: fadeUp 0.5s ease both;
  }
  .room-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 32px 64px rgba(0,0,0,0.7), 0 0 0 1px var(--gold);
  }
  .room-img { position: relative; height: 240px; overflow: hidden; }
  .room-img img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.6s ease;
  }
  .room-card:hover .room-img img { transform: scale(1.06); }
  .room-badge {
    position: absolute; top: 16px; left: 16px;
    background: rgba(10,10,10,0.85);
    backdrop-filter: blur(8px);
    border: 1px solid var(--gold);
    border-radius: 100px;
    color: var(--gold);
    font-family: var(--font-ui);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 5px 12px;
  }
  .room-price-tag {
    position: absolute; bottom: 16px; right: 16px;
    background: var(--gold);
    border-radius: 8px;
    color: var(--black);
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    padding: 6px 12px;
  }
  .room-body { padding: 24px; }
  .room-rating { color: var(--gold); font-size: 0.88rem; margin-bottom: 8px; letter-spacing: 0.05em; }
  .room-rating span { color: var(--muted); font-size: 0.75rem; margin-left: 4px; }
  .room-name {
    font-family: var(--font-display);
    font-size: 1.4rem;
    font-weight: 600;
    color: var(--white);
    margin-bottom: 10px;
  }
  .room-desc { font-family: var(--font-body); color: var(--muted); font-size: 0.98rem; font-weight: 300; line-height: 1.65; margin-bottom: 16px; }
  .room-amenities { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 20px; }
  .amenity-tag {
    background: var(--glass);
    border: 1px solid rgba(201,168,76,0.15);
    border-radius: 6px;
    color: var(--muted);
    font-size: 0.72rem;
    padding: 4px 10px;
    font-family: var(--font-ui);
  }
  .room-footer { display: flex; align-items: center; justify-content: space-between; }
  .room-size { font-size: 0.8rem; color: var(--muted); }
  .btn-book {
    background: transparent;
    border: 1px solid var(--gold);
    border-radius: 6px;
    color: var(--gold);
    font-family: var(--font-ui);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 10px 20px;
    cursor: pointer;
    transition: all 0.25s;
  }
  .btn-book:hover { background: var(--gold); color: var(--black); box-shadow: var(--shadow-gold); }

  /* ── BOOKING PAGE ── */
  .booking-page {
    background: var(--black);
    min-height: 100vh;
    padding: 80px 48px 80px;
  }
  .booking-container { max-width: 900px; margin: 0 auto; }

  /* ── STEPS ── */
  .steps-bar {
    display: flex; align-items: center; justify-content: center;
    gap: 0; margin-bottom: 60px;
  }
  .step-item { display: flex; align-items: center; }
  .step-circle {
    width: 44px; height: 44px;
    border-radius: 50%;
    border: 2px solid var(--glass-border);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-ui);
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--muted);
    transition: all 0.3s;
    position: relative;
  }
  .step-circle.active { border-color: var(--gold); color: var(--gold); background: var(--gold-dim); }
  .step-circle.done { border-color: var(--gold); background: var(--gold); color: var(--black); }
  .step-label {
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 8px;
    text-align: center;
    white-space: nowrap;
  }
  .step-label.active { color: var(--gold); }
  .step-wrapper { display: flex; flex-direction: column; align-items: center; }
  .step-line {
    width: 80px; height: 1px;
    background: var(--glass-border);
    margin-bottom: 28px;
    transition: background 0.3s;
  }
  .step-line.done { background: var(--gold); }

  /* ── FORM ── */
  .booking-panel {
    background: var(--dark2);
    border: 1px solid var(--glass-border);
    border-radius: 20px;
    padding: 48px;
    box-shadow: var(--shadow);
    animation: fadeUp 0.4s ease both;
  }
  .panel-title {
    font-family: var(--font-display);
    font-size: 1.9rem;
    font-weight: 600;
    color: var(--white);
    margin-bottom: 8px;
  }
  .panel-sub { font-family: var(--font-body); color: var(--muted); font-size: 1rem; font-weight: 300; margin-bottom: 40px; }

  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .form-group { display: flex; flex-direction: column; gap: 8px; }
  .form-group.full { grid-column: 1 / -1; }
  .form-label {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .form-input, .form-select, .form-textarea {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(201,168,76,0.2);
    border-radius: 10px;
    color: var(--white);
    font-family: var(--font-ui);
    font-size: 0.95rem;
    padding: 14px 16px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    width: 100%;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px var(--gold-dim);
  }
  .form-input.error { border-color: #E05A5A; }
  .form-input::placeholder { color: var(--muted); }
  .form-select option { background: var(--dark2); }
  .form-textarea { resize: vertical; min-height: 100px; font-family: var(--font-ui); }
  .form-error { color: #E07070; font-size: 0.75rem; font-family: var(--font-ui); }

  .radio-group { display: flex; gap: 16px; flex-wrap: wrap; }
  .radio-option {
    flex: 1; min-width: 120px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(201,168,76,0.2);
    border-radius: 10px;
    padding: 16px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex; gap: 12px; align-items: center;
  }
  .radio-option.selected { background: var(--gold-dim); border-color: var(--gold); }
  .radio-dot {
    width: 20px; height: 20px;
    border-radius: 50%;
    border: 2px solid var(--glass-border);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: border-color 0.2s;
  }
  .radio-option.selected .radio-dot { border-color: var(--gold); }
  .radio-dot-inner {
    width: 10px; height: 10px;
    border-radius: 50%; background: var(--gold);
    transform: scale(0); transition: transform 0.2s;
  }
  .radio-option.selected .radio-dot-inner { transform: scale(1); }
  .radio-text { font-size: 0.88rem; color: var(--white); }
  .radio-sub { font-size: 0.72rem; color: var(--muted); font-family: var(--font-body); }

  .form-nav { display: flex; justify-content: space-between; margin-top: 40px; gap: 16px; }
  .btn-prev {
    background: transparent; border: 1px solid var(--glass-border);
    border-radius: 8px; color: var(--muted);
    font-family: var(--font-ui); font-size: 0.8rem; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    padding: 14px 28px; cursor: pointer; transition: all 0.2s;
  }
  .btn-prev:hover { border-color: var(--muted); color: var(--white); }
  .btn-next {
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    border: none; border-radius: 8px; color: var(--black);
    font-family: var(--font-ui); font-size: 0.8rem; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase;
    padding: 14px 32px; cursor: pointer; transition: all 0.25s;
    box-shadow: 0 4px 20px rgba(201,168,76,0.3);
    flex: 0 0 auto;
  }
  .btn-next:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(201,168,76,0.5); }
  .btn-next:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  /* ── SUMMARY CARD ── */
  .summary-card {
    background: var(--glass);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 24px;
  }
  .summary-title {
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--gold);
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--glass-border);
  }
  .summary-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 8px 0;
    font-size: 0.9rem;
  }
  .summary-row span:first-child { color: var(--muted); }
  .summary-row span:last-child { color: var(--white); font-weight: 500; }
  .summary-total {
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 0 0;
    margin-top: 8px;
    border-top: 1px solid var(--glass-border);
  }
  .summary-total-label { font-family: var(--font-display); font-size: 1.1rem; font-weight: 600; color: var(--white); }
  .summary-total-amount { font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--gold); }

  /* ── CONFIRMATION ── */
  .confirm-wrap { text-align: center; padding: 40px 0; }
  .confirm-icon {
    width: 88px; height: 88px; border-radius: 50%;
    border: 2px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-size: 2.5rem; margin: 0 auto 32px;
    background: var(--gold-dim);
    animation: popIn 0.5s cubic-bezier(0.175,0.885,0.32,1.275) both;
  }
  @keyframes popIn {
    from { transform: scale(0); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  .confirm-title {
    font-family: var(--font-display);
    font-size: 2.2rem; font-weight: 700;
    color: var(--white); margin-bottom: 12px;
  }
  .confirm-sub { font-family: var(--font-body); font-size: 1.15rem; color: var(--muted); margin-bottom: 40px; font-weight: 300; }
  .confirm-ref {
    background: var(--gold-dim);
    border: 1px solid var(--gold);
    border-radius: 10px;
    padding: 16px 24px;
    display: inline-block;
    margin-bottom: 40px;
    font-family: var(--font-ui);
    font-size: 0.9rem;
    color: var(--gold);
    letter-spacing: 0.1em;
  }
  .confirm-ref strong { font-size: 1.4rem; display: block; color: var(--white); letter-spacing: 0.15em; }

  /* ── ROOM DETAIL MODAL ── */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 2000;
    background: rgba(0,0,0,0.88);
    backdrop-filter: blur(12px);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
    animation: fadeIn 0.25s ease;
  }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  .modal {
    background: var(--dark2);
    border: 1px solid var(--glass-border);
    border-radius: 20px;
    max-width: 760px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp { from { transform: translateY(40px); opacity:0; } to { transform: translateY(0); opacity:1; } }
  .modal-img { height: 300px; overflow: hidden; border-radius: 20px 20px 0 0; }
  .modal-img img { width: 100%; height: 100%; object-fit: cover; }
  .modal-body { padding: 36px; }
  .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
  .modal-close {
    background: var(--glass); border: 1px solid var(--glass-border);
    border-radius: 50%; width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--muted); font-size: 1.1rem;
    transition: all 0.2s; flex-shrink: 0;
  }
  .modal-close:hover { color: var(--white); border-color: var(--muted); }
  .modal-name { font-family: var(--font-display); font-size: 1.9rem; font-weight: 700; color: var(--white); }
  .modal-price { font-family: var(--font-display); font-size: 1.5rem; color: var(--gold); margin-top: 4px; }
  .modal-price span { font-size: 0.85rem; color: var(--muted); font-family: var(--font-ui); }
  .modal-desc { font-family: var(--font-body); color: var(--muted); font-size: 1.05rem; font-weight: 300; line-height: 1.75; margin: 20px 0 24px; }
  .modal-amenities-title { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 12px; }
  .modal-amenities { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px; }
  .modal-amenity { background: var(--glass); border: 1px solid var(--glass-border); border-radius: 8px; padding: 8px 14px; font-size: 0.85rem; color: var(--white); }

  /* ── TOAST ── */
  .toast {
    position: fixed; bottom: 32px; right: 32px; z-index: 9999;
    background: var(--dark3);
    border: 1px solid var(--gold);
    border-radius: 10px;
    padding: 16px 24px;
    font-family: var(--font-ui);
    font-size: 0.9rem;
    color: var(--white);
    box-shadow: var(--shadow-gold);
    animation: toastIn 0.3s ease, toastOut 0.3s ease 2.7s forwards;
    display: flex; align-items: center; gap: 10px;
  }
  @keyframes toastIn { from { opacity:0; transform: translateX(40px); } to { opacity:1; transform: translateX(0); } }
  @keyframes toastOut { from { opacity:1; } to { opacity:0; transform: translateX(40px); } }

  /* ── STATS STRIP ── */
  .stats-strip {
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--glass-border);
    border-bottom: 1px solid var(--glass-border);
    margin: 0 48px;
  }
  .stat { padding: 40px 32px; text-align: center; border-right: 1px solid var(--glass-border); }
  .stat:last-child { border-right: none; }
  .stat-num {
    font-family: var(--font-display);
    font-size: 2.8rem; font-weight: 700;
    color: var(--gold); line-height: 1;
    margin-bottom: 8px;
  }
  .stat-label { font-size: 0.75rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); }

  /* ── TESTIMONIALS ── */
  .testimonials { padding: 100px 48px; background: var(--dark); }
  .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; max-width: 1100px; margin: 0 auto; }
  .testi-card {
    background: var(--glass); border: 1px solid var(--glass-border);
    border-radius: var(--radius); padding: 32px;
    transition: all 0.3s;
  }
  .testi-card:hover { border-color: var(--gold); transform: translateY(-4px); }
  .testi-stars { color: var(--gold); font-size: 0.9rem; letter-spacing: 0.1em; margin-bottom: 16px; }
  .testi-text { font-family: var(--font-body); font-size: 1.05rem; font-weight: 300; color: var(--muted); line-height: 1.75; margin-bottom: 24px; font-style: italic; }
  .testi-author { display: flex; align-items: center; gap: 12px; }
  .testi-avatar {
    width: 44px; height: 44px; border-radius: 50%;
    background: var(--gold-dim); border: 1px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display); font-weight: 700; color: var(--gold); font-size: 1rem;
  }
  .testi-name { font-weight: 600; color: var(--white); font-size: 0.9rem; }
  .testi-meta { font-size: 0.75rem; color: var(--muted); }

  /* ── FOOTER ── */
  .footer {
    background: var(--dark2);
    border-top: 1px solid var(--glass-border);
    padding: 60px 48px 32px;
  }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; max-width: 1200px; margin: 0 auto 48px; }
  .footer-brand { font-family: var(--font-display); font-size: 1.5rem; font-weight: 600; color: var(--gold); margin-bottom: 16px; }
  .footer-brand span { font-style: italic; color: var(--white); }
  .footer-desc { font-family: var(--font-body); color: var(--muted); font-size: 0.98rem; font-weight: 300; line-height: 1.7; }
  .footer-col-title { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 20px; }
  .footer-link { display: block; font-family: var(--font-ui); font-size: 0.88rem; color: var(--muted); margin-bottom: 10px; cursor: pointer; transition: color 0.2s; text-decoration: none; }
  .footer-link:hover { color: var(--white); }
  .footer-bottom { border-top: 1px solid var(--glass-border); padding-top: 24px; text-align: center; font-size: 0.78rem; color: var(--muted); max-width: 1200px; margin: 0 auto; }
  .footer-bottom span { color: var(--gold); }

  /* ── RESPONSIVE ── */
  @media (max-width: 768px) {
    .nav { padding: 0 20px; }
    .nav-links { display: none; }
    .search-row { grid-template-columns: 1fr 1fr; }
    .search-row > *:last-child { grid-column: 1 / -1; }
    .section { padding: 70px 20px; }
    .rooms-grid { padding: 24px; grid-template-columns: 1fr; }
    .filter-bar { padding: 12px 20px; }
    .booking-page { padding: 60px 20px; }
    .booking-panel { padding: 28px 20px; }
    .form-grid { grid-template-columns: 1fr; }
    .form-group.full { grid-column: auto; }
    .stats-strip { grid-template-columns: 1fr 1fr; margin: 0 20px; }
    .stat { border-right: none; border-bottom: 1px solid var(--glass-border); }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .rooms-header { padding: 60px 20px 40px; }
    .hero-title { font-size: 2.5rem; }
    .search-glass { padding: 20px; }
    .step-line { width: 40px; }
    .testimonials { padding: 70px 20px; }
    .footer { padding: 40px 20px 24px; }
  }
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function Stars({ n }) {
  return <span>{Array.from({ length: n }, (_, i) => <span key={i} style={{ color: "var(--gold)" }}>{STAR}</span>)}{Array.from({ length: 5 - n }, (_, i) => <span key={i} style={{ color: "#333" }}>{STAR}</span>)}</span>;
}

function diffDays(a, b) {
  if (!a || !b) return 0;
  const d = (new Date(b) - new Date(a)) / 86400000;
  return d > 0 ? d : 0;
}

function fmtDate(s) {
  if (!s) return "—";
  const d = new Date(s + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function genRef() {
  return "AV-" + Math.random().toString(36).substring(2, 7).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000);
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [modalRoom, setModalRoom] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchData, setSearchData] = useState({ checkIn: "", checkOut: "", guests: 2 });

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const goBook = (room) => {
    setSelectedRoom(room);
    setPage("booking");
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav page={page} setPage={setPage} />
      {page === "home" && <HomePage setPage={setPage} showToast={showToast} searchData={searchData} setSearchData={setSearchData} today={today} />}
      {page === "rooms" && <RoomsPage goBook={goBook} openModal={setModalRoom} searchData={searchData} today={today} />}
      {page === "booking" && <BookingPage room={selectedRoom} searchData={searchData} setPage={setPage} showToast={showToast} today={today} />}
      {modalRoom && <RoomModal room={modalRoom} onClose={() => setModalRoom(null)} goBook={goBook} />}
      {toast && <div className="toast">✦ {toast}</div>}
    </>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ page, setPage }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage("home")}>Aurum<span>Villa</span></div>
      <div className="nav-links">
        <button className={`nav-link${page === "home" ? " active" : ""}`} onClick={() => setPage("home")}>Home</button>
        <button className={`nav-link${page === "rooms" ? " active" : ""}`} onClick={() => setPage("rooms")}>Rooms</button>
        <button className={`nav-link${page === "booking" ? " active" : ""}`} onClick={() => setPage("booking")}>Book Now</button>
        <button className="nav-cta" onClick={() => setPage("booking")}>Reserve</button>
      </div>
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ setPage, showToast, searchData, setSearchData, today }) {
  const handleSearch = () => {
    if (!searchData.checkIn || !searchData.checkOut) {
      showToast("Please select check-in and check-out dates"); return;
    }
    if (diffDays(searchData.checkIn, searchData.checkOut) < 1) {
      showToast("Check-out must be after check-in"); return;
    }
    setPage("rooms");
  };

  const features = [
    { icon: "🏛️", title: "Architecture of Opulence", desc: "Designed by award-winning studios, every corner is a testament to timeless grandeur." },
    { icon: "🍽️", title: "Culinary Theatre", desc: "Michelin-star chefs craft experiences that blur the line between cuisine and art." },
    { icon: "💆", title: "Holistic Sanctuary", desc: "Our award-winning spa offers ancient rituals and modern therapies for complete renewal." },
    { icon: "🌍", title: "Curated Experiences", desc: "Bespoke journeys — from private yacht charters to exclusive cultural immersions." },
  ];

  const testimonials = [
    { stars: 5, text: "An unparalleled experience of grace and sophistication. The attention to detail was simply extraordinary — I have never felt more at home.", name: "Isabella M.", meta: "Celestial Suite · London" },
    { stars: 5, text: "The penthouse exceeded every expectation. The butler service, the views at dawn — this is what luxury truly means.", name: "Alexander C.", meta: "Royal Penthouse · New York" },
    { stars: 5, text: "From arrival to departure, every moment was crafted with such intentionality. Aurum Villa has set a new standard for me.", name: "Sophia L.", meta: "Heritage Duplex · Paris" },
  ];

  return (
    <div className="page" style={{ paddingTop: 0 }}>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">✦ Welcome to AurumVilla ✦</p>
          <h1 className="hero-title">Where <em>Luxury</em><br />Becomes Memory</h1>
          <p className="hero-sub">An intimate collection of extraordinary rooms and suites, where each stay is woven into a story you will tell forever.</p>
        </div>
        <div className="search-glass">
          <div className="search-row">
            <div className="search-field">
              <label className="search-label">Check-In</label>
              <input type="date" className="search-input" value={searchData.checkIn} min={today}
                onChange={e => setSearchData(p => ({ ...p, checkIn: e.target.value }))} />
            </div>
            <div className="search-field">
              <label className="search-label">Check-Out</label>
              <input type="date" className="search-input" value={searchData.checkOut} min={searchData.checkIn || today}
                onChange={e => setSearchData(p => ({ ...p, checkOut: e.target.value }))} />
            </div>
            <div className="search-field">
              <label className="search-label">Guests</label>
              <select className="search-input" value={searchData.guests}
                onChange={e => setSearchData(p => ({ ...p, guests: +e.target.value }))}>
                {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
              </select>
            </div>
            <button className="search-btn" onClick={handleSearch}>Explore Rooms →</button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-strip">
        {[["42+", "Luxury Rooms"], ["98%", "Guest Satisfaction"], ["15", "Years of Excellence"], ["12", "Awards Won"]].map(([n, l]) => (
          <div className="stat" key={l}><div className="stat-num">{n}</div><div className="stat-label">{l}</div></div>
        ))}
      </div>

      {/* Features */}
      <section className="section">
        <p className="section-eyebrow">✦ Our Offering ✦</p>
        <div className="gold-divider"><div className="gold-divider-dot" /></div>
        <h2 className="section-title">The Art of Exceptional Hospitality</h2>
        <p className="section-sub">Every element of your stay is considered, curated, and crafted for those who expect nothing less than perfection.</p>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlight image strip */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px", maxHeight: 360, overflow: "hidden", margin: "0 0 0 0" }}>
        {[
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
          "https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600&q=80",
        ].map((src, i) => (
          <div key={i} style={{ overflow: "hidden", cursor: "pointer" }} onClick={() => setPage("rooms")}>
            <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
              onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
              onMouseLeave={e => e.target.style.transform = "scale(1)"} />
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <section className="testimonials">
        <p className="section-eyebrow">✦ Guest Chronicles ✦</p>
        <div className="gold-divider"><div className="gold-divider-dot" /></div>
        <h2 className="section-title">Voices of Our Guests</h2>
        <p className="section-sub">Every story of luxury begins with the first night at AurumVilla.</p>
        <div className="testimonials-grid">
          {testimonials.map(t => (
            <div className="testi-card" key={t.name}>
              <div className="testi-stars">{STAR.repeat(t.stars)}</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.name[0]}</div>
                <div><div className="testi-name">{t.name}</div><div className="testi-meta">{t.meta}</div></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: "center", background: "var(--dark2)" }}>
        <p className="section-eyebrow">✦ Begin Your Journey ✦</p>
        <h2 className="section-title">Reserve Your Sanctuary</h2>
        <p className="section-sub">A world of extraordinary awaits. Let us craft the perfect stay for you.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-next" style={{ padding: "16px 40px", fontSize: "0.85rem" }} onClick={() => setPage("rooms")}>View All Rooms</button>
          <button className="btn-prev" style={{ padding: "16px 40px", fontSize: "0.85rem", borderColor: "var(--gold)", color: "var(--gold)" }} onClick={() => setPage("booking")}>Book Directly</button>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}

// ─── ROOMS PAGE ───────────────────────────────────────────────────────────────
function RoomsPage({ goBook, openModal, searchData, today }) {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [amenityFilter, setAmenityFilter] = useState([]);

  const categories = ["All", ...new Set(ROOMS.map(r => r.category))];
  const allAmenities = [...new Set(ROOMS.flatMap(r => r.amenities))];

  const toggleAmenity = a => setAmenityFilter(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);

  let filtered = ROOMS.filter(r =>
    (category === "All" || r.category === category) &&
    r.price <= maxPrice &&
    r.rating >= minRating &&
    (amenityFilter.length === 0 || amenityFilter.every(a => r.amenities.includes(a)))
  );

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="page rooms-page">
      {/* Hero */}
      <div className="rooms-hero-img">
        <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1400&q=80" alt="Rooms" />
        <div className="rooms-hero-overlay">
          <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>✦ Our Collection ✦</p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "var(--white)", textAlign: "center" }}>Rooms & Suites</h1>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(250,250,247,0.65)", fontSize: "1.1rem", fontWeight: 300, marginTop: 12, textAlign: "center" }}>
            {searchData.checkIn ? `${fmtDate(searchData.checkIn)} – ${fmtDate(searchData.checkOut)} · ${searchData.guests} Guest${searchData.guests > 1 ? "s" : ""}` : "Select your perfect escape"}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <span className="filter-label">Filter:</span>
        <div className="filter-chips">
          {categories.map(c => <button key={c} className={`chip${category === c ? " active" : ""}`} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>Max $</span>
            <select className="filter-select" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}>
              {[300, 500, 700, 1000, 1500].map(p => <option key={p} value={p}>${p}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>★ Min</span>
            <select className="filter-select" value={minRating} onChange={e => setMinRating(+e.target.value)}>
              {[0, 3, 4, 5].map(r => <option key={r} value={r}>{r === 0 ? "Any" : r + "+"}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>Sort</span>
            <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="default">Featured</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Amenity chips */}
      <div style={{ padding: "12px 48px", display: "flex", flexWrap: "wrap", gap: 8, borderBottom: "1px solid var(--glass-border)", background: "rgba(17,17,17,0.7)" }}>
        <span style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", alignSelf: "center" }}>Amenities:</span>
        {allAmenities.slice(0, 8).map(a => (
          <button key={a} className={`chip${amenityFilter.includes(a) ? " active" : ""}`} style={{ fontSize: "0.72rem", padding: "5px 12px" }} onClick={() => toggleAmenity(a)}>
            {AMENITY_ICONS[a] || "•"} {a}
          </button>
        ))}
        {amenityFilter.length > 0 && <button className="chip" style={{ borderColor: "#E05A5A", color: "#E05A5A", padding: "5px 12px", fontSize: "0.72rem" }} onClick={() => setAmenityFilter([])}>✕ Clear</button>}
      </div>

      {/* Grid */}
      <div className="rooms-grid">
        {filtered.length === 0 ? (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--muted)" }}>No rooms match your filters</p>
            <button className="btn-book" style={{ marginTop: 24 }} onClick={() => { setCategory("All"); setAmenityFilter([]); setMaxPrice(1500); setMinRating(0); }}>Reset Filters</button>
          </div>
        ) : filtered.map((room, i) => (
          <div className="room-card" key={room.id} style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="room-img" onClick={() => openModal(room)}>
              <img src={room.img} alt={room.name} loading="lazy" />
              <span className="room-badge">{room.category}</span>
              <span className="room-price-tag">${room.price}<span style={{ fontSize: "0.65rem" }}>/nt</span></span>
            </div>
            <div className="room-body">
              <div className="room-rating"><Stars n={room.rating} /><span>({room.rating}.0)</span></div>
              <h3 className="room-name" onClick={() => openModal(room)} style={{ cursor: "pointer" }}>{room.name}</h3>
              <p className="room-desc">{room.desc}</p>
              <div className="room-amenities">
                {room.amenities.slice(0, 4).map(a => <span key={a} className="amenity-tag">{AMENITY_ICONS[a]} {a}</span>)}
                {room.amenities.length > 4 && <span className="amenity-tag">+{room.amenities.length - 4}</span>}
              </div>
              <div className="room-footer">
                <span className="room-size">📐 {room.size} m²  ·  👤 Up to {room.maxGuests}</span>
                <button className="btn-book" onClick={() => goBook(room)}>Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer setPage={() => {}} />
    </div>
  );
}

// ─── BOOKING PAGE ─────────────────────────────────────────────────────────────
const STEPS = ["Room", "Details", "Payment", "Confirm"];

function BookingPage({ room, searchData, setPage, showToast, today }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    checkIn: searchData.checkIn || "",
    checkOut: searchData.checkOut || "",
    guests: searchData.guests || 2,
    roomId: room?.id || null,
    // Step 2
    firstName: "", lastName: "", email: "", phone: "",
    country: "", requests: "",
    // Step 3
    payMethod: "card",
    cardNumber: "", cardName: "", expiry: "", cvv: "",
  });
  const [errors, setErrors] = useState({});
  const [bookingRef, setBookingRef] = useState(null);
  const [selectedLocal, setSelectedLocal] = useState(room || null);

  const nights = diffDays(form.checkIn, form.checkOut);
  const basePrice = selectedLocal?.price || 0;
  const subtotal = basePrice * Math.max(nights, 0);
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  const setField = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: undefined })); };

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (!selectedLocal) e.room = "Please select a room";
      if (!form.checkIn) e.checkIn = "Required";
      if (!form.checkOut) e.checkOut = "Required";
      if (nights < 1) e.checkOut = "Check-out must be after check-in";
      if (form.guests < 1) e.guests = "At least 1 guest";
      if (selectedLocal && form.guests > selectedLocal.maxGuests) e.guests = `Max ${selectedLocal.maxGuests} guests for this room`;
    }
    if (step === 1) {
      if (!form.firstName.trim()) e.firstName = "Required";
      if (!form.lastName.trim()) e.lastName = "Required";
      if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Invalid email";
      if (!form.phone.match(/^\+?[\d\s\-()]{7,15}$/)) e.phone = "Invalid phone";
      if (!form.country) e.country = "Required";
    }
    if (step === 2) {
      if (form.payMethod === "card") {
        if (!form.cardNumber.replace(/\s/g, "").match(/^\d{16}$/)) e.cardNumber = "Enter valid 16-digit number";
        if (!form.cardName.trim()) e.cardName = "Required";
        if (!form.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) e.expiry = "Format MM/YY";
        if (!form.cvv.match(/^\d{3,4}$/)) e.cvv = "3-4 digits";
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step < 2) { setStep(s => s + 1); }
    else {
      const ref = genRef();
      setBookingRef(ref);
      setStep(3);
      showToast("Booking confirmed! " + ref);
    }
  };

  const fmtCard = v => v.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19);

  return (
    <div className="booking-page">
      <div className="booking-container">
        <p style={{ textAlign: "center", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16 }}>✦ Reservation ✦</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, color: "var(--white)", textAlign: "center", marginBottom: 48 }}>Your Perfect Stay Awaits</h1>

        {/* Steps */}
        <div className="steps-bar">
          {STEPS.map((s, i) => (
            <div key={s} className="step-item">
              <div className="step-wrapper">
                <div className={`step-circle${step === i ? " active" : step > i ? " done" : ""}`}>{step > i ? "✓" : i + 1}</div>
                <div className={`step-label${step === i ? " active" : ""}`}>{s}</div>
              </div>
              {i < STEPS.length - 1 && <div className={`step-line${step > i ? " done" : ""}`} />}
            </div>
          ))}
        </div>

        {step === 3 ? (
          <ConfirmStep bookingRef={bookingRef} form={form} room={selectedLocal} nights={nights} total={total} setPage={setPage} />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: step === 0 ? "1fr" : "1fr 340px", gap: 28, alignItems: "start" }}>
            <div>
              {step === 0 && <Step0 form={form} setField={setField} errors={errors} selectedLocal={selectedLocal} setSelectedLocal={setSelectedLocal} nights={nights} today={today} />}
              {step === 1 && <Step1 form={form} setField={setField} errors={errors} />}
              {step === 2 && <Step2 form={form} setField={setField} errors={errors} fmtCard={fmtCard} />}
              <div className="form-nav">
                {step > 0 ? <button className="btn-prev" onClick={() => setStep(s => s - 1)}>← Back</button> : <div />}
                <button className="btn-next" onClick={next}>
                  {step === 2 ? "Confirm Booking →" : "Continue →"}
                </button>
              </div>
            </div>
            {step > 0 && <BookingSummary room={selectedLocal} form={form} nights={nights} subtotal={subtotal} taxes={taxes} total={total} />}
          </div>
        )}
      </div>
    </div>
  );
}

function Step0({ form, setField, errors, selectedLocal, setSelectedLocal, nights, today }) {
  return (
    <div className="booking-panel">
      <div className="panel-title">Select Your Room & Dates</div>
      <p className="panel-sub">Choose your preferred accommodation and travel dates.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        {ROOMS.map(r => (
          <div key={r.id}
            onClick={() => setSelectedLocal(r)}
            style={{
              background: selectedLocal?.id === r.id ? "var(--gold-dim)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${selectedLocal?.id === r.id ? "var(--gold)" : "rgba(201,168,76,0.15)"}`,
              borderRadius: 12, padding: 16, cursor: "pointer", transition: "all 0.2s",
              display: "flex", gap: 14, alignItems: "center",
            }}>
            <img src={r.img} alt={r.name} style={{ width: 64, height: 64, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>{r.name}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}><Stars n={r.rating} /></div>
              <div style={{ fontSize: "0.85rem", color: "var(--gold)", fontWeight: 600, marginTop: 4 }}>${r.price}<span style={{ fontSize: "0.7rem", color: "var(--muted)", fontWeight: 400 }}>/night</span></div>
            </div>
          </div>
        ))}
      </div>
      {errors.room && <p className="form-error" style={{ marginBottom: 16 }}>{errors.room}</p>}
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Check-In Date</label>
          <input type="date" className={`form-input${errors.checkIn ? " error" : ""}`} value={form.checkIn} min={today} onChange={e => setField("checkIn", e.target.value)} />
          {errors.checkIn && <p className="form-error">{errors.checkIn}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Check-Out Date</label>
          <input type="date" className={`form-input${errors.checkOut ? " error" : ""}`} value={form.checkOut} min={form.checkIn || today} onChange={e => setField("checkOut", e.target.value)} />
          {errors.checkOut && <p className="form-error">{errors.checkOut}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Number of Guests</label>
          <select className="form-select" value={form.guests} onChange={e => setField("guests", +e.target.value)}>
            {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
          </select>
          {errors.guests && <p className="form-error">{errors.guests}</p>}
        </div>
        <div className="form-group" style={{ justifyContent: "flex-end", paddingBottom: 4 }}>
          {nights > 0 && selectedLocal && (
            <div style={{ background: "var(--gold-dim)", border: "1px solid var(--gold)", borderRadius: 10, padding: "12px 16px", textAlign: "center" }}>
              <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 4 }}>Estimated Total</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--white)", fontWeight: 700 }}>${(selectedLocal.price * nights * 1.12).toFixed(0)}</div>
              <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>{nights} night{nights > 1 ? "s" : ""} incl. taxes</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Step1({ form, setField, errors }) {
  const countries = ["United States", "United Kingdom", "France", "Germany", "Italy", "Spain", "Japan", "Australia", "Canada", "Singapore", "UAE", "Switzerland", "Other"];
  return (
    <div className="booking-panel">
      <div className="panel-title">Guest Information</div>
      <p className="panel-sub">Please provide your details for the reservation.</p>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">First Name</label>
          <input className={`form-input${errors.firstName ? " error" : ""}`} placeholder="Alexandre" value={form.firstName} onChange={e => setField("firstName", e.target.value)} />
          {errors.firstName && <p className="form-error">{errors.firstName}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Last Name</label>
          <input className={`form-input${errors.lastName ? " error" : ""}`} placeholder="Beaumont" value={form.lastName} onChange={e => setField("lastName", e.target.value)} />
          {errors.lastName && <p className="form-error">{errors.lastName}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input type="email" className={`form-input${errors.email ? " error" : ""}`} placeholder="you@example.com" value={form.email} onChange={e => setField("email", e.target.value)} />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input type="tel" className={`form-input${errors.phone ? " error" : ""}`} placeholder="+1 555 000 0000" value={form.phone} onChange={e => setField("phone", e.target.value)} />
          {errors.phone && <p className="form-error">{errors.phone}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Country of Residence</label>
          <select className={`form-select${errors.country ? " error" : ""}`} value={form.country} onChange={e => setField("country", e.target.value)}>
            <option value="">Select country…</option>
            {countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.country && <p className="form-error">{errors.country}</p>}
        </div>
        <div className="form-group full" style={{ gridColumn: "1/-1" }}>
          <label className="form-label">Special Requests (Optional)</label>
          <textarea className="form-textarea" placeholder="Anniversary celebration, dietary requirements, preferred floor, early check-in…" value={form.requests} onChange={e => setField("requests", e.target.value)} />
        </div>
      </div>
    </div>
  );
}

function Step2({ form, setField, errors, fmtCard }) {
  return (
    <div className="booking-panel">
      <div className="panel-title">Secure Payment</div>
      <p className="panel-sub">Your payment details are encrypted and never stored.</p>
      <div style={{ marginBottom: 28 }}>
        <label className="form-label" style={{ display: "block", marginBottom: 12 }}>Payment Method</label>
        <div className="radio-group">
          {[["card", "💳", "Credit / Debit Card", "Visa, Mastercard, Amex"], ["bank", "🏦", "Bank Transfer", "Wire payment"], ["paypal", "🅿️", "PayPal", "Instant & secure"]].map(([val, icon, label, sub]) => (
            <div key={val} className={`radio-option${form.payMethod === val ? " selected" : ""}`} onClick={() => setField("payMethod", val)}>
              <div className="radio-dot"><div className="radio-dot-inner" /></div>
              <div><span style={{ fontSize: "1.2rem" }}>{icon}</span><div className="radio-text">{label}</div><div className="radio-sub">{sub}</div></div>
            </div>
          ))}
        </div>
      </div>
      {form.payMethod === "card" && (
        <div className="form-grid">
          <div className="form-group full">
            <label className="form-label">Card Number</label>
            <input className={`form-input${errors.cardNumber ? " error" : ""}`} placeholder="0000 0000 0000 0000" value={form.cardNumber} maxLength={19}
              onChange={e => setField("cardNumber", fmtCard(e.target.value))} />
            {errors.cardNumber && <p className="form-error">{errors.cardNumber}</p>}
          </div>
          <div className="form-group full">
            <label className="form-label">Cardholder Name</label>
            <input className={`form-input${errors.cardName ? " error" : ""}`} placeholder="As on card" value={form.cardName} onChange={e => setField("cardName", e.target.value)} />
            {errors.cardName && <p className="form-error">{errors.cardName}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">Expiry (MM/YY)</label>
            <input className={`form-input${errors.expiry ? " error" : ""}`} placeholder="MM/YY" maxLength={5} value={form.expiry}
              onChange={e => { let v = e.target.value.replace(/\D/g, ""); if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2, 4); setField("expiry", v); }} />
            {errors.expiry && <p className="form-error">{errors.expiry}</p>}
          </div>
          <div className="form-group">
            <label className="form-label">CVV</label>
            <input className={`form-input${errors.cvv ? " error" : ""}`} placeholder="•••" maxLength={4} value={form.cvv} type="password" onChange={e => setField("cvv", e.target.value.replace(/\D/g, ""))} />
            {errors.cvv && <p className="form-error">{errors.cvv}</p>}
          </div>
        </div>
      )}
      {form.payMethod === "bank" && (
        <div className="summary-card" style={{ marginTop: 16 }}>
          <div className="summary-title">Bank Transfer Details</div>
          <div className="summary-row"><span>Bank Name</span><span>AurumVilla Private Bank</span></div>
          <div className="summary-row"><span>Account</span><span>AV-0000-9999-8888</span></div>
          <div className="summary-row"><span>SWIFT</span><span>AUVIBK22XXX</span></div>
          <div className="summary-row"><span>Reference</span><span>{form.firstName || "Your name"}</span></div>
        </div>
      )}
      {form.payMethod === "paypal" && (
        <div style={{ textAlign: "center", padding: "32px 0", color: "var(--muted)", fontFamily: "var(--font-body)" }}>
          You will be redirected to PayPal to complete your payment securely after confirmation.
        </div>
      )}
      <div style={{ marginTop: 24, padding: 16, background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.1)", borderRadius: 10, display: "flex", gap: 12, alignItems: "flex-start" }}>
        <span style={{ fontSize: "1.2rem" }}>🔒</span>
        <p style={{ fontSize: "0.82rem", color: "var(--muted)", fontFamily: "var(--font-ui)", lineHeight: 1.6 }}>
          Your transaction is protected by 256-bit SSL encryption. We never store card data. By proceeding, you agree to our cancellation policy.
        </p>
      </div>
    </div>
  );
}

function BookingSummary({ room, form, nights, subtotal, taxes, total }) {
  if (!room) return null;
  return (
    <div>
      <div className="summary-card">
        <div className="summary-title">Booking Summary</div>
        <img src={room.img} alt={room.name} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 10, marginBottom: 16 }} />
        <div style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>{room.name}</div>
        <div style={{ marginBottom: 16 }}><Stars n={room.rating} /></div>
        <div className="summary-row"><span>Check-In</span><span>{fmtDate(form.checkIn)}</span></div>
        <div className="summary-row"><span>Check-Out</span><span>{fmtDate(form.checkOut)}</span></div>
        <div className="summary-row"><span>Guests</span><span>{form.guests}</span></div>
        <div className="summary-row"><span>Nights</span><span>{nights}</span></div>
        <div className="summary-row"><span>${room.price} × {nights} nights</span><span>${subtotal}</span></div>
        <div className="summary-row"><span>Taxes & Fees (12%)</span><span>${taxes}</span></div>
        <div className="summary-total">
          <span className="summary-total-label">Total</span>
          <span className="summary-total-amount">${total}</span>
        </div>
      </div>
      <div style={{ background: "var(--gold-dim)", border: "1px solid rgba(201,168,76,0.25)", borderRadius: 12, padding: "16px 20px", fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.7 }}>
        <span style={{ color: "var(--gold)", fontWeight: 600 }}>Free cancellation</span> up to 48h before arrival. Rates are per night, per room.
      </div>
    </div>
  );
}

function ConfirmStep({ bookingRef, form, room, nights, total, setPage }) {
  return (
    <div className="booking-panel">
      <div className="confirm-wrap">
        <div className="confirm-icon">✦</div>
        <h2 className="confirm-title">Reservation Confirmed</h2>
        <p className="confirm-sub">A confirmation has been sent to <strong style={{ color: "var(--white)" }}>{form.email}</strong>.<br />Our concierge team will reach out within 2 hours.</p>
        <div className="confirm-ref">
          Booking Reference<strong>{bookingRef}</strong>
        </div>
        {room && (
          <div className="summary-card" style={{ textAlign: "left", maxWidth: 480, margin: "0 auto 32px" }}>
            <div className="summary-title">Your Stay at AurumVilla</div>
            <div className="summary-row"><span>Room</span><span>{room.name}</span></div>
            <div className="summary-row"><span>Dates</span><span>{fmtDate(form.checkIn)} → {fmtDate(form.checkOut)}</span></div>
            <div className="summary-row"><span>Guests</span><span>{form.guests}</span></div>
            <div className="summary-row"><span>Nights</span><span>{nights}</span></div>
            <div className="summary-total">
              <span className="summary-total-label">Total Charged</span>
              <span className="summary-total-amount">${total}</span>
            </div>
          </div>
        )}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-next" onClick={() => setPage("home")}>Return to Home</button>
          <button className="btn-prev" onClick={() => setPage("rooms")}>Explore More Rooms</button>
        </div>
      </div>
    </div>
  );
}

// ─── ROOM MODAL ───────────────────────────────────────────────────────────────
function RoomModal({ room, onClose, goBook }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-img"><img src={room.img} alt={room.name} /></div>
        <div className="modal-body">
          <div className="modal-header">
            <div>
              <div style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 8 }}>{room.category}</div>
              <h2 className="modal-name">{room.name}</h2>
              <div style={{ margin: "8px 0" }}><Stars n={room.rating} /></div>
              <div className="modal-price">${room.price}<span> / night</span></div>
            </div>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
          <p className="modal-desc">{room.desc}</p>
          <div style={{ display: "flex", gap: 24, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>📐 {room.size} m²</div>
            <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>👤 Up to {room.maxGuests} guests</div>
          </div>
          <p className="modal-amenities-title">Included Amenities</p>
          <div className="modal-amenities">
            {room.amenities.map(a => <span key={a} className="modal-amenity">{AMENITY_ICONS[a]} {a}</span>)}
          </div>
          <button className="btn-next" style={{ width: "100%", padding: "16px", fontSize: "0.85rem" }} onClick={() => { onClose(); goBook(room); }}>
            Reserve This Room →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">Aurum<span>Villa</span></div>
          <p className="footer-desc">Where luxury transcends expectation. An intimate collection of extraordinary rooms and suites at the intersection of art, architecture, and hospitality.</p>
        </div>
        <div>
          <div className="footer-col-title">Explore</div>
          <span className="footer-link" onClick={() => setPage("home")}>Our Story</span>
          <span className="footer-link" onClick={() => setPage("rooms")}>Rooms & Suites</span>
          <span className="footer-link">Dining</span>
          <span className="footer-link">Spa & Wellness</span>
        </div>
        <div>
          <div className="footer-col-title">Reservations</div>
          <span className="footer-link" onClick={() => setPage("booking")}>Book a Room</span>
          <span className="footer-link">Cancellation Policy</span>
          <span className="footer-link">Special Occasions</span>
          <span className="footer-link">Corporate Rates</span>
        </div>
        <div>
          <div className="footer-col-title">Contact</div>
          <span className="footer-link">+1 (800) AURUM-VL</span>
          <span className="footer-link">concierge@aurumvilla.com</span>
          <span className="footer-link">1 Aurum Place, Monaco</span>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 <span>AurumVilla</span>. All rights reserved. Crafted with care for those who seek the extraordinary.
      </div>
    </footer>
  );
}
