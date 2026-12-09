import "./Hero.css";
import image from "../assets/heroImg.webP";
export function Hero({ lang }) {
  const heroContent = {
    en: {
      availability: "Available for Freelance Projects",
      greeting: "Hi, my name is",
      name: "Mazen Waleed",
      role: "Web Developer & Designer",
      description:
        "I build modern, responsive, and user-friendly websites that turn ideas into meaningful digital experiences.",
      button: "Explore My Work",
    },

    ar: {
      availability: "متاح لمشاريع العمل الحر",
      greeting: "أهلاً، أنا",
      name: "مازن وليد",
      role: "مطور ومصمم مواقع ويب",
      description:
        "أصمم وأطور مواقع ويب عصرية ومتجاوبة، تجمع بين التصميم المميز وتجربة المستخدم السلسة لتحويل الأفكار إلى واقع رقمي.",
      button: "استكشف أعمالي",
    },
  };

  const content = heroContent[lang];

  return (
    
    <section className="hero-section">
        <div className="hero-particles"></div>
      <div className="hero-content">
        <span className="hero-availability">
          <span className="availability-dot"></span>
          {content.availability}
        </span>

        <div className="hero-heading">
          <h3>{content.greeting}</h3>
          <h1>{content.name}</h1>
          <h2>{content.role}</h2>
        </div>

        <p className="hero-description">{content.description}</p>

        <a href="#work" className="hero-btn">
          {content.button}
        </a>
      </div>

      <div className="hero-image">
        <div className="circle circle-one"></div>
        <div className="circle circle-two"></div>

        <img src={image} alt="Mazen Waleed" />
      </div>
    </section>
  );
}
