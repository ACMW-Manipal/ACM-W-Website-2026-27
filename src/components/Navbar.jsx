
import React, {
  useRef,
  useState,
  useEffect,
} from "react";

import {
  NavLink,
  useLocation,
} from "react-router-dom";

import { gsap } from "gsap";
import { Menu, X } from "lucide-react";

import "./Navbar.css";
import acmwLogo from "../Assets/images/acmw.png";

/* =========================================
   NAVIGATION LINKS
========================================= */

const links = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/board", label: "Board" },
  { to: "/contact", label: "Contact" },
];

/* =========================================
   MAIN NAVBAR
========================================= */

export default function Navbar() {
  const pillRef = useRef(null);
  const navListRef = useRef(null);

  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const firstMenuLinkRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  /* =========================================
     CLOSE MENU WHEN PAGE CHANGES
  ========================================= */

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  /* =========================================
     CLOSE MENU WHEN SWITCHING TO DESKTOP
  ========================================= */

  useEffect(() => {
    const media = window.matchMedia("(min-width: 601px)");

    const handleResize = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  /* =========================================
     CLICK OUTSIDE TO CLOSE

     Clicking outside the dropdown or
     hamburger button closes the menu.
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event) => {
      const clickedInsideMenu =
        mobileMenuRef.current?.contains(event.target);

      const clickedMenuButton =
        menuButtonRef.current?.contains(event.target);

      if (!clickedInsideMenu && !clickedMenuButton) {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [menuOpen]);

  /* =========================================
     KEYBOARD ACCESSIBILITY

     ESC closes the menu.
     Focus returns to hamburger.
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    firstMenuLinkRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [menuOpen]);

  /* =========================================
     CLOSE WHEN KEYBOARD FOCUS LEAVES MENU
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    const handleFocus = (event) => {
      const insideMenu =
        mobileMenuRef.current?.contains(event.target);

      const onMenuButton =
        menuButtonRef.current?.contains(event.target);

      if (!insideMenu && !onMenuButton) {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "focusin",
      handleFocus
    );

    return () => {
      document.removeEventListener(
        "focusin",
        handleFocus
      );
    };
  }, [menuOpen]);

  /* =========================================
     ORIGINAL GSAP HOVER ANIMATION
  ========================================= */

  const handleNavHover = (e, isEnter) => {
    const target = e.currentTarget;
    const link = target.querySelector("a");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  return;
}

    if (
      !pillRef.current ||
      !navListRef.current ||
      !link
    ) {
      return;
    }

    if (isEnter) {
      const { offsetLeft, offsetWidth } = target;

      const listOffset =
        navListRef.current.offsetLeft;

      gsap.set(pillRef.current, {
        left: listOffset + offsetLeft,
        width: offsetWidth,
      });

      gsap.fromTo(
  pillRef.current,
  {
    opacity: 0,
    scale: 0.4,
    yPercent: -50,
  },
  {
    opacity: 1,
    scale: 1,
    yPercent: -50,
    duration: 0.4,
    ease: "power2.out",
    overwrite: "auto",
  }
);

      gsap.to(link, {
        scale: 1.05,
        duration: 0.3,
        overwrite: "auto",
      });
    } else {
      gsap.to(pillRef.current, {
  opacity: 0,
  scale: 0.8,
  yPercent: -50,
  duration: 0.3,
  overwrite: "auto",
});

      gsap.to(link, {
        scale: 1,
        duration: 0.3,
        overwrite: "auto",
      });
    }
  };

  /* =========================================
     CLOSE MENU
  ========================================= */

  const closeMenu = () => {
    setMenuOpen(false);
  };

  /* =========================================
     TOGGLE HAMBURGER
  ========================================= */

  const toggleMenu = () => {
    if (menuOpen) {
      menuButtonRef.current?.focus();
    }

    setMenuOpen((previous) => !previous);
  };

  return (
    <header className="acmw-nav-wrapper">

      {/* =====================================
          ORIGINAL ACM-W LOGO PLAQUE
      ===================================== */}

      <NavLink
        to="/"
        className="acmw-nav-logo"
        aria-label="ACM-W Manipal Home"
        onClick={closeMenu}
      >
        <img
          src={acmwLogo}
          alt="ACM-W Manipal Logo"
        />
      </NavLink>

      {/* =====================================
          DESKTOP NAVBAR
      ===================================== */}

      <nav
        className="acmw-navbar acmw-glass-container"
        aria-label="Main navigation"
      >
        {/* ANIMATED HOVER PILL */}

        <div
          className="acmw-nav-active-pill"
          ref={pillRef}
          aria-hidden="true"
        />

        <ul
          className="acmw-nav-links"
          ref={navListRef}
        >
          {links.map((item) => (
            <li
              key={item.to}
              onMouseEnter={(e) =>
                handleNavHover(e, true)
              }
              onMouseLeave={(e) =>
                handleNavHover(e, false)
              }
            >
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "acmw-link-current"
                    : ""
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* =====================================
          MOBILE HAMBURGER BUTTON
      ===================================== */}

      <button
        ref={menuButtonRef}
        type="button"
        className={`acmw-mobile-menu-button acmw-glass-container ${
          menuOpen ? "is-open" : ""
        }`}
        onClick={toggleMenu}
        aria-label={
          menuOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? "acmw-mobile-menu" : undefined}
      >
        {menuOpen ? (
          <X size={25} strokeWidth={2} />
        ) : (
          <Menu size={25} strokeWidth={2} />
        )}
      </button>

      {/* =====================================
          MOBILE DROPDOWN
      ===================================== */}

      {menuOpen && (
        <nav
          id="acmw-mobile-menu"
          ref={mobileMenuRef}
          className="acmw-mobile-menu acmw-glass-container"
          aria-label="Mobile navigation"
        >
          <ul>
            {links.map((item, index) => (
              <li key={item.to}>
                <NavLink
                  ref={
                    index === 0
                      ? firstMenuLinkRef
                      : null
                  }
                  to={item.to}
                  end={item.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive
                      ? "acmw-mobile-active"
                      : ""
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}

    </header>
  );
}
