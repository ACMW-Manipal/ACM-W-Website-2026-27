
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";

import acmwLogo from "../Assets/images/acmw.png";

/* =========================================
   FOOTER LINKS
========================================= */

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Gallery", path: "/gallery" },
  { label: "Board", path: "/board" },
  { label: "Contact", path: "/contact" },
];

/* =========================================
   SCROLL TO TOP
========================================= */

function FooterScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/* =========================================
   FOOTER
========================================= */

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <footer className="acmw-footer">

      <FooterScrollToTop />

      <div className="acmw-footer-container">

        {/* MAIN FOOTER GRID */}

        <div className="acmw-footer-grid">

          {/* =====================================
              LEFT — LOGO AND FOCUS AREAS
          ===================================== */}

          <div className="acmw-footer-brand">

            {/* LOGO */}

            <Link
              to="/"
              onClick={scrollToTop}
              aria-label="ACM-W Manipal Home"
              className="acmw-footer-logo"
            >
              <img
                src={acmwLogo}
                alt="ACM-W Manipal Logo"
              />
            </Link>

            {/* TAGLINE */}

            <p className="acmw-footer-tagline">
              Empowering Women in Tech
            </p>

            {/* FOCUS AREAS */}

            <div className="acmw-footer-focus">

              <h3>Focus Areas</h3>

              <div className="acmw-footer-focus-list">
                <span>Technical Workshops</span>
                <span>Speaker Sessions</span>
                <span>Hackathons &amp; Competitions</span>
                <span>Mentorship &amp; Community</span>
              </div>

            </div>

          </div>

          {/* =====================================
              MIDDLE — QUICK LINKS
          ===================================== */}

          <div className="acmw-footer-links">

            <h3>Quick Links</h3>

            <nav aria-label="Footer navigation">

              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={scrollToTop}
                >
                  {link.label}
                </Link>
              ))}

            </nav>

          </div>

          {/* =====================================
              RIGHT — CONNECT WITH US
          ===================================== */}

          <div className="acmw-footer-connect">

            <h3>Connect With Us</h3>

            <div className="acmw-footer-socials">

              <a
                href="https://www.instagram.com/acmwmanipal"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={21} strokeWidth={1.8} />
                <span>Instagram</span>
              </a>

              <a
                href="https://www.linkedin.com/company/acm-w-manipal/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={21} strokeWidth={1.8} />
                <span>LinkedIn</span>
              </a>

              <a href="mailto:acmw.manipal@gmail.com">

                <Mail
                  size={21}
                  strokeWidth={1.8}
                  className="acmw-footer-mail-icon"
                />

                <span className="acmw-footer-email">
                  acmw.manipal@gmail.com
                </span>

              </a>

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="acmw-footer-bottom">
          <p>
            © 2026 ACM-W Manipal Chapter. All rights reserved.
          </p>
        </div>

      </div>

      {/* =====================================
          FOOTER STYLES
      ===================================== */}

      <style>{`

        /* =====================================
           MAIN FOOTER
        ===================================== */

        .acmw-footer {
          position: relative;
          z-index: 10;

          width: 100%;
          background: rgba(3, 0, 20, 0.85);

          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);

          border-top: 1px solid rgba(255, 255, 255, 0.1);

          color: #ffffff;
          font-family: "Manrope", Arial, sans-serif;

          box-sizing: border-box;
        }

        .acmw-footer *,
        .acmw-footer *::before,
        .acmw-footer *::after {
          box-sizing: border-box;
        }

        /* =====================================
           MAIN CONTAINER
        ===================================== */

        .acmw-footer-container {
          width: 100%;
          max-width: 1280px;

          margin: 0 auto;
          padding: 36px 32px 20px;
        }

        /* =====================================
           DESKTOP — THREE COLUMNS
        ===================================== */

        .acmw-footer-grid {
          display: grid;

          grid-template-columns:
            minmax(0, 1.4fr)
            minmax(0, 0.75fr)
            minmax(0, 1fr);

          align-items: start;

          column-gap: 40px;
          row-gap: 30px;

          width: 100%;
        }

        .acmw-footer-brand,
        .acmw-footer-links,
        .acmw-footer-connect {
          min-width: 0;
          text-align: left;
        }

        /* =====================================
           BIGGER LOGO — DESKTOP
        ===================================== */

        .acmw-footer-logo {
          display: flex;
          align-items: center;
          justify-content: flex-start;

          width: 220px;
          height: 115px;

          margin: 0;
          padding: 0;

          text-decoration: none;
        }

        .acmw-footer-logo img {
          display: block;

          width: 220px;
          height: 115px;

          object-fit: contain;
          object-position: left center;

          margin: 0;
          padding: 0;

          transform: none;
        }

        /* =====================================
           TAGLINE
        ===================================== */

        .acmw-footer-tagline {
          margin: 0;

          color: #9ca3af;

          font-size: 15px;
          font-weight: 500;
          line-height: 1.6;
        }

        /* =====================================
           SECTION HEADINGS
        ===================================== */

        .acmw-footer h3 {
          margin: 0 0 18px;

          color: #ffffff;

          font-size: 16px;
          font-weight: 800;

          line-height: 1.4;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        /* =====================================
           FOCUS AREAS
        ===================================== */

        .acmw-footer-focus {
          margin-top: 22px;
        }

        .acmw-footer-focus-list {
          display: flex;
          flex-direction: column;
          align-items: flex-start;

          gap: 12px;
        }

        .acmw-footer-focus-list span {
          display: block;

          color: #9ca3af;

          font-size: 15px;
          font-weight: 500;
          line-height: 1.5;
        }

        /* =====================================
           QUICK LINKS
        ===================================== */

        .acmw-footer-links nav {
          display: flex;
          flex-direction: column;
          align-items: flex-start;

          gap: 16px;
        }

        .acmw-footer-links nav a {
          color: #9ca3af;

          font-size: 15px;
          font-weight: 500;

          line-height: 1.5;
          text-decoration: none;

          transition: color 0.25s ease;
        }

        .acmw-footer-links nav a:hover {
          color: #2B609E;
        }

        /* =====================================
           CONNECT WITH US
        ===================================== */

        .acmw-footer-socials {
          display: flex;
          flex-direction: column;
          align-items: flex-start;

          gap: 18px;
        }

        .acmw-footer-socials a {
          display: flex;
          align-items: center;

          gap: 11px;
          min-width: 0;

          color: #9ca3af;

          font-size: 15px;
          font-weight: 500;

          line-height: 1.5;
          text-decoration: none;

          transition: color 0.25s ease;
        }

        .acmw-footer-socials a:hover {
          color: #2B609E;
        }

        .acmw-footer-socials svg {
          flex-shrink: 0;
        }

        .acmw-footer-mail-icon {
          color: #2B609E;
        }

        .acmw-footer-email {
          overflow-wrap: anywhere;
        }

        /* =====================================
           COPYRIGHT
        ===================================== */

        .acmw-footer-bottom {
          margin-top: 36px;
          padding-top: 22px;

          border-top: 1px solid rgba(255, 255, 255, 0.1);

          text-align: center;
        }

        .acmw-footer-bottom p {
          margin: 0;

          color: #777b91;

          font-size: 12px;
          font-weight: 400;

          line-height: 1.6;
          letter-spacing: 0.06em;
        }

        /* =====================================
           TABLET / MINIMIZED LAPTOP
           KEEP THREE COLUMNS
        ===================================== */

        @media (min-width: 701px) and (max-width: 1050px) {

          .acmw-footer-container {
            padding: 34px 24px 20px;
          }

          .acmw-footer-grid {
            grid-template-columns:
              minmax(0, 1.25fr)
              minmax(0, 0.7fr)
              minmax(0, 1fr);

            column-gap: 22px;
          }

          .acmw-footer-logo,
          .acmw-footer-logo img {
            width: 190px;
            height: 105px;
          }

          .acmw-footer h3 {
            font-size: 14px;
          }

          .acmw-footer-tagline,
          .acmw-footer-focus-list span,
          .acmw-footer-links nav a,
          .acmw-footer-socials a {
            font-size: 14px;
          }

          .acmw-footer-socials {
            gap: 17px;
          }
        }

        /* =====================================
           MOBILE — TWO COLUMNS

           LEFT:
           LOGO + TAGLINE + FOCUS AREAS

           RIGHT:
           QUICK LINKS
           CONNECT WITH US BELOW
        ===================================== */

        @media (max-width: 700px) {

          .acmw-footer-container {
            padding: 28px 24px 20px;
          }

          .acmw-footer-grid {
  display: grid;

  grid-template-columns:
    minmax(0, 1fr)
    minmax(0, 0.85fr);

  column-gap: 24px;
  row-gap: 28px;

  align-items: start;
}

          /* LEFT COLUMN */

          .acmw-footer-brand {
            grid-column: 1;
            grid-row: 1 / 3;
            min-width: 0;
          }

          /* RIGHT TOP */

          .acmw-footer-links {
            grid-column: 2;
            grid-row: 1;
            min-width: 0;
          }

          /* RIGHT BOTTOM */

          .acmw-footer-connect {
            grid-column: 2;
            grid-row: 2;
            min-width: 0;
          }

          /* BIGGER MOBILE LOGO */

          .acmw-footer-logo,
          .acmw-footer-logo img {
            width: min(100%, 180px);
            height: 100px;
          }

          .acmw-footer-tagline {
            margin-top: 0;
            font-size: 13px;
          }

          .acmw-footer-focus {
            margin-top: 22px;
          }

          .acmw-footer h3 {
            font-size: 13px;
            margin-bottom: 15px;
            letter-spacing: 0.04em;
          }

          .acmw-footer-focus-list {
            gap: 12px;
          }

          .acmw-footer-focus-list span,
          .acmw-footer-links nav a,
          .acmw-footer-socials a {
            font-size: 13px;
          }

          .acmw-footer-links nav {
            gap: 14px;
          }

          .acmw-footer-socials {
            gap: 15px;
          }

          .acmw-footer-socials a {
            gap: 7px;
            align-items: flex-start;
          }

          .acmw-footer-socials svg {
            width: 17px;
            height: 17px;
          }

          .acmw-footer-email {
            overflow-wrap: anywhere;
            font-size: 12px;
          }

          .acmw-footer-bottom {
            margin-top: 30px;
          }
        }

        /* =====================================
           SMALL PHONES
        ===================================== */

        @media (max-width: 400px) {

          .acmw-footer-container {
            padding-left: 18px;
            padding-right: 18px;
          }

          .acmw-footer-grid {
  grid-template-columns:
    minmax(0, 1fr)
    minmax(0, 0.85fr);

  column-gap: 12px;
}

          .acmw-footer-logo,
          .acmw-footer-logo img {
            width: min(100%, 170px);
            height: 90px;
          }

          .acmw-footer h3 {
            font-size: 12px;
          }

          .acmw-footer-tagline,
          .acmw-footer-focus-list span,
          .acmw-footer-links nav a,
          .acmw-footer-socials a {
            font-size: 12px;
          }

          .acmw-footer-email {
            font-size: 11px;
          }
        }

        /* =====================================
           ACCESSIBILITY
        ===================================== */

        .acmw-footer a:focus-visible {
          outline: 2px solid #74b7f4;
          outline-offset: 4px;
          border-radius: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .acmw-footer a {
            transition: none;
          }
        }

      `}</style>

    </footer>
  );
}
