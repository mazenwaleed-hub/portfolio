import "./Services.css";
import { Code2, Palette, Smartphone, Layers3 } from "lucide-react";

export function Services({ lang }) {
  const servicesContent = {
    en: {
      label: "What I Do",
      title: "Services I",
      highlight: "Offer",
      description:
        "I provide modern web solutions focused on performance, usability, and clean design.",
      services: [
        {
          number: "01",
          icon: <Code2 />,
          title: "Web Development",
          description:
            "Building modern and functional websites using clean, efficient, and maintainable code.",
          tags: ["HTML", "CSS", "JavaScript", "React"],
        },
        {
          number: "02",
          icon: <Palette />,
          title: "UI/UX Design",
          description:
            "Creating clean and intuitive interfaces that provide a smooth and enjoyable user experience.",
          tags: ["UI Design", "UX Design", "Wireframing"],
        },
        {
          number: "03",
          icon: <Smartphone />,
          title: "Responsive Design",
          description:
            "Making websites look and work perfectly across desktops, tablets, and mobile devices.",
          tags: ["Mobile", "Tablet", "Desktop"],
        },
        {
          number: "04",
          icon: <Layers3 />,
          title: "Frontend Development",
          description:
            "Turning designs into interactive web experiences with modern frontend technologies.",
          tags: ["React", "JavaScript", "CSS"],
        },
      ],
    },

    ar: {
      label: "ماذا أقدم؟",
      title: "الخدمات التي",
      highlight: "أقدمها",
      description:
        "أقدم حلول ويب عصرية تهتم بالأداء وسهولة الاستخدام والتصميم النظيف.",
      services: [
        {
          number: "01",
          icon: <Code2 />,
          title: "تطوير مواقع الويب",
          description:
            "إنشاء مواقع ويب عصرية وعملية باستخدام أكواد نظيفة ومنظمة وسهلة التطوير.",
          tags: ["HTML", "CSS", "JavaScript", "React"],
        },
        {
          number: "02",
          icon: <Palette />,
          title: "تصميم واجهات المستخدم",
          description:
            "تصميم واجهات بسيطة وسهلة الاستخدام توفر تجربة مميزة وسلسة للمستخدم.",
          tags: ["تصميم الواجهات", "تجربة المستخدم", "Wireframing"],
        },
        {
          number: "03",
          icon: <Smartphone />,
          title: "التصميم المتجاوب",
          description:
            "جعل المواقع تعمل وتظهر بشكل مثالي على الكمبيوتر والتابلت والهواتف.",
          tags: ["موبايل", "تابلت", "كمبيوتر"],
        },
        {
          number: "04",
          icon: <Layers3 />,
          title: "تطوير الواجهات الأمامية",
          description:
            "تحويل التصميمات إلى تجارب ويب تفاعلية باستخدام تقنيات الواجهة الأمامية الحديثة.",
          tags: ["React", "JavaScript", "CSS"],
        },
      ],
    },
  };

  const content = servicesContent[lang];

  return (
    <section id="services" className="services-section" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="services-header">
        <span className="services-label">{content.label}</span>

        <h2 className="services-title">
          {content.title} <span>{content.highlight}</span>
        </h2>

        <p className="services-description">{content.description}</p>
      </div>

      <div className="services-grid">
        {content.services.map((service) => (
          <div className="service-card" key={service.number}>
            <div className="service-top">
              <span className="service-number">{service.number}</span>
              <div className="service-icon">{service.icon}</div>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <div className="service-tags" dir="ltr">
              {service.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}