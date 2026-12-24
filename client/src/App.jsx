
import projects from './data/projects';
import skills from './data/skills';
import blogArticles from './data/blogArticles';

function App() {
  return (
    <div>
      <h1>Interactive Developer Portfolio & Blog</h1>

      <h2>My Projects</h2>
      {projects.map((project) => (
        <div key={project.id}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p>Technologies: {project.technologies.join(', ')}</p>
        </div>
      ))}

      <h2>My Skills</h2>
      {skills.map((skill) => (
        <p key={skill.id}>
          {skill.name} - {skill.category}
        </p>
      ))}

      <h2>My Blog Articles</h2>
      {blogArticles.map((article) => (
        <div key={article.id}>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <p>Category: {article.category}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
