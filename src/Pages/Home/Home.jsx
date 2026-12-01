
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import DotGrid from "../../components/DotGrid";
import "./Home.css";

/* =========================================
   DOMAINS
========================================= */

const domains = [
  {
    title: "Web Dev",
    fullTitle: "Web Development",
    image:
      "https://thumbs.dreamstime.com/b/developer-working-source-codes-computer-office-displaying-program-code-python-programming-243004463.jpg",
    description:
      "Building responsive, scalable, and interactive web applications using modern frameworks.",
  },
  {
    title: "DSA",
    fullTitle: "Data Structures & Algorithms",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/072/495/310/small/glowing-blue-network-connections-on-dark-background-photo.jpg",
    description:
      "Mastering data structures and algorithms to solve complex computational problems.",
  },
  {
    title: "AI / ML",
    fullTitle: "Artificial Intelligence & Machine Learning",
    image:
      "https://www.deloitte.com/content/dam/assets-zone3/us/en/img/dm-img-lg/campaigns/2026/the-state-of-ai/ai-key-finding-1.jpg",
    description:
      "Developing intelligent systems that learn from data and make predictions.",
  },
  {
    title: "SMGD",
    fullTitle: "Social Media & Graphic Design",
    image:
      "https://undergradcareers.nd.edu/assets/392215/1200x/graphicdesign3.jpg",
    description:
      "Creating visual identities, graphics, and digital content.",
  },
];

/* =========================================
   THOUGHTS
========================================= */

const quotes = [
  {
    text: "Computing is too important to be left to men.",
    author: "Karen Spärck Jones",
    image: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5vXHqPBQRf_xEVV6FA_kEf2on59X8rYowrBi13pzN-qvjyQwKedVvH3w&s=10`,
  },
  {
    text: "The most damaging phrase in the language is, 'It's always been done that way.'",
    author: "Grace Hopper",
    image: `https://www.womenshistory.org/sites/default/files/images/2018-07/Hopper-3%20square.jpg`,
  },
  {
    text: "I am not afraid of storms, for I am learning how to sail my ship.",
    author: "Louisa May Alcott",
    image: `https://digilibraries-com.s3.eu-central-1.amazonaws.com/avatars/841817bd-58bf-4926-9327-bb6134199c71.jpg`,
  },
  {
    text: "There is no limit to what we, as women, can accomplish.",
    author: "Michelle Obama",
    image: `https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcT01hz901sPNu1uJvAnh1QC1_1OIh7ApRazxK_-JNq_cDoA32Z3myFdpQw8qY5J8-m5q2UFtF7B9swh-98`,
  },
  {
    text: "You can't be what you can't see.",
    author: "Marian Wright Edelman",
    image: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSigvyDhfqTquOJrQAVP77-J08W73z8mG3wrE3aroXjdw&s=10`,
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    image: `https://www.womenshistory.org/sites/default/files/styles/main_image/public/Eleanor-Roosevelt-Square.png`,
  },
  {
    text: "Women belong in all places where decisions are being made.",
    author: "Ruth Bader Ginsburg",
    image: `https://www.womenshistory.org/sites/default/files/styles/main_image/public/images/2021-03/RuthBaderGinsburg_Square.jpg`,
  },
  {
    text: "If you want to set a new standard, sometimes you have to ignore the old one.",
    author: "Radia Perlman",
    image: `https://cdn.theatlantic.com/thumbor/Ki7Yffdd7RCO_3jqMJGNcQr14V4=/126x44:2810x2057/1200x900/media/img/mt/2014/02/radia/original.jpg`,
  },
];

/* =========================================
   FEATURED EVENTS
========================================= */

const featuredEvents = [
  {
    title: "Tech Sessions",
    subtitle: "Ideas from the community",
    image: `${import.meta.env.BASE_URL}images/featured-events/tech.jpg`,
  },
  {
    title: "Hackathons",
    subtitle: "Create something remarkable",
    image: `${import.meta.env.BASE_URL}images/featured-events/hack.jpg`,
  },
  {
    title: "Community",
    subtitle: "People, projects and memories",
    image: `${import.meta.env.BASE_URL}images/featured-events/comm.jpg`,
  },
  {
    title: "Workshops",
    subtitle: "Learn and build together",
    image: `${import.meta.env.BASE_URL}images/featured-events/work.jpg`,
  },
  {
    title: "Mentorship",
    subtitle: "Grow with guidance",
    image: `${import.meta.env.BASE_URL}images/featured-events/mentor.jpg`,
  },
];

