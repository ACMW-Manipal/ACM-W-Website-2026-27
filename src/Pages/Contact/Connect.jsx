
import React from "react";

import LinkedInIcon from "../../Assets/Contact/LinkedIn.svg";
import InstagramIcon from "../../Assets/Contact/Insta.svg";
import GithubIcon from "../../Assets/Contact/GitHub.svg";
import MailIcon from "../../Assets/Contact/Mail.svg";
import LocationIcon from "../../Assets/Contact/Location.svg";

export default function Connect() {
  const brandBlueFilter = {
    filter:
      "brightness(0) saturate(100%) invert(29%) sepia(43%) saturate(1137%) hue-rotate(176deg) brightness(94%) contrast(89%)",
  };

  const circleStyle = {
    background: "rgba(43, 96, 158, 0.15)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(43, 96, 158, 0.3)",
    boxShadow: "0 0 25px rgba(43, 96, 158, 0.4)",
  };

  const socials = [
    {
      name: "LinkedIn",
      subtitle: "Let's Connect",
      icon: LinkedInIcon,
      url: "https://www.linkedin.com/company/acm-w-manipal/",
      className: "social-circle-linkedin",
    },
    {
      name: "Instagram",
      subtitle: "Share your Ideas",
      icon: InstagramIcon,
      url: "https://www.instagram.com/acmwmanipal",
      className: "social-circle-instagram",
    },
    {
      name: "GitHub",
      subtitle: "Fork & Contribute",
      icon: GithubIcon,
      url: "https://github.com/ACMW-Manipal",
      className: "social-circle-github",
    },
  ];

  return (
    <section className="connect-section">

      {/* CONNECT WITH US HEADING */}

      <div className="connect-heading group">
        <h2 className="connect-original-heading">
          CONNECT{" "}
          <span className="animate-pulse">
            WITH US
          </span>
        </h2>

        <div className="connect-heading-line"></div>

        {/*<p>
          Explore our social media handles to know about our
          latest events, programs and insights.
        </p>*/}
      </div>

      {/* TWO COLUMN LAYOUT */}

      <div className="connect-two-columns">

        {/* LEFT: GET IN TOUCH */}

        <div className="connect-left-column">

          <div className="connect-info-box">

            <h3>Get in Touch</h3>

            <div className="connect-info-items">

              {/* LOCATION */}

              <div className="connect-info-item">
                <img
                  src={LocationIcon}
                  alt="Location"
                  style={brandBlueFilter}
                />

                <div>
                  <h4>Visit Us:</h4>

                  <p>
                    Manipal Institute Of Technology,
                    Eshwar Nagar,
                    <br />
                    Manipal, Karnataka
                  </p>
                </div>
              </div>

              {/* EMAIL */}

              <div className="connect-info-item">
                <img
                  src={MailIcon}
                  alt="Email"
                  style={brandBlueFilter}
                />

                <div>
                  <h4>Mail Us:</h4>

                  <a href="mailto:acmw.manipal@gmail.com">
                    acmw.manipal@gmail.com
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT: SOCIAL CIRCLES */}

        <div className="connect-social-column">

          {/* LINKEDIN AND INSTAGRAM */}

          <div className="connect-social-top">
            {socials.slice(0, 2).map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${social.className}`}
                aria-label={`Visit ACM-W Manipal on ${social.name}`}
              >
                <div
                  className="connect-social-circle"
                  style={circleStyle}
                >
                  <img
                    src={social.icon}
                    alt=""
                  />

                  <span className="connect-social-name">
                    {social.name}
                  </span>

                  <span className="connect-social-subtitle">
                    {social.subtitle}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* GITHUB CENTERED BELOW */}

          <a
            href={socials[2].url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group ${socials[2].className}`}
            aria-label="Visit ACM-W Manipal on GitHub"
          >
            <div
              className="connect-social-circle"
              style={circleStyle}
            >
              <img
                src={GithubIcon}
                alt=""
              />

              <span className="connect-social-name">
                GitHub
              </span>

              <span className="connect-social-subtitle">
                Fork & Contribute
              </span>
            </div>
          </a>

        </div>
      </div>

      {/* ORIGINAL SOCIAL ANIMATIONS */}

      <style>{`
        @keyframes connect-pulse-glow {
          0%, 100% {
            box-shadow: 0 0 25px rgba(43, 96, 158, 0.4);
          }
          50% {
            box-shadow: 0 0 40px rgba(43, 96, 158, 0.6);
          }
        }

        .social-circle-linkedin .connect-social-circle,
        .social-circle-instagram .connect-social-circle,
        .social-circle-github .connect-social-circle {
          animation: connect-pulse-glow 3s ease-in-out infinite;
        }

        .social-circle-linkedin:hover .connect-social-circle {
          background: rgba(0, 119, 181, 0.25) !important;
          border-color: rgba(0, 119, 181, 0.4) !important;
          box-shadow: 0 0 40px rgba(0, 119, 181, 0.7) !important;
          animation: none !important;
        }

        .social-circle-instagram:hover .connect-social-circle {
          background: rgba(214, 41, 118, 0.25) !important;
          border-color: rgba(214, 41, 118, 0.4) !important;
          box-shadow: 0 0 40px rgba(214, 41, 118, 0.7) !important;
          animation: none !important;
        }

        .social-circle-github:hover .connect-social-circle {
          background: rgba(147, 22, 249, 0.25) !important;
          border-color: rgba(147, 22, 249, 0.4) !important;
          box-shadow: 0 0 40px rgba(147, 22, 249, 0.7) !important;
          animation: none !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .connect-social-circle {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
}
