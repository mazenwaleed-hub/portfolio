import { useState } from "react";
import "./App.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { Services } from "./components/Services";
import { About } from "./components/About";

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
        <Work lang={lang}/>
        <Services  lang={lang}/>
        <About  lang={lang}/>
      </div>
    </main>
  );
}

export default App;
