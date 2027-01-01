
import './App.css'

import projects from './data/projects'
import skills from './data/skills'
import blogArticles from './data/blogArticles'
import { useState, useEffect } from 'react'

function App() {
  // MAIN WEBSITE STATES
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [activeProfileTab, setActiveProfileTab] = useState('Skills')
  const [blogSearch, setBlogSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState('All')

  // BLOG ARTICLES STATE
  const [articles, setArticles] = useState(blogArticles)

  // BLOG TAGS
  const blogTags = [
    'All',
    ...new Set(articles.flatMap((article) => article.tags || []))
  ]

  // BLOG SEARCH AND TAG FILTERING
  const filteredArticles = articles.filter((article) => {
    const searchText = blogSearch.toLowerCase()

    const matchesSearch =
      (article.title || '').toLowerCase().includes(searchText) ||
      (article.excerpt || '').toLowerCase().includes(searchText) ||
      (article.content || '').toLowerCase().includes(searchText) ||
      (article.category || '').toLowerCase().includes(searchText) ||
      (article.tags || []).some((tag) =>
        tag.toLowerCase().includes(searchText)
      )

    const matchesTag =
      selectedTag === 'All' ||
      (article.tags || []).includes(selectedTag)

    return matchesSearch && matchesTag
  })

  // CONTACT FORM STATES
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [contactFeedback, setContactFeedback] = useState('')

  // ADMIN STUDIO STATES
  const [showAdmin, setShowAdmin] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)

  const [adminMessage, setAdminMessage] = useState({
    type: '',
    text: ''
  })

  const [articleForm, setArticleForm] = useState({
    title: '',
    category: 'Web Development',
    coverUrl: '',
    excerpt: '',
    content: ''
  })

  const articleCategories = [
    'Web Development',
    'Technology',
    'UI / UX Design',
    'Programming',
    'Career & Learning',
    'Innovation'
  ]

  // FETCH PUBLISHED BLOG ARTICLES FROM THE BACKEND
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/blogs')
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch blog articles.')
        }

        if (Array.isArray(data)) {
          const formattedArticles = data.map((article) => ({
            ...article,
            date: article.createdAt
              ? new Date(article.createdAt).toISOString().slice(0, 10)
              : article.date
          }))

          setArticles(formattedArticles)
        }
      } catch (error) {
        console.error('Error fetching blog articles:', error)
      }
    }

    fetchArticles()
  }, [])

  // UPDATE ARTICLE FORM
  const updateArticleField = (field, value) => {
    setArticleForm((previous) => ({
      ...previous,
      [field]: value
    }))

    setAdminMessage({
      type: '',
      text: ''
    })
  }
  // CONTACT FORM — opens the visitor's email application
  const handleContactSubmit = (event) => {
    event.preventDefault()

    const { name, email, subject, message } = contactForm

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setContactFeedback('Please complete all required fields.')
      return
    }

    const emailSubject = encodeURIComponent(subject.trim())
    const emailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    )

    setContactFeedback('Your email application is opening with your message.')

    window.location.href =
      `mailto:hello@example.com?subject=${emailSubject}&body=${emailBody}`
  }

  // SAVE DRAFT / PUBLISH ARTICLE
  const handleArticleSave = async (status) => {
    const {
      title,
      category,
      excerpt,
      content,
      coverUrl
    } = articleForm

    if (!title.trim()) {
      setAdminMessage({
        type: 'error',
        text: 'Please enter an article title.'
      })
      return
    }

    if (
      status === 'published' &&
      (!category || !excerpt.trim() || !content.trim())
    ) {
      setAdminMessage({
        type: 'error',
        text: 'Please complete the category, excerpt and article content before publishing.'
      })
      return
    }

    const words = content.trim().split(/\s+/).filter(Boolean)

    const newArticle = {
      title: title.trim(),
      category,
      excerpt: excerpt.trim(),
      content: content.trim(),
      coverUrl: coverUrl.trim(),
      author: 'NEXORA Team',
      readTime: `${Math.max(1, Math.ceil(words.length / 200))} min read`,
      tags: [category, 'NEXORA'],
      status
    }

    try {
      const response = await fetch('http://localhost:5000/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newArticle)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save article.')
      }

      const savedArticle = {
        ...data.blog,
        date: data.blog?.createdAt
          ? new Date(data.blog.createdAt).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10)
      }

      setArticles((previous) => [savedArticle, ...previous])

      setAdminMessage({
        type: 'success',
        text: status === 'published'
          ? 'Your article has been published successfully!'
          : 'Your draft has been saved successfully!'
      })

      setArticleForm({
        title: '',
        category: 'Web Development',
        coverUrl: '',
        excerpt: '',
        content: ''
      })

      setPreviewMode(false)

    } catch (error) {
      console.error('Error saving article:', error)

      setAdminMessage({
        type: 'error',
        text: error.message || 'Unable to save article. Please try again.'
      })
    }
  }

  // PROJECT FILTERS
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

  // ARTICLE DATE FORMAT
  const formatArticleDate = (date) => {
    if (!date) return 'Recently published'

    const parsedDate = new Date(`${date}T00:00:00`)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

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

        <button
          type="button"
          className="nav-cta admin-nav-btn"
          onClick={() => {
            setShowAdmin((previous) => !previous)
            setSelectedArticle(null)

            setTimeout(() => {
              document.getElementById('admin-editor')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              })
            }, 100)
          }}
        >
          {showAdmin ? 'Close Editor' : 'Admin Studio'} ↗
        </button>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => {
            const nextTheme =
              document.documentElement.dataset.theme === 'light'
                ? 'dark'
                : 'light'

            document.documentElement.dataset.theme = nextTheme
            localStorage.setItem('nexora-theme', nextTheme)
          }}
          aria-label="Toggle color theme"
        >
          <span className="theme-toggle-icon">
            {document.documentElement.dataset.theme === 'light' ? '☾' : '☀'}
          </span>
          <span className="theme-toggle-label">
            Change Theme
          </span>
        </button>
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

          {/* INTERACTIVE PROFILE TABS */}
          <div className="profile-tabs-section">
            <div className="profile-tabs">
              <button
                type="button"
                className={activeProfileTab === 'Skills' ? 'active' : ''}
                onClick={() => setActiveProfileTab('Skills')}
              >
                Technical Skills
              </button>

              <button
                type="button"
                className={activeProfileTab === 'Education' ? 'active' : ''}
                onClick={() => setActiveProfileTab('Education')}
              >
                Education
              </button>

              <button
                type="button"
                className={activeProfileTab === 'Awards' ? 'active' : ''}
                onClick={() => setActiveProfileTab('Awards')}
              >
                Achievements
              </button>
            </div>

            {/* SKILLS TAB */}
            {activeProfileTab === 'Skills' && (
              <div className="tab-content skills-area">
                <div className="skills-heading">
                  <p className="projects-eyebrow">OUR EXPERTISE</p>

                  <h3>
                    Skills that bring <span>ideas to life.</span>
                  </h3>

                  <p>
                    Technologies and tools our team uses to create
                    meaningful digital experiences.
                  </p>
                </div>

                <div className="skills-progress-grid">
                  {skills.map((skill) => (
                    <div className="skill-progress-card" key={skill.id}>
                      <div className="skill-progress-info">
                        <div>
                          <h4>{skill.name}</h4>
                          <span>{skill.category}</span>
                        </div>

                        <strong>{skill.level}%</strong>
                      </div>

                      <div className="skill-progress-track">
                        <div
                          className="skill-progress-fill"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EDUCATION TAB */}
            {activeProfileTab === 'Education' && (
              <div className="tab-content education-area">
                <div className="education-heading">
                  <p className="projects-eyebrow">OUR LEARNING JOURNEY</p>

                  <h3>
                    Education & <span>Growth.</span>
                  </h3>

                  <p>
                    A continuous journey of learning, collaboration
                    and building practical experience.
                  </p>
                </div>

                <div className="education-timeline">
                  <article className="timeline-item">
                    <span className="timeline-marker"></span>

                    <div className="timeline-content">
                      <span className="timeline-label">
                        01 / FOUNDATION
                      </span>

                      <h4>Academic Foundation</h4>

                      <p>
                        Building a strong foundation in computer science,
                        programming concepts and problem-solving.
                      </p>
                    </div>
                  </article>

                  <article className="timeline-item">
                    <span className="timeline-marker"></span>

                    <div className="timeline-content">
                      <span className="timeline-label">
                        02 / DEVELOPMENT
                      </span>

                      <h4>Web Development Learning</h4>

                      <p>
                        Exploring frontend technologies, responsive design,
                        modern frameworks and database fundamentals.
                      </p>
                    </div>
                  </article>

                  <article className="timeline-item">
                    <span className="timeline-marker"></span>

                    <div className="timeline-content">
                      <span className="timeline-label">
                        03 / PRACTICAL EXPERIENCE
                      </span>

                      <h4>Collaborative Project Development</h4>

                      <p>
                        Applying technical knowledge through teamwork,
                        real-world project workflows and creative
                        problem-solving.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            )}

            {/* ACHIEVEMENTS TAB */}
            {activeProfileTab === 'Awards' && (
              <div className="tab-content achievements-area">
                <div className="education-heading">
                  <p className="projects-eyebrow">OUR MILESTONES</p>

                  <h3>
                    Achievements & <span>Experience.</span>
                  </h3>

                  <p>
                    Highlights from our learning and development journey.
                  </p>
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

        {/* BLOG / JOURNAL */}
        <section className="blog-section" id="blog">
          <div className="section-label">
            <span>03 / OUR JOURNAL</span>
            <span>THOUGHTS & PERSPECTIVES</span>
          </div>

          {selectedArticle ? (
            /* SINGLE ARTICLE READER */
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

                {selectedArticle.coverUrl && (
                  <img
                    src={selectedArticle.coverUrl}
                    alt={`${selectedArticle.title} cover`}
                    className="article-reader-image"
                  />
                )}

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

                  <span>
                    {selectedArticle.readTime || '3 min read'}
                  </span>

                  <span>
                    {formatArticleDate(selectedArticle.date)}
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
                  placeholder="Search articles, topics or keywords..."
                  value={blogSearch}
                  onChange={(event) => setBlogSearch(event.target.value)}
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

              {/* FILTERED BLOG ARTICLES */}


              {/* FILTERED BLOG ARTICLES */}
              <div className="blog-grid">
                {filteredArticles
                  .filter((article) => article.status !== 'draft')
                  .map((article, index) => (
                    <article className="blog-card" key={article._id || article.id}>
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
                        <span>{article.readTime || '3 min read'}</span>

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

                {filteredArticles.filter(
                  (article) => article.status !== 'draft'
                ).length === 0 && (
                    <p className="empty-projects">
                      No articles found. Try another search or tag.
                    </p>
                  )}
              </div>
            </>
          )}
        </section>

        {/* DAY 14 — ADMIN STUDIO */}
        {
          showAdmin && (
            <section className="admin-editor-section" id="admin-editor">
              <div className="section-label">
                <span>05 / ADMIN WORKSPACE</span>
                <span>NEXORA JOURNAL MANAGEMENT</span>
              </div>

              <div className="admin-editor-heading">
                <div>
                  <p className="admin-eyebrow">
                    CONTENT MANAGEMENT / 2026
                  </p>

                  <h2>
                    Create something <span>worth reading.</span>
                  </h2>

                  <p>
                    Write, preview and prepare your next story for the
                    NEXORA Journal.
                  </p>
                </div>

                <div className="admin-status">
                  <span className="admin-status-dot"></span>
                  EDITOR WORKSPACE
                </div>
              </div>

              <div className="admin-editor-layout">
                {/* ARTICLE FORM */}
                <form
                  className="admin-form"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <div className="admin-form-top">
                    <span>01 / ARTICLE DETAILS</span>
                    <span>CONTENT EDITOR</span>
                  </div>

                  <label htmlFor="article-title">
                    Article title
                  </label>

                  <input
                    id="article-title"
                    type="text"
                    placeholder="Enter an engaging article title..."
                    value={articleForm.title}
                    onChange={(event) =>
                      updateArticleField('title', event.target.value)
                    }
                  />

                  <label htmlFor="article-category">
                    Category
                  </label>

                  <select
                    id="article-category"
                    value={articleForm.category}
                    onChange={(event) =>
                      updateArticleField('category', event.target.value)
                    }
                  >
                    {articleCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="article-cover">
                    Cover image URL
                  </label>

                  <input
                    id="article-cover"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={articleForm.coverUrl}
                    onChange={(event) =>
                      updateArticleField('coverUrl', event.target.value)
                    }
                  />

                  {articleForm.coverUrl.trim() && (
                    <div className="admin-cover-preview">
                      <img
                        src={articleForm.coverUrl}
                        alt="Article cover preview"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>
                  )}

                  <label htmlFor="article-excerpt">
                    Short description
                  </label>

                  <textarea
                    id="article-excerpt"
                    rows="3"
                    placeholder="Write a short introduction for your article..."
                    value={articleForm.excerpt}
                    onChange={(event) =>
                      updateArticleField('excerpt', event.target.value)
                    }
                  />

                  <label htmlFor="article-content">
                    Article content
                  </label>

                  <textarea
                    id="article-content"
                    className="admin-content-input"
                    rows="13"
                    placeholder={'Start writing your article here...\n\nUse ## Heading on a separate line to create a section heading.'}
                    value={articleForm.content}
                    onChange={(event) =>
                      updateArticleField('content', event.target.value)
                    }
                  />

                  <div className="admin-editor-count">
                    <span>
                      {articleForm.content.trim()
                        ? articleForm.content.trim().split(/\s+/).filter(Boolean).length
                        : 0} WORDS
                    </span>

                    <span>
                      ~{Math.max(
                        1,
                        Math.ceil(
                          articleForm.content.trim().split(/\s+/).filter(Boolean).length / 200
                        )
                      )} MIN READ
                    </span>
                  </div>

                  {adminMessage.text && (
                    <div
                      className={`admin-feedback ${adminMessage.type}`}
                      role="status"
                      aria-live="polite"
                    >
                      {adminMessage.text}
                    </div>
                  )}

                  <div className="admin-actions">
                    <button
                      type="button"
                      className="admin-preview-btn"
                      onClick={() => setPreviewMode((previous) => !previous)}
                    >
                      {previewMode ? 'Close Preview' : 'Preview Article'}
                    </button>

                    <button
                      type="button"
                      className="admin-draft-btn"
                      onClick={() => handleArticleSave('draft')}
                    >
                      Save Draft
                    </button>

                    <button
                      type="button"
                      className="admin-publish-btn"
                      onClick={() => handleArticleSave('published')}
                    >
                      Publish Article ↗
                    </button>
                  </div>
                </form>

                {/* LIVE ARTICLE PREVIEW */}
                <aside className="admin-preview-panel">
                  <div className="admin-preview-top">
                    <span>02 / LIVE PREVIEW</span>
                    <span>JOURNAL VIEW</span>
                  </div>

                  {previewMode && (
                    <div className="admin-preview-live">
                      <span className="admin-live-dot"></span>
                      LIVE PREVIEW
                    </div>
                  )}

                  {articleForm.coverUrl.trim() && (
                    <div className="admin-preview-image">
                      <img
                        src={articleForm.coverUrl}
                        alt="Article preview cover"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>
                  )}

                  <span className="admin-preview-category">
                    {articleForm.category || 'ARTICLE CATEGORY'}
                  </span>

                  <h3>
                    {articleForm.title ||
                      'Your article title will appear here.'}
                  </h3>

                  <p className="admin-preview-excerpt">
                    {articleForm.excerpt ||
                      'Your article introduction will appear here as you write.'}
                  </p>

                  <div className="admin-preview-divider"></div>

                  <div className="admin-preview-author">
                    <span className="admin-author-avatar">N</span>

                    <div>
                      <strong>NEXORA Team</strong>
                      <span>Journal Contributor</span>
                    </div>
                  </div>

                  <div className="admin-preview-content">
                    {articleForm.content
                      ? articleForm.content
                        .split('\n\n')
                        .filter(Boolean)
                        .map((paragraph, index) =>
                          paragraph.startsWith('## ') ? (
                            <h4 key={index}>
                              {paragraph.replace('## ', '')}
                            </h4>
                          ) : (
                            <p key={index}>{paragraph}</p>
                          )
                        )
                      : (
                        <p>
                          Your article content preview will appear here.
                        </p>
                      )}
                  </div>

                  <div className="admin-preview-footer">
                    <span>END OF PREVIEW</span>
                    <span>NEXORA / JOURNAL</span>
                  </div>
                </aside>
              </div>
            </section>
          )
        }

        {/* DAY 15 — HIRE ME / CONTACT */}
        <section className="hire-contact-section" id="contact">
          <div className="section-label">
            <span>04 / LET'S CONNECT</span>
            <span>HAVE SOMETHING IN MIND?</span>
          </div>

          <div className="hire-contact-heading">
            <p className="hire-contact-eyebrow">YOUR NEXT IDEA STARTS HERE</p>
            <h2>
              Let's build something
              <br />
              <span>worth remembering.</span>
            </h2>
            <p>
              Have a project, an opportunity, or an interesting idea?
              Tell us about it. We'd love to hear from you.
            </p>
          </div>

          <div className="hire-contact-layout">
            <div className="hire-contact-copy">
              <div className="hire-resume-card">
                <div className="hire-resume-top">
                  <span>NEXORA / CREATIVE DIGITAL TEAM</span>
                  <span className="hire-availability">
                    <i aria-hidden="true"></i> OPEN TO COLLABORATION
                  </span>
                </div>

                <div className="hire-resume-main">
                  <p className="hire-resume-label">DESIGN. DEVELOP. DELIVER.</p>
                  <h3>
                    Building digital
                    <br />
                    experiences that matter.
                  </h3>
                  <p>
                    A collaborative development team focused on modern
                    websites, thoughtful interfaces and meaningful
                    digital solutions.
                  </p>
                </div>

                <div className="hire-resume-skills">
                  <span>React Development</span>
                  <span>Frontend Engineering</span>
                  <span>UI / UX Design</span>
                  <span>Responsive Websites</span>
                </div>

                <div className="hire-resume-bottom">
                  <span>LET'S WORK TOGETHER</span>
                  <a href="mailto:hello@example.com?subject=Resume%20Request">
                    REQUEST RESUME ↗
                  </a>
                </div>
              </div>

              <div className="hire-contact-email-block">
                <span>DIRECT EMAIL</span>
                <a href="mailto:hello@example.com">hello@example.com ↗</a>
              </div>

              <div className="hire-contact-note">
                <span>01 —</span>
                <p>Good communication creates great collaborations.</p>
              </div>
            </div>

            <form className="hire-contact-form" onSubmit={handleContactSubmit}>
              <div className="hire-form-header">
                <span>02 / START A PROJECT</span>
                <h3>Send us a message.</h3>
                <p>Share a few details and let's start a conversation.</p>
              </div>

              <div className="hire-form-grid">
                <label className="hire-form-field">
                  <span>YOUR NAME *</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={contactForm.name}
                    onChange={(event) =>
                      setContactForm((previous) => ({
                        ...previous,
                        name: event.target.value
                      }))
                    }
                    required
                  />
                </label>

                <label className="hire-form-field">
                  <span>EMAIL ADDRESS *</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={contactForm.email}
                    onChange={(event) =>
                      setContactForm((previous) => ({
                        ...previous,
                        email: event.target.value
                      }))
                    }
                    required
                  />
                </label>
              </div>

              <label className="hire-form-field">
                <span>SUBJECT *</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={contactForm.subject}
                  onChange={(event) =>
                    setContactForm((previous) => ({
                      ...previous,
                      subject: event.target.value
                    }))
                  }
                  required
                />
              </label>

              <label className="hire-form-field">
                <span>YOUR MESSAGE *</span>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project or idea..."
                  value={contactForm.message}
                  onChange={(event) =>
                    setContactForm((previous) => ({
                      ...previous,
                      message: event.target.value
                    }))
                  }
                  required
                />
              </label>

              {contactFeedback && (
                <p className="hire-form-feedback" role="status" aria-live="polite">
                  {contactFeedback}
                </p>
              )}

              <div className="hire-form-actions">
                <span>WE LOOK FORWARD TO HEARING FROM YOU.</span>
                <button type="submit">
                  SEND MESSAGE <span aria-hidden="true">↗</span>
                </button>
              </div>
            </form>
          </div>

          <div className="hire-contact-bottom">
            <span>GOOD IDEAS DESERVE GREAT EXECUTION.</span>
            <span>NEXORA © 2026</span>
          </div>
        </section>

        {/* PROJECT DETAILS MODAL */}
        {
          selectedProject && (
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
          )
        }
      </main >

      {/* FOOTER */}
      < footer className="site-footer" >
        <span>© 2026 NEXORA. ALL RIGHTS RESERVED.</span>
        <span>IDEAS. CODE. EXPERIENCES.</span>
      </footer >
    </>
  )
}

export default App
