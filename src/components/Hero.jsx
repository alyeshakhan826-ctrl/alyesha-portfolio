function Hero() {
  return (
    <section id="hero" className="hero">

      <div className="hero-content">

        <h1>Hi, I'm <span>Alyesha Asghar</span></h1>

        <h2>
          Finance & Technology Student | AI-Assisted Web Developer |
          Content Writer | Digital Solutions Creator
        </h2>

        <p>
          I'm a third-year Finance & Technology student at FAST NUCES Karachi
          with a passion for building modern websites, exploring Artificial
          Intelligence, and creating digital solutions that solve real-world
          problems. I enjoy combining technology, creativity, and business
          knowledge to deliver impactful projects for clients and personal
          ventures.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="btn-primary">
            🚀 View Projects
          </a>

          <a
            href={`${import.meta.env.BASE_URL}Alyesha_Asghar_CV.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            📄 Download CV
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;