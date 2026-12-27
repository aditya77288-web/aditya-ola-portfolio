import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { usePortfolioEditor } from "../context/PortfolioEditorContext";
import DotMatrixThemeToggle from "./DotMatrixThemeToggle";
import "./Navbar.css";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { state } = usePortfolioEditor();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  const navItems = [
    state.visibility.about && { label: "ABOUT", href: "#about" },
    state.visibility.skills && { label: "SKILLS", href: "#skills" },
    state.visibility.projects && { label: "WORK", href: "#projects" },
    state.visibility.labs && { label: "LABS", href: "#labs" },
    state.visibility.credentials && { label: "CREDS", href: "#credentials" },
    state.visibility.contact && { label: "CONTACT", href: "#contact" },
  ].filter(Boolean) as { label: string; href: string }[];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "labs", "credentials", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [state.visibility]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;

    firstMobileLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="site-header-inner">
          <a href="#home" className="brand-mark" aria-label={`${state.profile.name} home`}>
            <span className="brand-monogram">{state.hero.initials}</span>
            <span className="brand-name">{state.profile.name}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul>
              {navItems.map((item) => {
                const id = item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`nav-link ${activeId === id ? "is-active" : ""}`}
                    >
                      <span className="nav-link-track">
                        <span>{item.label}</span>
                        <span aria-hidden="true">{item.label}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <DotMatrixThemeToggle theme={theme} onToggle={toggleTheme} />

            <button
              ref={menuBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <ul>
            {navItems.map((item, idx) => (
              <li key={item.href}>
                <a
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  href={item.href}
                  onClick={() => {
                    setMobileOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  className={activeId === item.href.slice(1) ? "is-active" : ""}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${state.profile.email}`}
            className="mobile-drawer-email"
            onClick={() => setMobileOpen(false)}
          >
            {state.profile.email}
          </a>
        </div>
      )}
    </>
  );
};

export default Navbar;
