
function Skills() {
  const skillGroups = [
    {
      title: "Programming",
      skills: ["Core Java", "JavaScript", "SQL"]
    },
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "React", "Bootstrap"]
    },
    {
      title: "Database",
      skills: ["MySQL", "SQLite"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Eclipse", "REST API"]
    }
  ];

  return (
    <section id="skills" className="section">
      <p className="section-tag">WHAT I WORK WITH</p>
      <h2>Technical Expertise</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-card" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