/* =========================================
   RESPONSIVE PARTICLE HERO

   Desktop design is used as the reference.
   Mobile scales the complete particle
   network instead of generating a
   different sparse design.
========================================= */

function ParticleHero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const BLUE = "#3b82f6";

    /*
      PARTICLE SETTINGS

      These values define the original
      desktop network appearance.
    */

    const NODE_COUNT = 750;
    const INITIAL_CONNECTION = 110;
    const FINAL_CONNECTION = 45;
    const NODE_RADIUS = 1.6;
    const LINE_OPACITY = 0.35;
    const LINE_WIDTH = 0.8;

    /*
      DESIGN REFERENCE

      Letter targets are generated using
      this reference width so the mobile
      network retains the desktop design.
    */

    const REFERENCE_WIDTH = 1100;
    const REFERENCE_HEIGHT = 650;

    let width = 0;
    let height = 0;

    let nodes = [];
    let forming = false;
    let settled = false;

    let connectionDistance = INITIAL_CONNECTION;
    let networkScale = 1;

    let frameId = null;
    let formationTimer = null;
    let settleTimer = null;
    let resizeObserver = null;

    let previousWidth = 0;
    let previousHeight = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =====================================
       ORIGINAL NETWORK TARGETS

       Generated once at reference size.
       These targets are scaled uniformly.
    ===================================== */

    function createReferenceTargets() {
      const offscreen = document.createElement("canvas");
      const offctx = offscreen.getContext("2d");

      if (!offctx) return [];

      offscreen.width = REFERENCE_WIDTH;
      offscreen.height = REFERENCE_HEIGHT;

      const fontSize = 180;

      offctx.font = `700 ${fontSize}px Arial`;
      offctx.textAlign = "center";
      offctx.textBaseline = "middle";
      offctx.strokeStyle = "#ffffff";
      offctx.lineWidth = 4;

      offctx.strokeText(
        "ACM-W",
        REFERENCE_WIDTH / 2,
        REFERENCE_HEIGHT / 2,
        REFERENCE_WIDTH * 0.9
      );

      const data = offctx.getImageData(
        0,
        0,
        REFERENCE_WIDTH,
        REFERENCE_HEIGHT
      ).data;

      const points = [];

      for (let y = 0; y < REFERENCE_HEIGHT; y += 4) {
        for (let x = 0; x < REFERENCE_WIDTH; x += 4) {
          const index =
            (y * REFERENCE_WIDTH + x) * 4 + 3;

          if (data[index] > 120) {
            points.push({ x, y });
          }
        }
      }

      return points;
    }

    const referenceTargets = createReferenceTargets();

    /* =====================================
       RESPONSIVE NETWORK GEOMETRY
    ===================================== */

    function getNetworkGeometry() {
      const mobile = width <= 720;

      /*
        On mobile, the original network
        is scaled uniformly, not rebuilt.
      */

      const availableWidth = width * (
        mobile ? 0.88 : 0.92
      );

      const scale = Math.min(
        availableWidth / REFERENCE_WIDTH,
        mobile ? 0.8 : 1
      );

      /*
        Vertical placement:
        mobile clears the fixed navbar.
        desktop retains original position.
      */

      const centerY = mobile
        ? Math.max(
            205,
            Math.min(height * 0.39, height - 230)
          )
        : height * 0.42;

      return {
        scale,
        centerX: width / 2,
        centerY,
      };
    }

    function getScaledTargets() {
      const geometry = getNetworkGeometry();

      networkScale = geometry.scale;

      return referenceTargets.map((point) => ({
        x:
          geometry.centerX +
          (point.x - REFERENCE_WIDTH / 2) *
            geometry.scale,

        y:
          geometry.centerY +
          (point.y - REFERENCE_HEIGHT / 2) *
            geometry.scale,
      }));
    }

    /* =====================================
       PARTICLE CLASS
    ===================================== */

    class Node {
      constructor(x, y) {
        this.x = x;
        this.y = y;

        this.vx = (Math.random() - 0.5) * 4;
        this.vy = (Math.random() - 0.5) * 4;

        this.tx = null;
        this.ty = null;

        this.phase = Math.random() * Math.PI * 2;
      }

      update(time) {
        if (forming && this.tx !== null) {
          this.x += (this.tx - this.x) * 0.12;
          this.y += (this.ty - this.y) * 0.12;

          if (settled && !reducedMotion) {
            this.x +=
              Math.sin(time * 0.002 + this.phase) *
              0.08 * networkScale;

            this.y +=
              Math.cos(time * 0.002 + this.phase) *
              0.08 * networkScale;
          }
        } else {
          this.x += this.vx;
          this.y += this.vy;

          if (this.x <= 0 || this.x >= width) {
            this.vx *= -1;
            this.x = Math.max(
              0,
              Math.min(width, this.x)
            );
          }

          if (this.y <= 0 || this.y >= height) {
            this.vy *= -1;
            this.y = Math.max(
              0,
              Math.min(height, this.y)
            );
          }
        }
      }

      draw(radius) {
        ctx.beginPath();
        ctx.arc(
          this.x,
          this.y,
          radius,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = BLUE;
        ctx.fill();
      }
    }

    /* =====================================
       ASSIGN PARTICLES TO LETTERS
    ===================================== */

    function formText() {
      const targets = getScaledTargets();

      if (!targets.length || !nodes.length) return;

      nodes.forEach((node, index) => {
        const targetIndex = Math.floor(
          (index / nodes.length) * targets.length
        );

        const target = targets[
          Math.min(
            targetIndex,
            targets.length - 1
          )
        ];

        node.tx = target.x;
        node.ty = target.y;
      });

      forming = true;

      clearTimeout(settleTimer);

      if (reducedMotion) {
        nodes.forEach((node) => {
          node.x = node.tx;
          node.y = node.ty;
        });

        settled = true;
        connectionDistance = FINAL_CONNECTION;
      } else {
        settleTimer = setTimeout(() => {
          settled = true;
          connectionDistance = FINAL_CONNECTION;
        }, 900);
      }
    }

    /* =====================================
       FULL-SCREEN RESIZE

       Keep the animation covering the
       entire hero at every viewport size.
    ===================================== */

    function resize() {
      const rect = canvas.getBoundingClientRect();

      const newWidth = Math.round(rect.width);
      const newHeight = Math.round(rect.height);

      if (newWidth < 1 || newHeight < 1) return;

      if (
        newWidth === previousWidth &&
        newHeight === previousHeight
      ) {
        return;
      }

      const oldWidth = width;
      const oldHeight = height;

      previousWidth = newWidth;
      previousHeight = newHeight;

      width = newWidth;
      height = newHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(
        dpr, 0, 0, dpr, 0, 0
      );

      if (!nodes.length) {
        /*
          Initial particles fill the
          complete hero, not a small box.
        */

        nodes = Array.from(
          { length: NODE_COUNT },
          () => new Node(
            Math.random() * width,
            Math.random() * height
          )
        );
      } else if (!forming) {
        /*
          Preserve scattered particle
          positions during a resize.
        */

        const sx = oldWidth > 0
          ? width / oldWidth
          : 1;

        const sy = oldHeight > 0
          ? height / oldHeight
          : 1;

        nodes.forEach((node) => {
          node.x *= sx;
          node.y *= sy;
        });
      }

      if (forming) {
        /*
          Recalculate the SAME network
          targets at the new scale.
        */

        formText();
      }
    }

    /* =====================================
       NETWORK CONNECTIONS

       Keep original desktop appearance.
       Scale line distances with lettering.
    ===================================== */

    function drawConnections() {
      const scale = forming
        ? networkScale
        : 1;

      const distanceLimit =
        connectionDistance * scale;

      const distanceSquaredLimit =
        distanceLimit * distanceLimit;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;

          const distanceSquared =
            dx * dx + dy * dy;

          if (
            distanceSquared >=
            distanceSquaredLimit
          ) {
            continue;
          }

          const distance = Math.sqrt(
            distanceSquared
          );

          const opacity =
            (1 - distance / distanceLimit) *
            LINE_OPACITY;

          ctx.strokeStyle =
            `rgba(59, 130, 246, ${opacity})`;

          ctx.lineWidth =
            LINE_WIDTH * (forming ? scale : 1);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    /* =====================================
       ANIMATION LOOP
    ===================================== */

    function animate(time) {
      ctx.clearRect(0, 0, width, height);

      drawConnections();

      const radius = forming
        ? NODE_RADIUS * networkScale
        : NODE_RADIUS;

      nodes.forEach((node) => {
        node.update(time);
        node.draw(radius);
      });

      frameId = requestAnimationFrame(
        animate
      );
    }

    /* =====================================
       INITIALIZE
    ===================================== */

    resize();

    if (reducedMotion) {
      formText();
    } else {
      formationTimer = setTimeout(() => {
        formText();
      }, 800);
    }

    frameId = requestAnimationFrame(
      animate
    );

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }

      window.removeEventListener(
        "resize",
        resize
      );

      cancelAnimationFrame(frameId);
      clearTimeout(formationTimer);
      clearTimeout(settleTimer);
    };
  }, []);

  return (
    <section className="home-hero">
      <canvas
        ref={canvasRef}
        className="home-hero-canvas"
        role="img"
        aria-label="Animated ACM-W particle network"
      />

      <div className="home-hero-text">
        <div
          className="home-hero-backlight"
          aria-hidden="true"
        />

        <h1>Manipal Chapter</h1>

        <div
          className="home-hero-accent"
          aria-hidden="true"
        >
          <span />
        </div>

        <p>Empowering Women in Computing</p>
      </div>
    </section>
  );
}

