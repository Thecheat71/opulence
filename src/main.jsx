import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, ArrowRight, Menu, X, Sparkles, Globe2, Layers3, Camera, Instagram, Linkedin, CheckCircle2, Send, ChevronDown, Mail, Phone } from "lucide-react";
import "./styles.css";
import blueEye from "./assets/blue-eye.jpg";
import silverBars from "./assets/silver-bars.jpg";
import logoBar from "./assets/logo-bar.png";

const services = [
  { n: "01", icon: <Sparkles />, title: "Luxury brand identity", copy: "Distinctive visual identities, brand direction and digital experiences that make your business feel unmistakably premium." },
  { n: "02", icon: <Globe2 />, title: "Web design & development", copy: "Modern, responsive websites designed to turn first impressions into enquiries, bookings and business growth." },
  { n: "03", icon: <Instagram />, title: "Social media strategy", copy: "A considered content direction, consistent creative and platform strategy that builds recognition and trust." },
  { n: "04", icon: <Camera />, title: "Content & creative", copy: "Campaign concepts and scroll-stopping creative that bring your brand story to life across digital channels." },
];

const slides = [
  { eyebrow: "THE DIGITAL SIGNATURE", title: "Make your brand\nimpossible to ignore.", copy: "We shape refined digital identities and experiences for ambitious businesses ready to be seen differently.", cta: "Explore our approach", number: "01 / 03" },
  { eyebrow: "DESIGN WITH INTENTION", title: "Presence is more\nthan just being online.", copy: "From a considered website to a cohesive social presence, every detail should move your brand forward.", cta: "Discover our services", number: "02 / 03" },
  { eyebrow: "BUILT FOR WHAT'S NEXT", title: "Your next chapter\nstarts with a stronger brand.", copy: "Create clarity, earn attention and turn your digital presence into a meaningful business asset.", cta: "Start a conversation", number: "03 / 03" },
];

