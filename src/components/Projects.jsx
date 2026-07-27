import learnora from "../assets/learnora.png";
import kaya from "../assets/kaya.png";
import terrace from "../assets/terrace.png";
import beacons from "../assets/beacons.png";
function Projects() {
  return (
    <section id="projects" className="projects">

      <h2>Projects</h2>

      <p className="projects-subtitle">
        Here are some of the websites and digital solutions I've designed and
        published using modern web technologies and AI-powered no-code tools.
      </p>

      <div className="projects-grid">

        {/* Learnora Academy */}
        <div className="project-card">
          <img src={learnora} alt="Learnora Academy" className="project-image" />

          <h3>🎓 Learnora Academy Website</h3>

          <p>
            Designed and developed the official website for Learnora Academy
            featuring modern UI, course information, admissions details,
            responsive layouts, and professional branding.
          </p>

          <a
            href="https://learnora-vision.lovable.app/"
            target="_blank"
            rel="noreferrer"
          >
            🔗 View Live Website
          </a>
        </div>

        {/* Kaya Restaurant */}
        <div className="project-card">
          <img src={kaya} alt="Kaya Restaurant" className="project-image" />

          <h3>🍽️ Kaya Restaurant Website</h3>
          
          <p>
            Designed a premium luxury restaurant website with elegant visuals,
            reservation functionality, digital menu, WhatsApp integration,
            and responsive design using AI-assisted development tools.
          </p>

          <a
            href="https://kaya-restaurant.lovable.app/"
            target="_blank"
            rel="noreferrer"
          >
            🔗 View Live Website
          </a>
        </div>

        {/* The Terrace Café */}
        <div className="project-card">
          <img src={terrace} alt="The Terrace Cafe" className="project-image" />

          <h3>☕ The Terrace Café Website</h3>

          <p>
            Designed and built a complete rooftop café website featuring menu,
            gallery, location, contact information, and Foodpanda integration.
            Managed the project from planning to deployment.
          </p>

          <a
            href="https://terrace-glow-karachi.lovable.app/"
            target="_blank"
            rel="noreferrer"
          >
            🔗 View Live Website
          </a>
        </div>

        {/* Beacons */}
        <div className="project-card">
          <img src={beacons} alt="Beacons AI" className="project-image" />
          <h3>🌐 Learnora Academy Digital Hub</h3>

          <p>
            Created a centralized digital hub using Beacons AI to organize
            educational resources, social media links, contact information,
            and student access in one professional landing page.
          </p>

          <a
            href="https://beacons.ai/learnoraacademy/home"
            target="_blank"
            rel="noreferrer"
          >
            🔗 Visit Digital Hub
          </a>
        </div>

      </div>

    </section>
  );
}

export default Projects;