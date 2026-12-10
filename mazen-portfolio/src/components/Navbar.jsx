import { useState } from "react";
import "./Navbar.css";
import { Sun, Moon, Menu, X } from "lucide-react";
export function Navbar({ lang, toggleLanguage, theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <nav dir="rtl">
      <div className="nav-controls">
        <div className="nav-btns">
          <button className="bars" onClick={toggleMenu}>
            {isOpen ? <X /> : <Menu />}
          </button>
          <button onClick={toggleLanguage}>{lang === "en" ? "ع" : "EN"}</button>
          <button onClick={toggleTheme}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
        </div>
        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#work">Work</a>
          </li>
        </ul>
      </div>
      <h3>
        <a href="#">Mazen Waleed</a>
      </h3>
    </nav>
  );
}
