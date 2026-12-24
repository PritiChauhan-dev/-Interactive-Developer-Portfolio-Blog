
import './App.css'

import projects from './data/projects'
import skills from './data/skills'
import blogArticles from './data/blogArticles'

function App() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          NEXORA<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#blog">Blog</a>
        </nav>

        <a href="#contact" className="nav-cta">
          Let's Talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              CREATIVE DIGITAL STUDIO
            </div>

            <p className="hero-eyebrow">
              IDEAS. CODE. EXPERIENCES.
            </p>

            <h1>
              We build digital
              <br />
              experiences with
              <br />
              <span>purpose & passion.</span>
            </h1>

            <p className="hero-description">
              We are a creative team passionate about designing
              and developing modern digital experiences.
              We transform ideas into meaningful solutions
              through design and technology.
            </p>

            <div className="hero-actions">
              <a href="#work" className="primary-btn">
                Explore Our Work ↗
              </a>

              <a href="#about" className="secondary-btn">
                Discover NEXORA
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href="#contact">Contact ↗</a>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hero-visual">
            <div className="visual-top">
              <span>INDEPENDENT DIGITAL STUDIO</span>
              <span>01 / 04</span>
            </div>

            <div className="visual-center">
              <div className="visual-orbit orbit-one"></div>
              <div className="visual-orbit orbit-two"></div>
              <div className="visual-monogram">N.</div>
            </div>

            <div className="visual-bottom">
              <span>DESIGN. DEVELOP. INNOVATE.</span>
              <span>EST. 2026</span>
            </div>
          </div>

          <div className="hero-footer">
            <span>BASED IN INDIA</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT + SKILLS */}
        <section className="about-section" id="about">
          <div className="section-label">
            <span>01 / ABOUT US</span>
            <span>WHO WE ARE</span>
          </div>

          <div className="about-content">
            <h2>
              We don't just build websites.
              <br />
              We create <span>digital experiences.</span>
            </h2>

            <div className="about-description">
              <p>
                NEXORA is a collaborative team of passionate
                developers focused on creating modern,
                responsive and user-friendly digital products.
              </p>

              <p>
                We believe in thoughtful design, clean code
                and technology that makes a meaningful difference.
              </p>

              <a href="#contact" className="text-link">
                Let's create something together ↗
              </a>
            </div>
          </div>

          <div className="skills-area">
            <h3>Our Skills & Technologies</h3>

            <div className="data-grid">
              {skills.map((skill) => (
                <div className="data-card" key={skill.id}>
                  <h4>{skill.name}</h4>
                  <p>{skill.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="placeholder-section" id="work">
          <span>02 / SELECTED WORK</span>
          <h2>Ideas transformed into reality.</h2>
          <p>Explore our creative projects and digital solutions.</p>

          <div className="data-grid">
            {projects.map((project) => (
              <article className="data-card" key={project.id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p>
                  <strong>Technologies:</strong>{' '}
                  {project.technologies.join(', ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* BLOG */}
        <section className="placeholder-section" id="blog">
          <span>03 / OUR JOURNAL</span>
          <h2>Thoughts, ideas & technology.</h2>
          <p>Knowledge, experiences and insights from our team.</p>

          <div className="data-grid">
            {blogArticles.map((article) => (
              <article className="data-card" key={article.id}>
                <p className="card-category">{article.category}</p>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="placeholder-section" id="contact">
          <span>04 / GET IN TOUCH</span>
          <h2>Have an idea? Let's build it.</h2>

          <a href="mailto:hello@example.com" className="primary-btn">
            Start a Conversation ↗
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <span>© 2026 NEXORA. ALL RIGHTS RESERVED.</span>
        <span>IDEAS. CODE. EXPERIENCES.</span>
      </footer>
    </>
  )
}

export default App
