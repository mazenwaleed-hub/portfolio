
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import "./Work.css";

export function Work({ lang }) {
  const workContent = {
    en: {
      label: "MY PORTFOLIO",
      title: "Featured",
      highlight: "Projects",
      description:
        "A collection of projects I've designed and developed, showcasing my skills and passion for web development.",
      count: "Projects",
      viewProject: "View Project",
      viewLabel: "View",
    },

    ar: {
      label: "معرض أعمالي",
      title: "أبرز",
      highlight: "المشاريع",
      description:
        "مجموعة من المشاريع التي قمت بتصميمها وتطويرها، والتي تعرض مهاراتي وشغفي بتطوير مواقع الويب.",
      count: "مشاريع",
      viewProject: "عرض المشروع",
      viewLabel: "عرض",
    },
  };

  const content = workContent[lang] || workContent.en;

  return (
    <section className="work-section" id="work" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="work-header">
        <div className="work-title">
          <span className="work-label">{content.label}</span>

          <h2>
            {content.title} <span>{content.highlight}</span>
          </h2>

          <p>{content.description}</p>
        </div>

        <span className="work-count">
          <span>{String(projects.length).padStart(2, "0")}</span>
          {content.count}
        </span>
      </div>

      <div className="work-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.name} />

              <span className="project-year">{project.year}</span>

              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="project-image-link"
                aria-label={`${content.viewLabel} ${project.name}`}
              >
                <ArrowUpRight size={22} />
              </a>
            </div>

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

              <div className="project-technologies" dir="ltr">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                {content.viewProject}
                <ExternalLink size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
