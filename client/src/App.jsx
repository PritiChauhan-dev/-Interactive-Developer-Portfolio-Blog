import './App.css'

import projects from './data/projects'
import skills from './data/skills'
import blogArticles from './data/blogArticles'
import { useState } from 'react'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [blogSearch, setBlogSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState('All')
  const [activeProfileTab, setActiveProfileTab] = useState('Skills')
  const [selectedSkillCategory, setSelectedSkillCategory] = useState('All')

  const categories = [
    'All',
    ...new Set(projects.map((project) => project.category))
  ]

  const skillCategories = [
    'All',
    ...new Set(skills.map((skill) => skill.category))
  ]

  const filteredSkills =
    selectedSkillCategory === 'All'
      ? skills
      : skills.filter(
          (skill) => skill.category === selectedSkillCategory
        )

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === selectedCategory
        )

  const blogTags = [
    'All',
    ...new Set(blogArticles.flatMap((article) => article.tags || []))
  ]

  const normalizedBlogSearch = blogSearch.trim().toLowerCase()

  const filteredArticles = blogArticles.filter((article) => {
    const searchableText = [
      article.title,
      article.excerpt,
      article.category,
      article.author,
      article.content,
      ...(article.tags || [])
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesSearch = searchableText.includes(normalizedBlogSearch)
    const matchesTag =
      selectedTag === 'All' || (article.tags || []).includes(selectedTag)

    return matchesSearch && matchesTag
  })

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

        {/* ABOUT + PROFILE */}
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

          {/* INTERACTIVE PROFILE */}
          <div className="profile-tabs-section">
            <div className="profile-tabs">
              <button
                className={activeProfileTab === 'Skills' ? 'active' : ''}
                onClick={() => setActiveProfileTab('Skills')}
              >
                Technical Skills <span>01</span>
              </button>

              <button
                className={activeProfileTab === 'Education' ? 'active' : ''}
                onClick={() => setActiveProfileTab('Education')}
              >
                Education <span>02</span>
              </button>

              <button
                className={activeProfileTab === 'Awards' ? 'active' : ''}
                onClick={() => setActiveProfileTab('Awards')}
              >
                Achievements <span>03</span>
              </button>
            </div>

            {/* SKILLS */}
            {activeProfileTab === 'Skills' && (
              <div className="tab-content nexora-skills">
                <div className="nexora-skills-heading">
                  <div className="nexora-skills-intro">
                    <p className="nexora-skills-eyebrow">
                      01 / TECHNICAL EXPERTISE
                    </p>

                    <h3>
                      Turning knowledge into
                      <br />
                      <span>possibilities.</span>
                    </h3>

                    <p className="nexora-skills-description">
                      Our technology stack and the tools we use
                      to transform ideas into digital experiences.
                    </p>
                  </div>

                  <div className="nexora-skills-total">
                    <strong>
                      {String(skills.length).padStart(2, '0')}
                    </strong>
                    <span>TECHNOLOGIES</span>
                  </div>
                </div>

                <div
                  className="nexora-skill-filters"
                  aria-label="Filter skills"
                >
                  {skillCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      className={
                        selectedSkillCategory === category
                          ? 'active'
                          : ''
                      }
                      onClick={() =>
                        setSelectedSkillCategory(category)
                      }
                      aria-pressed={
                        selectedSkillCategory === category
                      }
                    >
                      {category === 'All' ? 'All Skills' : category}
                    </button>
                  ))}
                </div>

                <div className="nexora-skills-grid">
                  {filteredSkills.map((skill, index) => {
                    const levelLabel =
                      skill.level >= 80
                        ? 'ADVANCED'
                        : skill.level >= 60
                          ? 'INTERMEDIATE'
                          : 'DEVELOPING'

                    return (
                      <article
                        className="nexora-skill-card"
                        key={skill.id}
                      >
                        <div className="nexora-skill-card-top">
                          <span>
                            SKILL /{' '}
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="nexora-skill-category">
                            {skill.category}
                          </span>
                        </div>

                        <div className="nexora-skill-info">
                          <h4>{skill.name}</h4>
                          <strong>{skill.level}%</strong>
                        </div>

                        <div
                          className="nexora-skill-track"
                          role="progressbar"
                          aria-label={`${skill.name} skill level`}
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <span
                            className="nexora-skill-fill"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>

                        <div className="nexora-skill-footer">
                          <span>PROGRESS INDICATOR</span>
                          <span>{levelLabel}</span>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {filteredSkills.length === 0 && (
                  <p className="nexora-skills-empty">
                    No skills available in this category.
                  </p>
                )}

                <div className="nexora-skills-note">
                  <span></span>
                  Skill percentages are illustrative indicators
                  from the current project data.
                </div>
              </div>
            )}

            {/* EDUCATION */}
            {activeProfileTab === 'Education' && (
              <div className="tab-content education-area">
                <div className="education-heading">
                  <div>
                    <p className="projects-eyebrow">
                      02 / EDUCATION & DEVELOPMENT
                    </p>

                    <h3>
                      The journey behind{' '}
                      <span>our growth.</span>
                    </h3>

                    <p>
                      Every milestone represents curiosity,
                      learning and the experience of building
                      something meaningful.
                    </p>
                  </div>

                  <div className="education-side-label">
                    <span>LEARN</span>
                    <span>BUILD</span>
                    <span>GROW</span>
                  </div>
                </div>

                <div className="education-timeline">
                  <article className="timeline-item">
                    <div className="timeline-marker-wrap">
                      <span className="timeline-marker">01</span>
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-top">
                        <span className="timeline-label">
                          FOUNDATION
                        </span>
                        <span className="timeline-status">
                          MILESTONE 01
                        </span>
                      </div>

                      <h4>Academic Foundation</h4>

                      <p>
                        Building a strong foundation in computer
                        science, programming concepts, logical
                        thinking and problem-solving.
                      </p>

                      <div className="timeline-tags">
                        <span>Computer Science</span>
                        <span>Programming</span>
                        <span>Problem Solving</span>
                      </div>
                    </div>
                  </article>

                  <article className="timeline-item">
                    <div className="timeline-marker-wrap">
                      <span className="timeline-marker">02</span>
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-top">
                        <span className="timeline-label">
                          DEVELOPMENT
                        </span>
                        <span className="timeline-status">
                          MILESTONE 02
                        </span>
                      </div>

                      <h4>Web Development Learning</h4>

                      <p>
                        Exploring frontend technologies, responsive
                        interfaces, modern frameworks and database
                        fundamentals through practical learning.
                      </p>

                      <div className="timeline-tags">
                        <span>HTML & CSS</span>
                        <span>JavaScript</span>
                        <span>React</span>
                      </div>
                    </div>
                  </article>

                  <article className="timeline-item">
                    <div className="timeline-marker-wrap">
                      <span className="timeline-marker">03</span>
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-top">
                        <span className="timeline-label">
                          PRACTICAL EXPERIENCE
                        </span>
                        <span className="timeline-status">
                          MILESTONE 03
                        </span>
                      </div>

                      <h4>Collaborative Project Development</h4>

                      <p>
                        Applying technical knowledge through teamwork,
                        project workflows, interface development
                        and creative problem-solving.
                      </p>

                      <div className="timeline-tags">
                        <span>Teamwork</span>
                        <span>UI Development</span>
                        <span>Project Building</span>
                      </div>
                    </div>
                  </article>

                  <article className="timeline-item timeline-current">
                    <div className="timeline-marker-wrap">
                      <span className="timeline-marker">04</span>
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-top">
                        <span className="timeline-label">
                          CONTINUOUS GROWTH
                        </span>
                        <span className="timeline-status">
                          CURRENT JOURNEY
                        </span>
                      </div>

                      <h4>Learning Through Innovation</h4>

                      <p>
                        Continuing to explore new technologies,
                        improve development practices and create
                        better digital experiences.
                      </p>

                      <div className="timeline-tags">
                        <span>Innovation</span>
                        <span>Experimentation</span>
                        <span>Growth</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            )}

            {/* ACHIEVEMENTS */}
            {activeProfileTab === 'Awards' && (
              <div className="tab-content achievements-area">
                <div className="education-heading">
                  <div>
                    <p className="projects-eyebrow">
                      03 / OUR MILESTONES
                    </p>

                    <h3>
                      Achievements & <span>Experience.</span>
                    </h3>

                    <p>
                      Highlights from our learning and
                      development journey.
                    </p>
                  </div>
                </div>

                <div className="achievements-grid">
                  <article className="achievement-card">
                    <span>01 / INTERNSHIP</span>
                    <h4>Full-Stack Web Development</h4>
                    <p>
                      Worked on backend development, REST APIs,
                      database integration and deployment.
                    </p>
                  </article>

                  <article className="achievement-card">
                    <span>02 / PROJECT</span>
                    <h4>MOM's Cafe & Bakery</h4>
                    <p>
                      Developed a backend system with MongoDB,
                      Express.js and Node.js.
                    </p>
                  </article>

                  <article className="achievement-card">
                    <span>03 / COLLABORATION</span>
                    <h4>Team Portfolio Development</h4>
                    <p>
                      Collaborated on an interactive developer
                      portfolio and blog website.
                    </p>
                  </article>
                </div>
              </div>
            )}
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

        {/* BLOG */ }
        <section className="blog-section" id="blog">
          <div className="section-label">
            <span>03 / OUR JOURNAL</span>
            <span>THOUGHTS & PERSPECTIVES</span>
          </div>

          {selectedArticle ? (
            <article className="article-reader">
              <button
                type="button"
                className="article-back-btn"
                onClick={() => setSelectedArticle(null)}
              >
                ← Back to Journal
              </button>

              <div className="article-cover">
                <div className="article-cover-glow"></div>
                <span className="article-cover-label">
                  NEXORA / JOURNAL
                </span>
                <span className="article-cover-category">
                  {selectedArticle.category}
                </span>
                <div className="article-cover-title">
                  <span>INSIGHTS & IDEAS</span>
                  <strong>{selectedArticle.category}</strong>
                </div>
              </div>

              <div className="article-reader-header">
                <div className="article-meta">
                  <span>{selectedArticle.category}</span>
                  <span>{selectedArticle.readTime || '3 min read'}</span>
                  <span>
                    {new Date(
                      selectedArticle.date + 'T00:00:00'
                    ).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                <h1>{selectedArticle.title}</h1>

                <p className="article-excerpt">
                  {selectedArticle.excerpt}
                </p>

                <div className="article-author">
                  <div className="article-author-avatar">
                    {selectedArticle.author?.charAt(0) || 'N'}
                  </div>
                  <div>
                    <strong>
                      {selectedArticle.author || 'NEXORA Team'}
                    </strong>
                    <span>Author · NEXORA Journal</span>
                  </div>
                </div>
              </div>

              <div className="article-divider"></div>

              <div className="article-body">
                {(selectedArticle.content || '')
                  .split('\n\n')
                  .filter(Boolean)
                  .map((paragraph, index) => {
                    const heading = paragraph.startsWith('## ')

                    return heading ? (
                      <h2 key={index}>
                        {paragraph.replace('## ', '')}
                      </h2>
                    ) : (
                      <p key={index}>{paragraph}</p>
                    )
                  })}
              </div>

              <div className="article-tags">
                <span>EXPLORE TOPICS</span>
                <div>
                  {(selectedArticle.tags || []).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="article-back-bottom"
                onClick={() => setSelectedArticle(null)}
              >
                ← Back to all articles
              </button>
            </article>
          ) : (
            <>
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

              {/* BLOG SEARCH */}
              <div className="blog-search">
                <input
                  type="text"
                  placeholder="Search articles by title, topic or keyword..."
                  value={blogSearch}
                  onChange={(e) => setBlogSearch(e.target.value)}
                />
              </div>

              {/* BLOG TAG FILTERS */}
              <div className="blog-filters">
                {blogTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={selectedTag === tag ? 'active' : ''}
                    onClick={() => setSelectedTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* BLOG RESULTS */}
              <div className="blog-grid">
                {filteredArticles.map((article, index) => (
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
                      <span>
                        {article.readTime || '3 min read'}
                      </span>

                      <button
                        type="button"
                        className="blog-read-btn"
                        onClick={() => {
                          setSelectedArticle(article)
                          document.getElementById('blog')?.scrollIntoView({
                            behavior: 'smooth'
                          })
                        }}
                        aria-label={`Read ${article.title}`}
                      >
                        Read Article <span>↗</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* EMPTY RESULTS */}
              {filteredArticles.length === 0 && (
                <p className="empty-blog">
                  No articles found. Try another search or tag.
                </p>
              )}
            </>
          )}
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
