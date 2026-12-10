
import "./About.css";
import { Code2, Lightbulb, Rocket, User } from "lucide-react";

export function About({ lang }) {
  const aboutContent = {
    en: {
      label: "ABOUT ME",
      title: "A Little About",
      highlight: "Myself",
      description:
        "I'm a passionate web developer focused on building modern, responsive, and user-friendly digital experiences. I enjoy turning ideas into clean and functional websites while continuously learning and improving my skills.",
      cards: [
        {
          icon: <Code2 />,
          title: "Clean Code",
          description:
            "Writing organized, maintainable, and efficient code.",
        },
        {
          icon: <Lightbulb />,
          title: "Creative Thinking",
          description:
            "Finding creative solutions to design and development challenges.",
        },
        {
          icon: <Rocket />,
          title: "Always Improving",
          description:
            "Learning new technologies and developing my skills.",
        },
      ],
      infoTitle: "A Developer With A Vision",
      infoDescription:
        "I believe great websites are more than just code. They combine thoughtful design, smooth functionality, and a great user experience.",
      role: "Web Developer",
      location: "Based in Egypt",
    },

    ar: {
      label: "نبذة عني",
      title: "قليل من",
      highlight: "التعريف بنفسي",
      description:
        "أنا مطور ويب شغوف ببناء تجارب رقمية عصرية ومتجاوبة وسهلة الاستخدام. أستمتع بتحويل الأفكار إلى مواقع عملية ومنظمة، مع الاستمرار في التعلم وتطوير مهاراتي.",
      cards: [
        {
          icon: <Code2 />,
          title: "كود منظم",
          description:
            "كتابة أكواد منظمة وفعالة وسهلة الصيانة والتطوير.",
        },
        {
          icon: <Lightbulb />,
          title: "تفكير إبداعي",
          description:
            "إيجاد حلول إبداعية لتحديات التصميم وتطوير الويب.",
        },
        {
          icon: <Rocket />,
          title: "التطوير المستمر",
          description:
            "تعلم التقنيات الجديدة والعمل باستمرار على تطوير مهاراتي.",
        },
      ],
      infoTitle: "مطور برؤية وطموح",
      infoDescription:
        "أؤمن أن المواقع المميزة ليست مجرد أكواد، بل تجمع بين التصميم المدروس والأداء السلس وتجربة المستخدم الممتازة.",
      role: "مطور مواقع ويب",
      location: "مقيم في مصر",
    },
  };

  const content = aboutContent[lang] || aboutContent.en;

  return (
    <section
      className="about-section"
      id="about"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="about-header">
        <span className="about-label">{content.label}</span>

        <h2>
          {content.title} <span>{content.highlight}</span>
        </h2>
      </div>

      <div className="about-layout">
        <div className="about-main">
          <div className="about-intro">
            <div className="about-user-icon">
              <User size={25} />
            </div>

            <div>
              <h3>{content.infoTitle}</h3>
              <span>{content.role}</span>
            </div>
          </div>

          <p className="about-description">
            {content.description}
          </p>

          <p className="about-extra-description">
            {content.infoDescription}
          </p>

          <span className="about-location">
            {content.location}
          </span>
        </div>

        <div className="about-cards">
          {content.cards.map((card, index) => (
            <article className="about-card" key={index}>
              <div className="about-card-icon">
                {card.icon}
              </div>

              <div className="about-card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
