
import React from "react";
import Home from "../pages/home/Home";

import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineCode,
  AiOutlineFundProjectionScreen,
  AiOutlineMail,
  AiOutlineGithub,
  AiOutlineArrowUp
} from "react-icons/ai";

import "./Layout.css";

const navigation = [
  { label: "Home", href: "#home", icon: <AiOutlineHome /> },
  { label: "About", href: "#about", icon: <AiOutlineUser /> },
  { label: "Skills", href: "#skills", icon: <AiOutlineCode /> },
  {
    label: "Work",
    href: "#projects",
    icon: <AiOutlineFundProjectionScreen />
  },
  { label: "Contact", href: "#contact", icon: <AiOutlineMail /> }
];

const Layout = () => {
  return (
    <div className="portfolio-layout">

      {/* LEFT SIDEBAR */}
      <aside className="sidebar">

        <a href="#home" className="sidebar-logo">
          <img src="/cute-girl.png" alt="Akalpya" />
          <span>AK.</span>
        </a>

        <div className="sidebar-divider"></div>

        <nav className="sidebar-navigation">
          {navigation.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`nav-item ${index === 0 ? "active" : ""}`}
              title={item.label}
              aria-label={item.label}
            >
              {item.icon}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="sidebar-social-label">FIND ME</span>

          <a
            href="https://github.com/AkalpyaKhare"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <AiOutlineGithub size={22} />
          </a>
        </div>

      </aside>

      {/* MAIN AREA */}
      <main className="main-content">

        {/* HEADER */}
        <header className="topbar">

          <div className="topbar-brand">
            AKALPYA<span>.</span>KHARE
          </div>

          <div className="topbar-right">
            <span className="availability">
              <span className="status-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </span>

            <span className="header-index">PORTFOLIO / 2026</span>
          </div>

        </header>

        {/* HOME */}
        <section id="home" className="page-content">
          <Home />
        </section>

        {/* FOOTER */}
        <footer className="portfolio-footer">
          <div className="footer-brand">AK<span>.</span></div>

          <p>DESIGNED WITH INTENTION. BUILT WITH CODE.</p>

          <a href="#home" className="back-to-top">
            BACK TO TOP <AiOutlineArrowUp />
          </a>
        </footer>

      </main>

    </div>
  );
};

export default Layout;
