import "./App.css";
import profilePic from "./assets/profile.jpeg";

function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Yogasri.</h2>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

 {/* Hero Section */}
<section className="hero">

  <div className="hero-image">
    <img src={profilePic} alt="Yogasri" />
  </div>

  <div className="hero-text">

    <p className="intro">
      FULL STACK DEVELOPER • DESIGNER
    </p>

    <h1>
      <span>Yogasri</span>
    </h1>

    <h3>
     Software Systems student passionate about Full Stack Development, UI/UX Design, Web Technologies, and crafting engaging digital experiences.
    </h3>

    <div className="buttons">

      <a href="#projects">
        <button className="primary">
          View Projects
        </button>
      </a>

      <a href="/resume.pdf" download>
  <button className="secondary">
    Download Resume
  </button>
</a>

    </div>

  </div>

</section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <div className="card">
          <p>
            I'm a Computer Science student with a strong
            interest in Full Stack Development, modern web
            technologies and user-friendly digital solutions.
          </p>

          <br />

          <p>
            I enjoy building web applications using React,
            Node.js, JavaScript, Python and SQL while
            continuously learning new technologies.
          </p>

          <br />

          <p>
            Apart from development, I work on photography,
            branding and content creation projects through
            Bizshotz and FreddyFish Events.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>Python</span>
          <span>SQL</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>Bootstrap</span>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <h2>Education</h2>

        <div className="card">
          <h3>M.Sc Software Systems</h3>

          <br />

          <p>
            Pursuing postgraduate studies with a focus on
            software development, databases, web technologies
            and full stack development.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects">

          <div className="project">
            <h3>Leave Application Portal</h3>

            <p>
              Developed a complete leave management system
              with authentication, leave tracking, admin
              dashboard and database integration.
            </p>
          </div>

          <div className="project">
            <h3>FreddyFish Events Website</h3>

            <p>
              Designed and developed a professional website
              for event management and photography services.
            </p>
          </div>

          <div className="project">
            <h3>Bizshotz</h3>

            <p>
              Built a branding and event photography platform
              focused on business events and global coverage.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="card">
          <p>📧 Email: yogasrisenthil8@gmail.com</p>
          <p>📱 Phone: +91 98947 35045</p>
          <p>📍 Tamil Nadu, India</p>
        </div>
      </section>

    </div>
  );
}

export default App;