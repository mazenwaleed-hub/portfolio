
import "./Footer.css";

function SocialIcon({ type }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.7H4.96V9.14h2.97v9.56ZM6.45 7.84a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.25 10.86h-2.96v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.44V9.14h2.84v1.31h.04c.4-.75 1.36-1.55 2.8-1.55 2.99 0 3.58 1.97 3.58 4.53v5.27Z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return null;
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function ArrowUp() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export function Footer({ lang }) {
  const isArabic = lang === "ar";

  const content = {
    en: {
      description:
        "Building modern digital experiences through clean code, creative design, and continuous learning.",
      navigation: "Navigation",
      connect: "Connect With Me",
      links: [
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Work", href: "#work" },
        { name: "Contact", href: "#contact" },
      ],
      copyright: "All rights reserved.",
      backToTop: "Back to top",
      made: "Designed & Developed by",
      startProject: "Start a project with me",
    },
    ar: {
      description:
        "أصنع تجارب رقمية عصرية من خلال الأكواد المنظمة والتصميم الإبداعي والتعلم المستمر.",
      navigation: "روابط الموقع",
      connect: "تواصل معي",
      links: [
        { name: "من أنا", href: "#about" },
        { name: "الخدمات", href: "#services" },
        { name: "أعمالي", href: "#work" },
        { name: "تواصل معي", href: "#contact" },
      ],
      copyright: "جميع الحقوق محفوظة.",
      backToTop: "العودة للأعلى",
      made: "تصميم وتطوير",
      startProject: "ابدأ مشروعك معي",
    },
  };

  const text = content[lang] || content.en;

  const socialLinks = [
    {
      icon: "github",
      href: "https://github.com/",
      label: "GitHub",
    },
    {
      icon: "linkedin",
      href: "https://linkedin.com/",
      label: "LinkedIn",
    },
    {
      icon: "instagram",
      href: "https://instagram.com/",
      label: "Instagram",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-section" dir={isArabic ? "rtl" : "ltr"}>
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span>MAZEN</span>
              <span className="footer-logo-dot">.</span>
            </a>

            <p>{text.description}</p>

            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <SocialIcon type={social.icon} />
                  <span className="social-arrow">
                    <ArrowUpRight />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-navigation">
            <h3>{text.navigation}</h3>

            <ul>
              {text.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-connect">
            <h3>{text.connect}</h3>

            <a href="#contact" className="footer-contact-link">
              {text.startProject}
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Mazen Waleed. {text.copyright}
          </p>

          <p className="footer-credit">
            {text.made} <span>Mazen Waleed</span>
          </p>

          <button
            className="footer-top-button"
            onClick={scrollToTop}
            aria-label={text.backToTop}
            title={text.backToTop}
          >
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
