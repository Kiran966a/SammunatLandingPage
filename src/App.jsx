import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = ["about", "services", "contact"];
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 200) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <div className="logo">Sammunat</div>

          <ul className="nav-links">
            <li className={active === "about" ? "active" : ""}>
              <a href="#about">About</a>
            </li>
            <li className={active === "services" ? "active" : ""}>
              <a href="#services">Services</a>
            </li>
            <li className={active === "contact" ? "active" : ""}>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <div
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>
            We design and build
            <br /> digital experiences
          </h1>
          <p>
            Sammunat is a US-based technology company focused on thoughtful,
            scalable digital products for modern businesses.
          </p>
          <button>Start a conversation</button>
        </div>
      </section>

      <section className="section" id="about">
        <h2>About Sammunat</h2>
        <p className="text">
          We partner with teams and founders to design, build, and scale
          digital products. Our focus is clarity, usability, and long-term
          value — not just shipping features.
        </p>
      </section>
      <section className="section light" id="services">
        <h2>What we do</h2>
        <div className="cards">
          <div className="card">
            <h3>Web Development</h3>
            <p>
              Scalable, modern web applications built with performance
              and maintainability in mind.
            </p>
          </div>
          <div className="card">
            <h3>Product Design</h3>
            <p>
              Clean, intuitive interfaces that balance aesthetics
              with usability.
            </p>
          </div>
          <div className="card">
            <h3>Consulting</h3>
            <p>
              Technical guidance and architectural decisions to help
              teams move faster with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2>Let's work together</h2>
        <p className="text">
          Have a project in mind or just want to talk?  
          Drop us a message and we'll get back to you.
        </p>

        <form className="contact-form">
          <input type="text" placeholder="Your name" />
          <input type="email" placeholder="Your email" />
          <textarea placeholder="Your message"></textarea>
          <button type="button">Send message</button>
        </form>
      </section>
      <footer className="footer">
        © 2025 Sammunat · Landing page by Kiran Solanki
      </footer>
    </>
  );
}