/* =========================================
   DOMAIN CARD
========================================= */

function DomainCard({ domain }) {
  return (
    <article className="home-domain-tile">
      <img
        src={domain.image}
        alt=""
        loading="lazy"
      />

      <div className="home-domain-shade" />

      <div className="home-domain-copy">
        <h3>{domain.fullTitle}</h3>
        <p>{domain.description}</p>
      </div>
    </article>
  );
}

/* =========================================
   FEATURED EVENTS CAROUSEL
========================================= */

function FeaturedEvents() {
  const [active, setActive] = useState(2);

  const previous = () => {
    setActive(
      (i) =>
        (i - 1 + featuredEvents.length) %
        featuredEvents.length
    );
  };

  const next = () => {
    setActive(
      (i) => (i + 1) % featuredEvents.length
    );
  };

  return (
    <section className="home-section home-featured-section">
      <div className="home-section-heading">
        <h2 className="home-section-title">
          What We've Been Up To
        </h2>

        <p>
          Moments from our workshops, sessions and community.
        </p>
      </div>

      <div className="home-event-showcase">
        <button
          className="home-event-arrow"
          onClick={previous}
          type="button"
          aria-label="Previous featured event"
        >
          ‹
        </button>

        <div
          className="home-event-stage"
          aria-label="Featured event carousel"
        >
          {featuredEvents.map((event, index) => {
            const n = featuredEvents.length;
            const raw = (index - active + n) % n;
            const offset = raw > n / 2 ? raw - n : raw;

            return (
              <button
                key={event.title}
                type="button"
                className={`home-event-poster ${
                  offset === 0 ? "is-active" : ""
                }`}
                style={{
                  "--shift": `${offset * 73}%`,
                  "--mobile-shift": `${offset * 58}%`,
                  "--drop": `${Math.abs(offset) * 19}px`,
                  "--mobile-drop": `${Math.abs(offset) * 12}px`,
                  "--turn": `${offset * -7}deg`,
                  "--mobile-turn": `${offset * -5}deg`,
                  "--size": 1 - Math.abs(offset) * 0.12,
                  "--mobile-size":
                    1 - Math.abs(offset) * 0.13,
                  opacity: 1 - Math.abs(offset) * 0.22,
                  zIndex: n - Math.abs(offset),
                }}
                onClick={() => setActive(index)}
                aria-label={`Show ${event.title}`}
                aria-pressed={offset === 0}
              >
                <img
                  src={event.image}
                  alt=""
                  loading="lazy"
                />

                <span className="home-event-poster-caption">
                  <strong>{event.title}</strong>
                  <small>{event.subtitle}</small>
                </span>
              </button>
            );
          })}
        </div>

        <button
          className="home-event-arrow"
          onClick={next}
          type="button"
          aria-label="Next featured event"
        >
          ›
        </button>
      </div>

      <div className="home-event-actions">
        <Link
          to="/events"
          className="home-pill home-pill-primary"
        >
          Explore Events
        </Link>

        <Link
          to="/events/upcoming"
          className="home-pill"
        >
          Upcoming Events
        </Link>
      </div>
    </section>
  );
}

