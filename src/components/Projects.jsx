
function Projects() {
  const projects = [
    {
      number: "01",
      title: "Advanced Attendance Management System",
      description:
        "A web-based attendance management platform for managing students, tracking attendance and generating reports.",
      tech: "Python • Flask • SQLite • HTML • CSS • JavaScript",
      type: "Web Application"
    },
    {
      number: "02",
      title: "CineLoop Movie Application",
      description:
        "A movie discovery application that helps users explore movies and discover movie information using TMDB API.",
      tech: "React • Vite • JavaScript • TMDB API",
      type: "React Application"
    },
    {
      number: "03",
      title: "Weather Application",
      description:
        "A weather application that retrieves and displays weather information using a weather API.",
      tech: "React • JavaScript • Weather API",
      type: "API Based Application"
    }
  ];

  return (
    <section id="projects" className="section">
      <p className="section-tag">MY WORK</p>
      <h2>Featured Projects</h2>

      <div className="project-container">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-number">
              {project.number}
            </div>

            <span className="project-type">
              {project.type}
            </span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech}
            </div>

            <div className="project-bottom">
              <span>PROJECT SHOWCASE</span>
              <span>✦</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
