
function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <p className="intro">HELLO, I'M</p>

        <h1>
          Shravan Santosh <span>Tawde</span>
        </h1>

        <h2>Java Full Stack Developer</h2>

        <p className="home-description">
          BSc IT Graduate passionate about building
          modern web applications and solving real-world
          problems through technology.
        </p>

        <p className="home-description">
          Currently learning Java Full Stack Development
          at IT Vedant and developing practical projects
          using Java, React and databases.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            Explore My Work
          </a>

          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="hero-social">
          <a
            href="https://www.linkedin.com/in/shravan-tawde-114931356/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/shravan-tawde"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="profile-3d-card">
          <div className="card-top">
            <span className="status-dot"></span>
            DEVELOPER PROFILE
            <span className="card-version">01 / 03</span>
          </div>

          <div className="profile-avatar">
            ST
          </div>

          <h3>Shravan Tawde</h3>
          <p className="profile-role">
            Java Full Stack Developer
          </p>

          <div className="profile-divider"></div>

          <div className="profile-stats">
            <div>
              <h2>9.37</h2>
              <p>CGPA</p>
            </div>

            <div>
              <h2>03</h2>
              <p>Projects</p>
            </div>

            <div>
              <h2>BSc</h2>
              <p>IT Graduate</p>
            </div>
          </div>

          <div className="profile-footer">
            <span>BUILDING • LEARNING • GROWING</span>
            <span>✦</span>
          </div>
        </div>

        <div className="floating-card floating-one">
          <span>✦</span> Problem Solver
        </div>

        <div className="floating-card floating-two">
          <span>✓</span> Quick Learner
        </div>
      </div>
    </section>
  );
}

export default Home;