/* =========================================
   AUTHOR PORTRAIT
========================================= */

function AuthorPortrait({ quote }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [quote.image]);

  if (failed || !quote.image) {
    return (
      <div className="home-thoughts-placeholder">
        <span aria-hidden="true">
          {quote.author
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </span>

        <small>{quote.author}</small>
      </div>
    );
  }

  return (
    <img
      src={quote.image}
      alt={quote.author}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* =========================================
   THOUGHTS — VERTICAL SLIDER
========================================= */

function Thoughts() {
  const [active, setActive] = useState(0);
  const count = quotes.length;

  const previous = () => {
    setActive((i) => (i - 1 + count) % count);
  };

  const next = () => {
    setActive((i) => (i + 1) % count);
  };

  return (
    <section className="home-section home-thoughts-section">
      <div className="home-section-heading">
        <h2 className="home-section-title">
          Thoughts
        </h2>
      </div>

      <div className="home-thoughts-panel">
        <div className="home-thoughts-visual">
          <div className="home-thoughts-spotlight" />

          <div className="home-thoughts-portrait-track">
            {quotes.map((quote, index) => {
              const raw = (index - active + count) % count;
              const offset =
                raw > count / 2 ? raw - count : raw;
              const distance = Math.abs(offset);

              return (
                <button
                  key={quote.author}
                  type="button"
                  className={`home-thoughts-portrait ${
                    offset === 0 ? "is-active" : ""
                  }`}
                  style={{
                    "--portrait-offset": offset,
                    "--portrait-distance": distance,
                    zIndex: count - distance,
                  }}
                  onClick={() => setActive(index)}
                  aria-label={`Show quote by ${quote.author}`}
                  aria-pressed={offset === 0}
                  tabIndex={distance <= 2 ? 0 : -1}
                >
                  <AuthorPortrait quote={quote} />
                </button>
              );
            })}
          </div>

          <div
            className="home-thoughts-center-frame"
            aria-hidden="true"
          />
        </div>

        <div className="home-thoughts-copy">
          <div
            className="home-thoughts-quote-content"
            key={active}
            aria-live="polite"
            aria-atomic="true"
          >
            <span
              className="home-quote-symbol"
              aria-hidden="true"
            >
              “
            </span>

            <blockquote>
              {quotes[active].text}
            </blockquote>

            <p className="home-quote-author">
              — {quotes[active].author}
            </p>
          </div>

          <div className="home-quote-controls">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous quote"
            >
              ←
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next quote"
            >
              →
            </button>

            <span>
              {String(active + 1).padStart(2, "0")}
              {" / "}
              {String(count).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   MAIN HOMEPAGE
========================================= */

export default function Home() {
  return (
    <main className="home-root">
      <div
        className="home-dotgrid-background"
        aria-hidden="true"
      >
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#271e37"
          activeColor="#1C90CE"
          proximity={120}
          returnDuration={1.5}
        />
      </div>

      <div className="home-content">
        <ParticleHero />

        {/* ABOUT US */}

        <section className="home-section home-about-section">
          <div className="home-section-heading">
            <h2 className="home-section-title">
              About Us
            </h2>
          </div>

          <div className="home-about-editorial">
            <div className="home-about-visual">
              <img
                src={`${import.meta.env.BASE_URL}images/board1.jpeg`}
                alt="ACM-W Manipal Chapter"
                loading="lazy"
              />
            </div>

            <div className="home-about-copy">
              <h3>
                Empowering the next generation of{" "}
                <em>women in technology.</em>
              </h3>

              <p>
                ACM-W supports, celebrates and advocates
                internationally for the full engagement
                of women in all aspects of computer science.
              </p>

              <p>
                The Manipal chapter of ACM-W wishes to
                carry forward the vision of ACM-W in
                establishing a society that not only
                motivates young girls to become zealous
                programmers but also provides them with
                adequate resources and the right
                mentorship at every step in their path.
              </p>

              <Link
                className="home-pill home-pill-primary"
                to="/board"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </section>

        {/* DOMAINS */}

        <section className="home-section home-domains-section">
          <div className="home-section-heading">
            <h2 className="home-section-title">
              Our Domains
            </h2>

            <p>
              Explore the different fields where creativity,
              technology and innovation meet.
            </p>
          </div>

          <div className="home-domains-equal-grid">
            {domains.map((domain) => (
              <DomainCard
                key={domain.title}
                domain={domain}
              />
            ))}
          </div>
        </section>

        {/* EVENTS */}
        <FeaturedEvents />

        {/* THOUGHTS */}
        <Thoughts />
      </div>
    </main>
  );
}
