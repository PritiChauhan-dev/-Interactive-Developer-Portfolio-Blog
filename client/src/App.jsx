
import './App.css'

import projects from './data/projects'
import skills from './data/skills'
import blogArticles from './data/blogArticles'
import { useState } from 'react'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category))
  ]

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === selectedCategory
        )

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

            <div className="hero-title-row">
              <h1>
                We build digital
                <br />
                experiences with
                <br />
                <span>purpose & passion.</span>
              </h1>

              {/* COMPACT MOBILE ARTWORK */}
              <div className="hero-mobile-art">
                <div className="art-glow"></div>
                <div className="art-ring ring-one"></div>
                <div className="art-ring ring-two"></div>

                <div className="art-core">
                  <div className="core-shape"></div>
                </div>

                <div className="art-orbit-dot"></div>
              </div>
            </div>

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
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="#contact">Contact ↗</a>
            </div>
          </div>

          {/* HERO DIGITAL ARTWORK */}
          <div className="hero-visual">
            <div className="visual-top">
              <span>INDEPENDENT DIGITAL STUDIO</span>
              <span>01 / 04</span>
            </div>

            <div className="visual-center">
              <div className="art-glow"></div>

              <div className="art-ring ring-one"></div>
              <div className="art-ring ring-two"></div>

              <div className="art-core">
                <div className="core-shape"></div>
              </div>

              <div className="art-orbit-dot"></div>

              <div className="art-caption caption-one">
                DESIGN
              </div>

              <div className="art-caption caption-two">
                TECHNOLOGY
              </div>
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
        <section className="projects-section" id="work">
          <div className="section-label">
            <span>02 / SELECTED WORK</span>
            <span>WHAT WE CREATE</span>
          </div>

          <div className="projects-heading">
            <div>
              <p className="projects-eyebrow">
                OUR CREATIVE PORTFOLIO
              </p>

              <h2>
                Ideas transformed
                <br />
                into <span>reality.</span>
              </h2>
            </div>

            <p className="projects-intro">
              A collection of digital experiences, creative ideas
              and solutions built with purpose.
            </p>
          </div>

          {/* PROJECT CATEGORY FILTERS */}
          <div className="project-filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category ? 'active' : ''
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PROJECT CARDS */}
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-top">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <span className="project-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="project-details-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  View Project Details ↗
                </button>
              </article>
            ))}

            {filteredProjects.length === 0 && (
              <p className="empty-projects">
                No projects available in this category.
              </p>
            )}
          </div>
        </section>

        {/* BLOG */}
        <section className="blog-section" id="blog">
          <div className="section-label">
            <span>03 / OUR JOURNAL</span>
            <span>THOUGHTS & PERSPECTIVES</span>
          </div>

          <div className="blog-heading">
            <div>
              <p className="blog-eyebrow">
                INSIDE THE NEXORA MIND
              </p>

              <h2>
                Thoughts, ideas
                <br />
                & <span>technology.</span>
              </h2>
            </div>

            <p className="blog-intro">
              Exploring the latest in development, technology
              and creative thinking through our team's experiences.
            </p>
          </div>

          <div className="blog-grid">
            {blogArticles.map((article, index) => (
              <article className="blog-card" key={article.id}>
                <div className="blog-card-top">
                  <span>{article.category}</span>

                  <span className="blog-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="blog-card-content">
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                </div>

                <div className="blog-card-footer">
                  <span>NEXORA JOURNAL</span>
                  <span className="blog-card-arrow">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-label">
            <span>04 / GET IN TOUCH</span>
            <span>LET'S CONNECT</span>
          </div>

          <div className="contact-content">
            <div className="contact-left">
              <p className="contact-eyebrow">
                HAVE A PROJECT IN MIND?
              </p>

              <h2>
                Let's create
                <br />
                something <span>remarkable.</span>
              </h2>

              <p className="contact-description">
                Have an idea, a project or just want to connect?
                We'd love to hear from you. Let's turn your vision
                into something meaningful.
              </p>

              <a
                href="mailto:hello@example.com"
                className="contact-email"
              >
                hello@example.com ↗
              </a>
            </div>

            <div className="contact-right">
              <div className="contact-info">
                <span>01</span>

                <div>
                  <h3>Start a Conversation</h3>
                  <p>Tell us about your idea or project.</p>
                </div>

                <a href="mailto:hello@example.com">↗</a>
              </div>

              <div className="contact-info">
                <span>02</span>

                <div>
                  <h3>Explore Our Work</h3>
                  <p>Discover our projects and capabilities.</p>
                </div>

                <a href="#work">↗</a>
              </div>

              <div className="contact-info">
                <span>03</span>

                <div>
                  <h3>Meet Our Team</h3>
                  <p>Get to know the people behind NEXORA.</p>
                </div>

                <a href="#about">↗</a>
              </div>
            </div>
          </div>

          <div className="contact-bottom">
            <span>
              GOOD IDEAS START WITH A CONVERSATION.
            </span>

            <span>
              WE'RE READY WHEN YOU ARE ↗
            </span>
          </div>
        </section>

        {/* PROJECT DETAILS MODAL */}
        {selectedProject && (
          <div
            className="project-modal-overlay"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ×
              </button>

              <span className="project-category">
                {selectedProject.category}
              </span>

              <h2>{selectedProject.title}</h2>

              <p>{selectedProject.description}</p>

              <div className="modal-architecture">
                <h3>Project Architecture</h3>

                <p>
                  <strong>Frontend:</strong>{' '}
                  {selectedProject.architecture?.frontend || 'Not specified'}
                </p>

                <p>
                  <strong>Backend:</strong>{' '}
                  {selectedProject.architecture?.backend || 'Not specified'}
                </p>

                <p>
                  <strong>Database:</strong>{' '}
                  {selectedProject.architecture?.database || 'Not specified'}
                </p>
              </div>

              <div className="modal-features">
                <h3>Key Features</h3>

                <ul>
                  {(selectedProject.architecture?.features || []).map(
                    (feature, index) => (
                      <li key={index}>{feature}</li>
                    )
                  )}
                </ul>
              </div>

              <button
                type="button"
                className="project-details-btn"
                onClick={() => setSelectedProject(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        )}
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
