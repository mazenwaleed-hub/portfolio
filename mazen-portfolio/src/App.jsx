import { useState } from "react";
import "./App.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";

function App() {
  const [theme, setTheme] = useState("dark")
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }
  const [lang, setLang] = useState("en");
  const toggleLanguage = () => {
    setLang(lang === "en" ? "ar" : "en");
  };

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className={`container ${theme}`}>
      <Navbar lang={lang} toggleLanguage={toggleLanguage} theme={theme} toggleTheme={toggleTheme} />
      <div className="homeContainer">
        <Hero lang={lang}/>
      </div>
    </main>
  );
}

export default App;
