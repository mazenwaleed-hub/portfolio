
import { useState, useEffect } from "react";
import "./App.css";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("en");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`container ${theme}`}
    >
      <Navbar
        lang={lang}
        toggleLanguage={toggleLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <div className="homeContainer">
        <div className="reveal">
          <Hero lang={lang} />
        </div>

        <div className="reveal">
          <Work lang={lang} />
        </div>

        <div className="reveal">
          <Services lang={lang} />
        </div>

        <div className="reveal">
          <About lang={lang} />
        </div>

        <div className="reveal">
          <Contact lang={lang} />
        </div>

        <div className="reveal">
          <Footer lang={lang} />
        </div>
      </div>
    </main>
  );
}

export default App;
