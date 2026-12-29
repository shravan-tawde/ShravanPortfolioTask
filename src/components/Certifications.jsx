
function Certifications() {
  const certificates = [
    {
      title: "Generative AI",
      provider: "Simplilearn",
      status: "Completed"
    },
    {
      title: "Python for Beginners",
      provider: "Simplilearn",
      status: "Completed"
    },
    {
      title: "Frontend Development",
      provider: "Simplilearn",
      status: "Completed"
    }
  ];

  return (
    <section id="certifications" className="section">
      <p className="section-tag">MY LEARNING JOURNEY</p>
      <h2>Certifications & Learning</h2>

      <div className="cert-grid">
        {certificates.map((certificate) => (
          <div className="cert-card" key={certificate.title}>
            <div className="cert-icon">✦</div>

            <span className="cert-status">
              {certificate.status}
            </span>

            <h3>{certificate.title}</h3>
            <p>{certificate.provider}</p>
          </div>
        ))}
      </div>

      <div className="learning-card">
        <span>ONGOING LEARNING</span>
        <h3>Java Full Stack Development</h3>
        <p>IT Vedant</p>
        <p>
          Currently developing skills in Java,
          frontend development and full stack technologies.
        </p>
      </div>
    </section>
  );
}

export default Certifications;