function App() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "Brand identity", message: "" });
  const [errors, setErrors] = useState({});

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Tell us a little about your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Project enquiry — ${form.service}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nProject details:\n${form.message}`);
    window.location.href = `mailto:opulencesilver@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <header className="header">
        <a className="brand" href="#home" aria-label="Silver Opulence Digital home">
          <img className="brand-bar" src={logoBar} alt="" />
          <span className="brand-type"><b>SILVER OPULENCE</b><small>DIGITAL</small></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a onClick={() => goTo("home")}>Home</a><a onClick={() => goTo("about")}>About</a><a onClick={() => goTo("services")}>Services</a><a onClick={() => goTo("work")}>Our approach</a>
          <button className="nav-cta" onClick={() => goTo("contact")}>Let's talk <ArrowUpRight size={15}/></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grain" />
          <div className="hero-eye" aria-hidden="true">
            <img src={blueEye} alt="" />
          </div>
          <div className="hero-topline"><span>INDEPENDENT DIGITAL STUDIO</span><span>JOHANNESBURG · SOUTH AFRICA</span></div>
          <div className="hero-content" key={slide}>
            <p className="eyebrow"><i /> {slides[slide].eyebrow}</p>
            <h1>{slides[slide].title.split("\n").map((line, i) => <React.Fragment key={i}>{line}{i === 0 && <br/>}</React.Fragment>)}</h1>
            <p className="hero-copy">{slides[slide].copy}</p>
            <button className="button button-light" onClick={() => goTo(slide === 1 ? "services" : slide === 2 ? "contact" : "work")}>{slides[slide].cta} <ArrowUpRight size={17}/></button>
          </div>
          <div className="hero-bottom">
            <div className="slide-controls">
              <button className="slide-arrow" onClick={() => setSlide((slide + 2) % 3)} aria-label="Previous slide">←</button>
              {slides.map((s, i) => <button key={i} className={`slide-dot ${slide === i ? "active" : ""}`} onClick={() => setSlide(i)} aria-label={`Go to slide ${i + 1}`} />)}
              <button className="slide-arrow" onClick={() => setSlide((slide + 1) % 3)} aria-label="Next slide">→</button>
            </div>
            <span className="slide-number">{slides[slide].number}</span>
            <span className="scroll-hint">SCROLL TO EXPLORE <span>↓</span></span>
          </div>
          <div className="hero-vertical">STRATEGY · DESIGN · DIGITAL</div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker"><span>01</span><span>THE HOUSE OF DIGITAL</span></div>
          <div className="intro-grid">
            <h2>Quiet confidence.<br/><em>Remarkable presence.</em></h2>
            <div className="intro-copy">
              <p className="lead">Silver Opulence Digital is a creative digital agency for brands with ambition.</p>
              <p>We bring strategy, design and digital execution together to help businesses show up with clarity, confidence and distinction. Every touchpoint is an opportunity to make a lasting impression.</p>
              <div className="parent-note"><span className="parent-symbol">SS</span><span><b>A subdivision of Silver Sword Distributors</b><small>Part of the Silver Sword brand family</small></span></div>
            </div>
          </div>
        </section>

        <section className="manifesto">
          <div className="manifesto-inner">
            <p className="eyebrow"><i/> OUR POINT OF VIEW</p>
            <h2>Where <em>prestige</em><br/>meets online growth.</h2>
            <p>We believe great digital work should look exceptional, feel effortless and deliver a clear purpose.</p>
          </div>
          <div className="manifesto-stamp">S O D<span>✦</span></div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-kicker"><span>02</span><span>WHAT WE DO</span></div>
          <div className="section-heading"><h2>Digital, with<br/><em>distinction.</em></h2><p>Luxury branding, web design, and social strategy.</p></div>
          <div className="service-grid">
            {services.map(s => <article className="service-card" key={s.n}><div className="service-top"><span>{s.n}</span><span className="service-icon">{s.icon}</span></div><h3>{s.title}</h3><p>{s.copy}</p><a href="#contact" className="text-link">Enquire about this <ArrowUpRight size={15}/></a></article>)}
          </div>
        </section>

        <section className="statement">
          <div className="statement-image"><div className="image-frame"><img className="frame-photo" src={silverBars} alt="Two Silver Opulence one-ounce silver bars engraved with the SO monogram" /><small>THE ART OF DIGITAL PRESENCE</small></div></div>
          <div className="statement-copy"><p className="eyebrow"><i/> THE SILVER OPULENCE STANDARD</p><h2>Crafting high-impact websites and <em>digital authority.</em></h2><p>We don't believe in digital for the sake of digital. We create considered brand experiences that connect with the right audience and give your business room to grow.</p><button className="button button-outline" onClick={() => goTo("contact")}>Build your presence <ArrowUpRight size={16}/></button></div>
        </section>

        <section className="approach section-pad" id="work">
          <div className="section-kicker"><span>03</span><span>HOW WE WORK</span></div>
          <div className="approach-head"><h2>Clear thinking.<br/><em>Beautiful execution.</em></h2><p>Good work starts with listening. Our process keeps the collaboration focused, transparent and purposeful.</p></div>
          <div className="steps">
            <div><span>01 / DISCOVER</span><h3>Understand</h3><p>We get to know your business, audience, goals and the opportunity ahead.</p></div>
            <div><span>02 / DEFINE</span><h3>Shape</h3><p>We build a clear creative direction and digital plan around what matters.</p></div>
            <div><span>03 / CREATE</span><h3>Craft</h3><p>We bring the direction to life through thoughtful design and execution.</p></div>
            <div><span>04 / ELEVATE</span><h3>Grow</h3><p>We help you launch with confidence and identify what comes next.</p></div>
          </div>
        </section>

        <section className="taglines">
          <p className="eyebrow"><i/> THE PROMISE</p>
          <div className="tagline-list">
            <p>Elevating your digital presence.</p>
            <p>Luxury branding, web design, and social strategy.</p>
            <p>Where prestige meets online growth.</p>
            <p>Crafting high-impact websites and digital authority.</p>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-kicker"><span>04</span><span>LET'S CREATE SOMETHING DISTINCTIVE</span></div>
          <div className="contact-grid">
            <div><h2>Your next move<br/>starts <em>here.</em></h2><p className="contact-lead">Tell us what you're building. We'll help you shape the digital presence to match.</p><ul className="contact-details">
                <li><span className="contact-icon"><Mail size={16}/></span><span><small>EMAIL US</small><a href="mailto:opulencesilver@gmail.com">opulencesilver@gmail.com</a></span></li>
                <li><span className="contact-icon"><Phone size={16}/></span><span><small>CALL US</small><a href="tel:+27810102481">081 010 2481</a></span></li>
              </ul><div className="contact-meta"><span>YOUR CREATIVE PARTNER</span><b>Silver Opulence Digital</b><small>A subdivision of Silver Sword Distributors</small></div></div>
            <form className="contact-form" onSubmit={submit} noValidate>
              <label>Your name<input value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Name or business name"/>{errors.name && <small className="error">{errors.name}</small>}</label>
              <label>Email address<input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@company.com"/>{errors.email && <small className="error">{errors.email}</small>}</label>
              <label>What are you interested in?<span className="select-wrap"><select value={form.service} onChange={e => setForm({...form, service:e.target.value})}><option>Brand identity</option><option>Website design & development</option><option>Social media strategy</option><option>Content & creative</option><option>Full digital presence</option><option>Something else</option></select><ChevronDown size={16}/></span></label>
              <label>Tell us about your project<textarea rows="4" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="A few details about your goals, timeline or ideas..."/>{errors.message && <small className="error">{errors.message}</small>}</label>
              <button className="button button-light submit" type="submit">Send an enquiry <Send size={15}/></button>
              {sent && <p className="success"><CheckCircle2 size={16}/> Your email app should open with your enquiry prepared. Please send it to complete the request.</p>}
              <small className="form-note">Your details are used only to respond to your enquiry. This form opens your email app; it does not store submissions.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><img className="brand-bar" src={logoBar} alt="" /><span className="brand-type"><b>SILVER OPULENCE</b><small>DIGITAL</small></span></a>
        <p>Elevating your digital presence.</p>
        <span className="footer-parent">A SUBDIVISION OF SILVER SWORD DISTRIBUTORS</span>
        <span className="copyright">© {new Date().getFullYear()} SILVER OPULENCE DIGITAL. ALL RIGHTS RESERVED.</span>
        <button className="back-top" onClick={() => goTo("home")}>BACK TO TOP ↑</button>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
