
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import "./Work.css";

export function Work() {
  return (
    <section className="work-section" id="work">

      {/* Section Header */}
      <div className="work-header">
        <div className="work-title">
          <span className="work-label">MY PORTFOLIO</span>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            A collection of projects I've designed and developed,
            showcasing my skills and passion for web development.
          </p>
        </div>

        <span className="work-count">
          <span>{String(projects.length).padStart(2, "0")}</span>
          Projects
        </span>
      </div>

      {/* Projects Grid */}
      <div className="work-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>

            {/* Project Image */}
            <div className="project-image">
              <img src={project.image} alt={project.name} />

              <span className="project-year">
                {project.year}
              </span>

              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="project-image-link"
                aria-label={`View ${project.name}`}
              >
                <ArrowUpRight size={22} />
              </a>
            </div>

            {/* Project Information */}
            <div className="project-info">

              <div className="project-meta">
                <span>{project.category}</span>
                <span className="project-id">
                  #{String(project.id).padStart(2, "0")}
                </span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              {/* Project Link */}
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                <ExternalLink size={16} />
              </a>

            </div>
          </article>
        ))}
      </div>

    </section>
  );
}
