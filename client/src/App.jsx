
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
