"use client";

import { useEffect, useState } from "react";

const NAV = [
  { label: "About Us", href: "/our-brand-story" },
  { label: "Solutions", href: "#" },
  { label: "Industries", href: "#" },
  { label: "Technology & Innovation", href: "#" },
  { label: "People & Culture", href: "#" },
  { label: "Green Logistics", href: "#" },
  { label: "Insights", href: "#" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <a href="/rights-issue-2025" className="logo" aria-label="Home">
          <img
            className="logo-top"
            src="/mahindra-logo.png"
            alt="Mahindra Logistics logo"
          />
          <img
            className="logo-scrolled"
            src="/logo1.png"
            alt="Mahindra Logistics logo"
          />
        </a>
        <nav className="nav">
          {NAV.map((item) => (
            <a key={item.label} href={item.href}>{item.label}</a>
          ))}
        </nav>
      </div>

      <style jsx>{`
        .header-inner {
          box-sizing: border-box;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding-left: 20px;
          padding-right: 20px;
        }
        a { color: inherit; text-decoration: none; }
        a:hover { text-decoration: underline; }
        /* ---------- Header ---------- */
        .header {
          background: #222120;
          color: #fff;
          position: sticky;
          top: 0;
          z-index: 20;
        }
        .header-inner {
          display: flex;
          align-items: center;
          gap: 40px;
          min-height: 47px;
        }
        .logo {
          display: flex;
          align-items: center;
          position: absolute;
          top: 0;
          left: 0;
          z-index: 1;
        }
        .logo img {
          width: auto;
        }
        .logo-top {
          display: block;
          height: 130px;
        }
        .logo-scrolled {
          display: none;
          height: 2.7rem;
        }
        .header.is-scrolled .logo { position: static; }
        .header.is-scrolled .logo-top { display: none; }
        .header.is-scrolled .logo-scrolled { display: block; }
        .nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          flex: 1;
          gap: 8px 0;
          font-family: "Georama", Arial, Helvetica, sans-serif;
          font-stretch: semi-expanded;
          font-size: 0.8125rem;
          font-weight: 400;
          line-height: 30px;
          color: #FFFFFFB3;
        }
        .nav a { color: #FFFFFFB3; padding: 0 12px; }
        .nav a:hover { color: #fff; text-decoration: none; }

        @media (max-width: 1000px) {
          .header-inner { flex-wrap: wrap; padding: 14px 20px; gap: 14px; min-height: 0; }
          .logo { position: static; }
          .logo-top { height: 5rem; }
          .nav { justify-content: flex-start; }
        }
      `}</style>
    </header>
  );
}
