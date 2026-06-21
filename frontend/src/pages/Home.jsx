import { useEffect, useMemo, useState } from "react";
import api from "../services/api.js";

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const fallbackProjects = useMemo(
    () => [
      {
        title: "Insight CRM Dashboard",
        category: "Full-stack app",
        summary: "Analytics workspace with role-based views, customer notes, and activity charts.",
        technologies: ["React", "Express", "MongoDB"],
        featured: true
      },
      {
        title: "TaskFlow Kanban",
        category: "Productivity",
        summary: "Drag-and-drop planning board with saved filters and deadline reminders.",
        technologies: ["React", "Node.js", "REST API"],
        featured: false
      },
      {
        title: "Shopfront Studio",
        category: "E-commerce",
        summary: "Responsive storefront prototype with product search, cart state, and admin-ready data.",
        technologies: ["Vite", "CSS", "MongoDB"],
        featured: false
      }
    ],
    []
  );

  useEffect(() => {
    api
      .get("/projects")
      .then((response) => setProjects(response.data))
      .catch(() => setProjects(fallbackProjects));
  }, [fallbackProjects]);

  const visibleProjects = projects.length ? projects : fallbackProjects;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await api.post("/contact", form);
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <main id="top">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack portfolio</p>
          <h1>Alex Parker builds clean web products from interface to database.</h1>
          <p>
            A personal portfolio website showcasing selected projects, practical skills,
            and a live Express API that serves project details from MongoDB.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              View Projects
            </a>
            <a className="button secondary" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portfolio profile card">
          <div className="profile-card">
            <span className="avatar">AP</span>
            <p>Frontend + Backend Developer</p>
            <strong>React / Express / MongoDB</strong>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div>
          <p className="eyebrow">About</p>
          <h2>Practical, polished, and built end to end.</h2>
        </div>
        <p>
          I design responsive interfaces, build REST APIs, model database records, and
          connect everything into useful product experiences. This portfolio is structured
          as a full-stack project so each showcased project can be managed from the backend.
        </p>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Projects</p>
            <h2>Selected work</h2>
          </div>
          <span>{visibleProjects.length} projects</span>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="tag-list">
                {project.technologies.map((tech) => (
                  <small key={tech}>{tech}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div>
          <p className="eyebrow">Skills</p>
          <h2>Core toolkit</h2>
        </div>
        <div className="skill-grid">
          {["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "REST APIs"].map(
            (skill) => (
              <span key={skill}>{skill}</span>
            )
          )}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let us build something useful.</h2>
          <p>Send a message through the API-backed contact form.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            aria-label="Name"
            placeholder="Name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
          <input
            aria-label="Email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
          <textarea
            aria-label="Message"
            placeholder="Message"
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            required
          />
          <button className="button primary" disabled={status === "sending"} type="submit">
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && <p className="form-note success">Message saved successfully.</p>}
          {status === "error" && <p className="form-note error">Unable to send right now.</p>}
        </form>
      </section>
    </main>
  );
};

export default Home;
