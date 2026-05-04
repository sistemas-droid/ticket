// src/pages/HomePage.tsx
// ─── La Home completa: Navbar + Hero + Search + Featured + Categories + CTA + Footer
// Toda la lógica y estilos en un solo archivo para arrancar rápido.
// Cuando escale → extraer cada sección a src/features/events/components/

import { useState, useEffect } from 'react'

/* ══════════════════════ TYPES ══════════════════════ */
interface Event { id: string; title: string; cat: string; location: string; date: string; price: number; img: string }
interface Category { id: string; name: string; icon: string; count: number; img: string }

/* ══════════════════════ DATA ══════════════════════ */
const EVENTS: Event[] = [
    { id: '1', title: 'Midnight Jazz in the Clouds', cat: 'Music', location: 'Auditorio Nacional, CDMX', date: 'Vie 25 Abr', price: 850, img: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=900&q=80&auto=format&fit=crop' },
    { id: '2', title: 'Lumina Arts Festival', cat: 'Art', location: 'Guadalajara, GDL', date: 'Sáb 3 May', price: 450, img: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80&auto=format&fit=crop' },
    { id: '3', title: 'Solstice: The Eternal Lounge', cat: 'Nightlife', location: 'Querétaro, QRO', date: 'Sáb 17 May', price: 1200, img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80&auto=format&fit=crop' },
    { id: '4', title: 'Neon Requiem Symphony', cat: 'Theater', location: 'Teatro Degollado, GDL', date: 'Dom 1 Jun', price: 600, img: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80&auto=format&fit=crop' },
]

const CATS: Category[] = [
    { id: 'music', name: 'Music', icon: '🎵', count: 248, img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=80&auto=format&fit=crop' },
    { id: 'sports', name: 'Sports', icon: '⚡', count: 134, img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80&auto=format&fit=crop' },
    { id: 'theater', name: 'Theater', icon: '🎭', count: 89, img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80&auto=format&fit=crop' },
    { id: 'night', name: 'Nightlife', icon: '🌙', count: 176, img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80&auto=format&fit=crop' },
]

/* ══════════════════════ STYLES ══════════════════════ */
const css = `
/* ── Navbar ─────────────────────────── */
.nav {
  position:fixed; top:0; left:0; right:0; z-index:100;
  height:68px; padding:0 40px;
  display:flex; align-items:center; justify-content:space-between;
  background:rgba(11,11,11,0.6);
  backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px);
  border-bottom:1px solid var(--border);
  transition:background .3s,box-shadow .3s;
}
.nav.scrolled { background:rgba(11,11,11,0.92); box-shadow:0 8px 32px rgba(0,0,0,.4); }
.nav-logo { font-family:var(--font-d); font-size:1.5rem; letter-spacing:.05em; display:flex; align-items:center; gap:8px; }
.nav-logo-dot { width:30px; height:30px; background:var(--accent); border-radius:7px; display:grid; place-items:center; font-size:.85rem; color:#000; font-weight:700; box-shadow:0 0 20px var(--accent-glow); }
.nav-logo span { color:var(--accent); }
.nav-links { display:flex; gap:36px; list-style:none; }
.nav-links a { font-size:.85rem; font-weight:500; color:var(--text-2); transition:color .15s; position:relative; padding-bottom:2px; }
.nav-links a::after { content:''; position:absolute; bottom:0; left:0; right:0; height:1px; background:var(--accent); transform:scaleX(0); transform-origin:left; transition:transform .25s var(--ease); }
.nav-links a:hover { color:var(--text); }
.nav-links a:hover::after { transform:scaleX(1); }
.nav-actions { display:flex; gap:10px; align-items:center; }
.btn-ghost { padding:7px 18px; font-size:.82rem; font-weight:500; color:var(--text-2); border:1px solid var(--border); border-radius:999px; transition:color .15s,border-color .15s; }
.btn-ghost:hover { color:var(--text); border-color:rgba(255,255,255,.15); }
.btn-pill { padding:8px 22px; font-size:.82rem; font-weight:600; color:#000; background:var(--accent); border-radius:999px; transition:background .15s,transform .15s,box-shadow .15s; }
.btn-pill:hover { background:var(--accent-soft); transform:translateY(-1px); box-shadow:0 8px 24px var(--accent-glow); }
@media(max-width:768px) { .nav { padding:0 20px; } .nav-links,.nav-actions { display:none; } }

/* ── Hero ────────────────────────────── */
.hero { position:relative; height:100vh; min-height:680px; display:flex; align-items:flex-end; overflow:hidden; }
.hero-bg { position:absolute; inset:0; }
.hero-bg img { width:100%; height:100%; object-fit:cover; object-position:center; transform:scale(1.05); animation:hzoom 20s ease-in-out infinite alternate; }
@keyframes hzoom { from{transform:scale(1.05)} to{transform:scale(1.13)} }
.hero-overlay { position:absolute; inset:0; background:radial-gradient(ellipse at 55% 35%,rgba(255,107,53,.07) 0%,transparent 55%), linear-gradient(to top,rgba(11,11,11,.98) 0%,rgba(11,11,11,.55) 45%,rgba(11,11,11,.15) 100%), linear-gradient(to right,rgba(11,11,11,.45) 0%,transparent 60%); }
.hero-grain { position:absolute; inset:0; opacity:.03; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:256px; pointer-events:none; }
.hero-content { position:relative; z-index:2; width:100%; max-width:1280px; margin:0 auto; padding:0 40px 80px; }
.hero-eyebrow { display:inline-flex; align-items:center; gap:8px; font-size:.72rem; font-weight:600; letter-spacing:.15em; text-transform:uppercase; color:var(--accent); margin-bottom:20px; opacity:0; transform:translateY(14px); animation:fadeup .65s .15s var(--ease) forwards; }
.hero-dot { width:6px; height:6px; border-radius:50%; background:var(--accent); animation:blink 2s infinite; }
@keyframes blink { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
.hero-title { font-family:var(--font-d); font-size:clamp(4rem,10vw,9rem); line-height:.92; text-transform:uppercase; margin-bottom:20px; opacity:0; transform:translateY(22px); animation:fadeup .75s .3s var(--ease) forwards; }
.hero-title em { font-style:normal; color:var(--accent); display:block; }
.hero-meta { display:flex; align-items:center; gap:32px; margin-bottom:32px; opacity:0; animation:fadeup .65s .48s var(--ease) forwards; }
.hero-meta-item { display:flex; align-items:center; gap:6px; font-size:.83rem; color:var(--text-2); }
.hero-sep { width:1px; height:18px; background:var(--border); }
.hero-cta { display:flex; align-items:center; gap:16px; opacity:0; animation:fadeup .65s .62s var(--ease) forwards; }
.btn-hero { display:inline-flex; align-items:center; gap:8px; padding:15px 34px; font-size:.88rem; font-weight:600; letter-spacing:.04em; color:#000; background:var(--accent); border-radius:999px; transition:all .3s var(--ease); }
.btn-hero:hover { background:var(--accent-soft); transform:translateY(-2px); box-shadow:0 16px 48px var(--accent-glow); }
.btn-hero svg { transition:transform .25s var(--ease); }
.btn-hero:hover svg { transform:translateX(3px); }
.btn-play { display:inline-flex; align-items:center; gap:10px; font-size:.83rem; color:var(--text-2); transition:color .15s; }
.btn-play:hover { color:var(--text); }
.btn-play-circle { width:36px; height:36px; border-radius:50%; border:1px solid var(--border); background:var(--glass); backdrop-filter:blur(8px); display:grid; place-items:center; flex-shrink:0; transition:border-color .15s,background .15s; }
.btn-play:hover .btn-play-circle { border-color:var(--accent); background:var(--accent-dim); }
.hero-scroll { position:absolute; bottom:32px; right:40px; z-index:2; display:flex; flex-direction:column; align-items:center; gap:8px; font-size:.68rem; font-weight:500; letter-spacing:.12em; text-transform:uppercase; color:var(--text-3); writing-mode:vertical-rl; opacity:0; animation:fadein 1s 1.2s var(--ease) forwards; }
.hero-scroll-line { width:1px; height:48px; background:linear-gradient(to bottom,transparent,var(--text-3)); animation:scrollline 2s 1.5s ease-in-out infinite; }
@keyframes scrollline { 0%{transform:scaleY(0);transform-origin:top;opacity:1}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom;opacity:0} }
@keyframes fadeup { to{opacity:1;transform:translateY(0)} }
@keyframes fadein { to{opacity:.55} }

/* ── Search ──────────────────────────── */
.search-wrap { position:relative; z-index:10; margin:-38px auto 0; max-width:1280px; padding:0 40px; }
.search-card { background:var(--bg-card); border:1px solid var(--border); border-radius:20px; padding:20px 28px; display:flex; align-items:center; gap:16px; box-shadow:0 4px 32px rgba(0,0,0,.55); }
.s-field { flex:1; min-width:0; }
.s-label { display:block; font-size:.68rem; font-weight:600; letter-spacing:.1em; text-transform:uppercase; color:var(--accent); margin-bottom:3px; }
.s-input { width:100%; background:none; border:none; outline:none; font-family:var(--font-b); font-size:.88rem; color:var(--text); }
.s-input::placeholder { color:var(--text-3); }
.s-input[type='date'] { color-scheme:dark; }
select.s-input { -webkit-appearance:none; cursor:pointer; }
.s-sep { width:1px; height:34px; background:var(--border); flex-shrink:0; }
.btn-search { display:flex; align-items:center; gap:8px; padding:13px 26px; background:var(--accent); color:#000; font-family:var(--font-b); font-size:.83rem; font-weight:600; border-radius:999px; white-space:nowrap; flex-shrink:0; transition:background .15s,transform .15s,box-shadow .15s; }
.btn-search:hover { background:var(--accent-soft); transform:translateY(-1px); box-shadow:0 8px 24px var(--accent-glow); }
@media(max-width:860px) { .search-wrap { margin-top:24px; } .search-card { flex-direction:column; align-items:stretch; } .s-sep { display:none; } .btn-search { justify-content:center; } }

/* ── Section header ──────────────────── */
.sec { padding:80px 0; }
.sec-alt { padding:80px 0; background:rgba(255,255,255,.015); border-top:1px solid var(--border); border-bottom:1px solid var(--border); }
.sec-head { display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:48px; }
.sec-label { display:block; font-size:.68rem; font-weight:600; letter-spacing:.15em; text-transform:uppercase; color:var(--accent); margin-bottom:8px; }
.sec-title { font-family:var(--font-d); font-size:clamp(2rem,4vw,2.8rem); text-transform:uppercase; letter-spacing:.02em; line-height:1; }
.see-all { display:inline-flex; align-items:center; gap:8px; font-size:.83rem; font-weight:500; color:var(--text-2); white-space:nowrap; transition:color .15s,gap .2s; }
.see-all:hover { color:var(--accent); gap:14px; }

/* ── Event cards ─────────────────────── */
.events-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
.events-grid .ev-card:first-child { grid-column:span 2; }
.events-grid .ev-card:first-child .ev-img { aspect-ratio:16/9; }
.ev-card { border-radius:16px; overflow:hidden; background:var(--bg-card); border:1px solid var(--border); cursor:pointer; transition:transform .3s var(--ease),border-color .3s,box-shadow .3s; }
.ev-card:hover { transform:translateY(-6px); border-color:rgba(255,107,53,.3); box-shadow:0 4px 24px rgba(0,0,0,.5),0 0 60px rgba(255,107,53,.1); }
.ev-img { position:relative; aspect-ratio:4/3; overflow:hidden; }
.ev-img img { width:100%; height:100%; object-fit:cover; transition:transform .55s var(--ease); }
.ev-card:hover .ev-img img { transform:scale(1.06); }
.ev-chip { position:absolute; top:12px; left:12px; padding:3px 10px; font-size:.68rem; font-weight:600; letter-spacing:.07em; text-transform:uppercase; color:var(--text); background:var(--glass); border:1px solid rgba(255,255,255,.1); border-radius:999px; backdrop-filter:blur(10px); }
.ev-body { padding:16px; }
.ev-title { font-family:var(--font-s); font-size:1.05rem; margin-bottom:4px; line-height:1.3; transition:color .15s; }
.ev-card:hover .ev-title { color:#fff; }
.ev-loc { font-size:.76rem; color:var(--text-3); margin-bottom:14px; }
.ev-foot { display:flex; align-items:center; justify-content:space-between; padding-top:12px; border-top:1px solid var(--border); }
.ev-date { font-size:.76rem; color:var(--text-2); font-weight:500; }
.ev-price { font-size:.95rem; font-weight:600; color:var(--accent); }
.ev-price span { font-size:.7rem; color:var(--text-3); font-weight:400; }
@media(max-width:1000px) { .events-grid { grid-template-columns:repeat(2,1fr); } }
@media(max-width:560px)  { .events-grid { grid-template-columns:1fr; } .events-grid .ev-card:first-child { grid-column:span 1; } }

/* ── Category grid ───────────────────── */
.cat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-top:48px; }
.cat-card { position:relative; aspect-ratio:3/4; border-radius:16px; overflow:hidden; cursor:pointer; border:1px solid var(--border); transition:transform .3s var(--ease),box-shadow .3s; }
.cat-card:hover { transform:translateY(-4px) scale(1.01); box-shadow:0 24px 48px rgba(0,0,0,.6),0 0 40px rgba(255,107,53,.18); }
.cat-bg { position:absolute; inset:0; }
.cat-bg img { width:100%; height:100%; object-fit:cover; filter:saturate(.65) brightness(.65); transition:transform .55s var(--ease),filter .3s; }
.cat-card:hover .cat-bg img { transform:scale(1.08); filter:saturate(.9) brightness(.75); }
.cat-ov { position:absolute; inset:0; background:linear-gradient(to top,rgba(11,11,11,.92) 0%,rgba(11,11,11,.25) 55%,transparent 100%); }
.cat-line { position:absolute; bottom:0; left:0; right:0; height:2px; background:var(--accent); transform:scaleX(0); transform-origin:left; transition:transform .3s var(--ease); }
.cat-card:hover .cat-line { transform:scaleX(1); }
.cat-content { position:absolute; inset:0; z-index:2; display:flex; flex-direction:column; justify-content:flex-end; padding:20px; }
.cat-icon { width:38px; height:38px; border-radius:8px; background:var(--accent-dim); border:1px solid rgba(255,107,53,.3); display:grid; place-items:center; font-size:1.1rem; margin-bottom:12px; transition:background .2s,transform .3s var(--ease); }
.cat-card:hover .cat-icon { background:var(--accent); transform:translateY(-4px); }
.cat-name { font-family:var(--font-d); font-size:1.5rem; letter-spacing:.04em; text-transform:uppercase; line-height:1; margin-bottom:3px; }
.cat-count { font-size:.74rem; color:var(--text-3); }
@media(max-width:860px) { .cat-grid { grid-template-columns:repeat(2,1fr); } }

/* ── CTA ─────────────────────────────── */
.cta-sec { padding:100px 0; position:relative; overflow:hidden; text-align:center; }
.cta-sec::before { content:''; position:absolute; top:50%; left:50%; width:640px; height:320px; background:radial-gradient(ellipse,rgba(255,107,53,.16) 0%,transparent 70%); transform:translate(-50%,-50%); pointer-events:none; }
.cta-inner { max-width:660px; margin:0 auto; }
.cta-eyebrow { font-size:.68rem; font-weight:600; letter-spacing:.18em; text-transform:uppercase; color:var(--accent); display:block; margin-bottom:20px; }
.cta-title { font-family:var(--font-d); font-size:clamp(2.8rem,6vw,5.5rem); text-transform:uppercase; line-height:.92; letter-spacing:.02em; margin-bottom:20px; }
.cta-title em { font-style:italic; font-family:var(--font-s); font-size:.88em; text-transform:none; color:var(--accent); display:block; line-height:1.1; }
.cta-sub { font-size:.95rem; color:var(--text-2); font-weight:300; line-height:1.7; max-width:420px; margin:0 auto 40px; }
.cta-btns { display:flex; align-items:center; justify-content:center; gap:14px; flex-wrap:wrap; }
.btn-cta { display:inline-flex; align-items:center; gap:8px; padding:15px 36px; font-size:.88rem; font-weight:600; letter-spacing:.04em; border-radius:999px; transition:all .25s var(--ease); }
.btn-cta-primary { background:var(--accent); color:#000; }
.btn-cta-primary:hover { background:var(--accent-soft); transform:translateY(-2px); box-shadow:0 20px 56px var(--accent-glow); }
.btn-cta-sec { background:var(--glass); color:var(--text-2); border:1px solid var(--border); backdrop-filter:blur(12px); }
.btn-cta-sec:hover { color:var(--text); transform:translateY(-1px); border-color:rgba(255,255,255,.14); }

/* ── Footer ──────────────────────────── */
.footer { padding:40px 0 28px; border-top:1px solid var(--border); background:rgba(255,255,255,.012); }
.footer-inner { display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.footer-brand { font-family:var(--font-d); font-size:1.2rem; letter-spacing:.05em; color:var(--text-2); }
.footer-brand span { color:var(--accent); }
.footer-links { display:flex; gap:28px; list-style:none; }
.footer-links a { font-size:.78rem; color:var(--text-3); transition:color .15s; }
.footer-links a:hover { color:var(--text-2); }
.footer-copy { font-size:.74rem; color:var(--text-3); }
`

/* ══════════════════════ COMPONENT ══════════════════════ */
export default function HomePage() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', fn, { passive: true })
        return () => window.removeEventListener('scroll', fn)
    }, [])

    return (
        <>
            <style>{css}</style>

            {/* ── Navbar ── */}
            <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
                <a href="/" className="nav-logo">
                    <div className="nav-logo-dot">L</div>
                    EVEN<span>XA</span>
                </a>
                <nav><ul className="nav-links">
                    {['Discover', 'Music', 'Sports', 'Theater'].map(l => (
                        <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
                    ))}
                </ul></nav>
                <div className="nav-actions">
                    <button className="btn-ghost">Login</button>
                    <button className="btn-pill">Get tickets</button>
                </div>
            </header>

            {/* ── Hero ── */}
            <section className="hero">
                <div className="hero-bg">
                    <img src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1800&q=85&auto=format&fit=crop" alt="Aether Symphony" />
                </div>
                <div className="hero-overlay" />
                <div className="hero-grain" />
                <div className="hero-content">
                    <p className="hero-eyebrow"><span className="hero-dot" />Featured tonight</p>
                    <h1 className="hero-title">AETHER<em>SYMPHONY</em></h1>
                    <div className="hero-meta">
                        <span className="hero-meta-item">📅 Sáb, May 10 — 9:00 PM</span>
                        <span className="hero-sep" />
                        <span className="hero-meta-item">📍 Palacio de Bellas Artes, CDMX</span>
                        <span className="hero-sep" />
                        <span className="hero-meta-item">🎵 Live Music</span>
                    </div>
                    <div className="hero-cta">
                        <button className="btn-hero">
                            Buy tickets
                            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </button>
                        <button className="btn-play">
                            <span className="btn-play-circle">
                                <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><polygon points="0,0 10,6 0,12" /></svg>
                            </span>
                            Watch trailer
                        </button>
                    </div>
                </div>
                <div className="hero-scroll"><div className="hero-scroll-line" />Scroll</div>
            </section>

            {/* ── Search ── */}
            <div className="search-wrap">
                <div className="search-card">
                    <div className="s-field">
                        <label className="s-label">City</label>
                        <input className="s-input" type="text" placeholder="Where are you going?" />
                    </div>
                    <div className="s-sep" />
                    <div className="s-field">
                        <label className="s-label">Date</label>
                        <input className="s-input" type="date" />
                    </div>
                    <div className="s-sep" />
                    <div className="s-field">
                        <label className="s-label">Category</label>
                        <select className="s-input">
                            {['All categories', 'Music', 'Sports', 'Theater', 'Nightlife', 'Comedy'].map(c => (
                                <option key={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                    <button className="btn-search">
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" strokeLinecap="round" /></svg>
                        Search
                    </button>
                </div>
            </div>

            {/* ── Featured Events ── */}
            <section className="sec">
                <div className="wrap">
                    <div className="sec-head">
                        <div><span className="sec-label">Curated for you</span><h2 className="sec-title">Featured Events</h2></div>
                        <a href="/events" className="see-all">View all <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
                    </div>
                    <div className="events-grid">
                        {EVENTS.map(ev => (
                            <article key={ev.id} className="ev-card">
                                <div className="ev-img">
                                    <img src={ev.img} alt={ev.title} loading="lazy" />
                                    <span className="ev-chip">{ev.cat}</span>
                                </div>
                                <div className="ev-body">
                                    <h3 className="ev-title">{ev.title}</h3>
                                    <p className="ev-loc">📍 {ev.location}</p>
                                    <div className="ev-foot">
                                        <span className="ev-date">{ev.date}</span>
                                        <span className="ev-price"><span>from </span>MXN {ev.price.toLocaleString()}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Categories ── */}
            <section className="sec-alt">
                <div className="wrap">
                    <span className="sec-label">Browse by type</span>
                    <h2 className="sec-title">All Categories</h2>
                    <div className="cat-grid">
                        {CATS.map(c => (
                            <a key={c.id} href={`#${c.id}`} className="cat-card">
                                <div className="cat-bg"><img src={c.img} alt={c.name} loading="lazy" /></div>
                                <div className="cat-ov" />
                                <div className="cat-line" />
                                <div className="cat-content">
                                    <div className="cat-icon">{c.icon}</div>
                                    <h3 className="cat-name">{c.name}</h3>
                                    <p className="cat-count">{c.count} events</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="cta-sec">
                <div className="wrap">
                    <div className="cta-inner">
                        <span className="cta-eyebrow">Don't miss out</span>
                        <h2 className="cta-title">Every night<em>is unforgettable</em></h2>
                        <p className="cta-sub">Miles de experiencias exclusivas te esperan. Desde sets íntimos de jazz hasta shows sold-out — encuentra el tuyo esta noche.</p>
                        <div className="cta-btns">
                            <a href="/events" className="btn-cta btn-cta-primary">
                                Explore all events
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </a>
                            <button className="btn-cta btn-cta-sec">Join Inner Circle</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="footer">
                <div className="wrap">
                    <div className="footer-inner">
                        <div className="footer-brand">EVEN<span>XA</span></div>
                        <ul className="footer-links">
                            {['About', 'Help', 'Privacy', 'Terms'].map(l => <li key={l}><a href="#">{l}</a></li>)}
                        </ul>
                        <p className="footer-copy">© {new Date().getFullYear()} EVENXA Ticketing</p>
                    </div>
                </div>
            </footer>
        </>
    )
}