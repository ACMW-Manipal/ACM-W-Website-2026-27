
import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/* =========================================
   ACM-W MANIPAL
   FROSTED FOLDER LOOKBOOK
========================================= */

const PER_PAGE = 4;
const SPINE = 0.07;
const PREVIEW_WIDTH = 1000;
const PREVIEW_HEIGHT = 760;

const clamp = (n, min, max) =>
  Math.max(min, Math.min(max, n));

const clamp01 = (n) => clamp(n, 0, 1);

const PAPER = [
  { dx: 0.05, dy: -0.04, w: 0.9, h: 0.955, r: -1.6 },
  { dx: 0.062, dy: 0.004, w: 0.94, h: 0.93, r: 1.1 },
  { dx: 0.055, dy: 0.036, w: 0.86, h: 0.96, r: -0.5 },
];

const STACK = [
  { dx: -0.02, r: -2.2 },
  { dx: 0.025, r: 1.4 },
  { dx: -0.01, r: -0.8 },
  { dx: 0.015, r: 0.6 },
];

const ROTATIONS = [-3, 1.6, -1.4, 2.8];

/* =========================================
   LAYOUT CALCULATIONS
========================================= */

function calculateLayout(W, H, count) {
  const compact = W < 700;
  const gutter = compact ? 16 : W < 1100 ? 40 : 56;
  const bottom = compact ? 105 : 95;

  const centerY = (H - bottom) / 2;
  const availableH = H - bottom - 45;

  const folderH = Math.max(
    120,
    Math.round(
      compact
        ? Math.min(
            availableH / 1.25,
            (W - gutter * 2) / 0.85
          )
        : Math.min(
            availableH / 1.3,
            H * 0.66,
            (W / 2 - gutter) / 0.92
          )
    )
  );

  const folderW = Math.round(folderH * 0.75);

  const closedX = (W - folderW) / 2;
  const folderY = centerY - folderH / 2;

  const columns = compact
    ? Math.min(2, Math.max(count, 1))
    : Math.max(count, 1);

  const rows = Math.ceil(
    Math.max(count, 1) / columns
  );

  const gap = Math.max(
    12,
    Math.round(folderW * 0.06)
  );

  const availableW =
    W - gutter * 2 - gap * (columns - 1);

  const photoW = Math.max(
    45,
    Math.floor(
      Math.min(
        availableW / columns,
        folderW * 0.66,
        compact
          ? (availableH - gap * (rows - 1)) /
              rows /
              1.36
          : folderW
      )
    )
  );

  const photoH = Math.round(photoW * 1.36);

  const cards = [];

  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / columns);
    const col = i % columns;

    const itemsInRow = Math.min(
      columns,
      count - row * columns
    );

    cards.push({
      x:
        W / 2 +
        (col - (itemsInRow - 1) / 2) *
          (photoW + gap),

      y:
        centerY +
        (row - (rows - 1) / 2) *
          (photoH + gap),

      rotation:
        ROTATIONS[i % 4] *
        (compact ? 0.5 : 1),
    });
  }

  const clipW = folderW * 0.27;

  const clipStart = {
    x: closedX + folderW - clipW * 0.07,
    y: folderY + folderH * 0.415,
  };

  const clipEnd = compact
    ? {
        x: W / 2 + folderW * 0.3,
        y: H - 95,
      }
    : {
        x: clipStart.x + folderW * 0.65,
        y: folderY + folderH * 0.97,
      };

  return {
    W,
    H,
    compact,
    folderW,
    folderH,
    closedX,
    folderY,
    photoW,
    photoH,
    cards,
    clipW,
    clipStart,
    clipEnd,
  };
}

/* =========================================
   SPRING PHYSICS
========================================= */

function makeMotion(count, open) {
  const value = open ? 1 : 0;

  return {
    clip: value,
    clipV: 0,
    cover: value,
    coverV: 0,
    prints: Array(count).fill(value),
    printV: Array(count).fill(0),
  };
}

function spring(value, velocity, target, dt, k, damping) {
  const v =
    velocity +
    ((target - value) * k - velocity * damping) * dt;

  return {
    value: value + v * dt,
    velocity: v,
  };
}

function advance(motion, open, milliseconds) {
  let remaining = Math.min(milliseconds, 100) / 1000;

  while (remaining > 0.000001) {
    const dt = Math.min(remaining, 0.008);
    remaining -= dt;

    const clipTarget =
      open || motion.cover > 0.02 ? 1 : 0;

    const clip = spring(
      motion.clip,
      motion.clipV,
      clipTarget,
      dt,
      110,
      19
    );

    motion.clip = clip.value;
    motion.clipV = clip.velocity;

    const printsHome = motion.prints.every(
      (p) => p < 0.06
    );

    const coverTarget = open
      ? motion.clip > 0.4
        ? 1
        : 0
      : printsHome
        ? 0
        : 1;

    const cover = spring(
      motion.cover,
      motion.coverV,
      coverTarget,
      dt,
      26,
      8
    );

    motion.cover = clamp01(cover.value);
    motion.coverV = cover.velocity;

    for (let i = 0; i < motion.prints.length; i++) {
      let target = 0;

      if (open) {
        const ready =
          i === motion.prints.length - 1 ||
          motion.prints[i + 1] > 0.2;

        target =
          motion.cover > 0.56 && ready
            ? 1
            : 0;
      }

      const result = spring(
        motion.prints[i],
        motion.printV[i],
        target,
        dt,
        90,
        15.5
      );

      motion.prints[i] = result.value;
      motion.printV[i] = result.velocity;
    }
  }

  const goal = open ? 1 : 0;

  return (
    Math.abs(motion.clip - goal) < 0.004 &&
    Math.abs(motion.clipV) < 0.05 &&
    Math.abs(motion.cover - goal) < 0.004 &&
    Math.abs(motion.coverV) < 0.05 &&
    motion.prints.every(
      (p, i) =>
        Math.abs(p - goal) < 0.004 &&
        Math.abs(motion.printV[i]) < 0.05
    )
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function FrostedFolderLookbook({
  title = "2025",
  subtitle = "ACM-W MANIPAL",
  line = "EVENT ARCHIVE",
  footer = "MEMORIES & MILESTONES",
  wordmark = "ACM-W",
  sheets = [],
  openLabel = "Open Folder",
  closeLabel = "Close Folder",
  tint = "#2B609E",
  paper = "#f3f7f9",
  background = "#030014",
  defaultOpen = false,
  initialPage = 0,
  preview = false,
  onPreviewClick,
  onOpenChange,
  onSheetClick,
  height = "min(760px, 85svh)",
  className = "",
}) {
  const pageCount = Math.max(
    1,
    Math.ceil(sheets.length / PER_PAGE)
  );

  const [page, setPage] = useState(() =>
    clamp(initialPage, 0, pageCount - 1)
  );

  const currentPage = clamp(
    page,
    0,
    pageCount - 1
  );

  const list = preview
    ? []
    : sheets.slice(
        currentPage * PER_PAGE,
        (currentPage + 1) * PER_PAGE
      );

  const count = list.length;

  const [open, setOpen] = useState(
    preview ? false : defaultOpen
  );

  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });

  const rootRef = useRef(null);
  const shellRef = useRef(null);
  const coverRef = useRef(null);
  const clipRef = useRef(null);
  const printRefs = useRef([]);

  const rafRef = useRef(0);
  const lastFrameRef = useRef(0);

  const openRef = useRef(
    preview ? false : defaultOpen
  );

  const motionRef = useRef(
    makeMotion(count, preview ? false : defaultOpen)
  );

  const layoutRef = useRef(null);
  const reducedRef = useRef(false);

  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  /* =========================================
     DRAW FOLDER AND PHOTOGRAPHS
  ========================================= */

  const paint = useCallback(() => {
    const L = layoutRef.current;
    if (!L) return;

    const M = motionRef.current;
    const progress = clamp01(M.cover);
    
    // Same 180-degree book opening on desktop and mobile
    const angle = progress * 180;

    const cosine = Math.cos(
      (angle * Math.PI) / 180
    );

    const leftEdge = Math.min(
      0,
      SPINE * L.folderW +
        (1 - SPINE) * L.folderW * cosine
    );

    const folderX =
      L.W / 2 - (leftEdge + L.folderW) / 2;

    const folderY = L.folderY;

    if (shellRef.current) {
      shellRef.current.style.transform =
        `translate3d(${folderX}px, ${folderY}px, 0)`;
    }

    if (coverRef.current) {
      coverRef.current.style.transform =
        `rotateY(${-angle}deg)`;

      coverRef.current.style.opacity = "1";
      coverRef.current.style.pointerEvents = "auto";
    }


    if (clipRef.current) {
      const p = clamp01(M.clip);

      const x =
        (L.clipEnd.x - L.clipStart.x) * p -
        (folderX - L.closedX);

      const y =
        (L.clipEnd.y - L.clipStart.y) * p;

      clipRef.current.style.transform =
        `translate3d(${x}px, ${y}px, 0) ` +
        `rotate(${p * 18}deg)`;
    }

    printRefs.current.forEach((element, i) => {
      if (!element || !L.cards[i]) return;

      const p = clamp01(M.prints[i]);
      const stack = STACK[i % 4];
      const destination = L.cards[i];

      const homeX =
        folderX +
        L.folderW * (0.535 + stack.dx);

      const homeY =
        folderY +
        L.folderH * (0.04 + i * 0.012) +
        L.photoH / 2;

      const x =
        homeX + (destination.x - homeX) * p;

      const y =
        homeY + (destination.y - homeY) * p;

      const rotation =
        stack.r +
        (destination.rotation - stack.r) * p;

      element.style.transform =
        `translate3d(${
          x - L.photoW / 2 - folderX
        }px, ${
          y - L.photoH / 2 - folderY
        }px, 0) rotate(${rotation}deg)`;

      element.style.zIndex =
        progress > 0.55 ? String(10 + i) : "2";

      element.style.pointerEvents =
        openRef.current && p > 0.9
          ? "auto"
          : "none";
    });
  }, []);

  /* =========================================
     RUN SPRING ANIMATION
  ========================================= */

  const animate = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    lastFrameRef.current = 0;

    const frame = (now) => {
      const elapsed = lastFrameRef.current
        ? Math.min(now - lastFrameRef.current, 50)
        : 16;

      lastFrameRef.current = now;

      if (reducedRef.current) {
        motionRef.current = makeMotion(
          count,
          openRef.current
        );

        paint();
        rafRef.current = 0;
        return;
      }

      const finished = advance(
        motionRef.current,
        openRef.current,
        elapsed
      );

      paint();

      if (finished) {
        motionRef.current = makeMotion(
          count,
          openRef.current
        );

        paint();
        rafRef.current = 0;
        return;
      }

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
  }, [count, paint]);

  /* =========================================
     RESPONSIVE MEASUREMENT
  ========================================= */

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;

      if (
        !rect ||
        rect.width < 10 ||
        rect.height < 10
      ) {
        return;
      }

      setDimensions({
        width: rect.width,
        height: rect.height,
      });

      layoutRef.current = calculateLayout(
        preview ? PREVIEW_WIDTH : rect.width,
        preview ? PREVIEW_HEIGHT : rect.height,
        preview ? 0 : count
      );

      paint();
    });

    observer.observe(root);

    return () => observer.disconnect();
  }, [preview, count, paint]);

  /* =========================================
     REDUCED MOTION
  ========================================= */

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => {
      reducedRef.current = media.matches;
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  /* =========================================
     RESET ANIMATION WHEN PAGE CHANGES
  ========================================= */

  useLayoutEffect(() => {
    cancelAnimationFrame(rafRef.current);

    motionRef.current = makeMotion(
      count,
      openRef.current
    );

    paint();
  }, [count, currentPage, paint]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* =========================================
     OPEN / CLOSE
  ========================================= */

  const toggle = useCallback(
    (value) => {
      if (preview) return;

      const next =
        typeof value === "boolean"
          ? value
          : !openRef.current;

      if (next === openRef.current) return;

      openRef.current = next;
      setOpen(next);

      onOpenChange?.(next);
      animate();
    },
    [preview, animate, onOpenChange]
  );

  useEffect(() => {
    if (!open || preview) return;

    const handleKey = (event) => {
      if (event.key === "Escape") {
        toggle(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [open, preview, toggle]);

  /* =========================================
     PAGINATION
  ========================================= */

  const changePage = (direction) => {
    const next = clamp(
      currentPage + direction,
      0,
      pageCount - 1
    );

    if (next === currentPage) return;

    cancelAnimationFrame(rafRef.current);
    setPage(next);
  };

  const handlePrintClick = (event, sheet, index) => {
    event.stopPropagation();

    if (!openRef.current || preview) return;

    onSheetClick?.(
      sheet,
      currentPage * PER_PAGE + index
    );
  };

  const L = layoutRef.current;

  const fw = L?.folderW || 0;
  const fh = L?.folderH || 0;
  const pw = L?.photoW || 0;
  const ph = L?.photoH || 0;
  const clipW = L?.clipW || 0;

  const previewScale = preview
  ? Math.min(
      (dimensions.width * 1.55) / PREVIEW_WIDTH,
      (dimensions.height * 1.25) / PREVIEW_HEIGHT
    )
  : 1;

  /* =========================================
     JSX
  ========================================= */

  return (
    <div
      ref={rootRef}
      className={`ffl-root ${
        open ? "ffl-open" : ""
      } ${preview ? "ffl-preview" : ""} ${className}`}
      style={{
        height: preview ? "100%" : height,
        minHeight: preview ? 0 : 440,
        "--ffl-tint": tint,
        "--ffl-paper": paper,
        "--ffl-bg": background,
      }}
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap");

        .ffl-root {
          position: relative;
          width: 100%;
          overflow: hidden;
          isolation: isolate;
          background: var(--ffl-bg);
          color: #dff3f6;
          font-family: "Space Grotesk", sans-serif;
          box-sizing: border-box;
        }

        .ffl-root * {
          box-sizing: border-box;
        }

        .ffl-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(
            52% 46% at 50% 47%,
            rgba(43,96,158,.15),
            transparent 72%
          );
        }

        .ffl-rig {
          position: absolute;
          inset: 0;
          perspective: 1900px;
        }

        .ffl-shell {
          position: absolute;
          left: 0;
          top: 0;
          perspective: 2600px;
          cursor: pointer;
        }

        .ffl-back {
          position: absolute;
          inset: 0;
          z-index: 1;
          border-radius: 3px 11px 11px 3px;
          background: linear-gradient(
            180deg,
            #174d62,
            #082a35 35%,
            #061d27 75%,
            #144b60
          );
          border: 1px solid rgba(145,220,240,.45);
          box-shadow:
            0 40px 80px -30px rgba(0,0,0,.8),
            inset 0 0 40px rgba(100,210,235,.12);
        }

        .ffl-paper {
          position: absolute;
          z-index: 1;
          border-radius: 2px;
          background: linear-gradient(
            180deg,
            #e2ebef,
            #d3dfe5
          );
          box-shadow:
            0 0 0 1px rgba(10,40,50,.12),
            0 6px 16px -8px rgba(0,0,0,.5);
        }

        .ffl-ruled::after {
          content: "";
          position: absolute;
          inset: 9% 11% 12%;
          background: repeating-linear-gradient(
            180deg,
            transparent 0 12px,
            rgba(30,70,84,.11) 12px 13px
          );
        }

        .ffl-sheet {
          position: absolute;
          left: 0;
          top: 0;
          z-index: 2;
          cursor: pointer;
        }

        .ffl-in {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          padding: 7px;
          background: var(--ffl-paper);
          border-radius: 2px;
          box-shadow:
            0 0 0 1px rgba(10,40,50,.16),
            0 10px 24px -10px rgba(0,0,0,.62);
          transition:
            transform .35s ease,
            box-shadow .35s ease;
        }

        .ffl-photo {
          position: relative;
          flex: 1;
          min-height: 0;
          overflow: hidden;
          background: #10242b;
        }

        .ffl-photo img {
          display: block;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          background: #10242b;
        }

        .ffl-caption {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 3px 8px;
          padding-top: 8px;
          color: #10242b;
          font-size: 11px;
          line-height: 1.25;
        }

        .ffl-name {
          font-weight: 600;
        }

        .ffl-code {
          font-size: .78em;
          color: #5d7077;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .ffl-detail {
          grid-column: 1 / -1;
          color: #5d7077;
          font-size: .86em;
        }

        .ffl-open .ffl-sheet:hover .ffl-in {
          transform: translateY(-8px);
          box-shadow:
            0 26px 44px -14px rgba(0,0,0,.7);
        }

        /* FROSTED FRONT COVER */

        .ffl-cover {
          position: absolute;
          z-index: 3;
          top: 0;
          bottom: 0;
          right: 0;
          border-radius: 2px 11px 11px 2px;
          transform-style: preserve-3d;
          background:
            linear-gradient(
              90deg,
              rgba(110,205,230,.2),
              transparent 12%,
              transparent 90%,
              rgba(110,205,230,.2)
            ),
            linear-gradient(
              180deg,
              rgba(45,125,155,.85),
              rgba(7,42,54,.93) 18%,
              rgba(4,24,36,.97) 56%,
              rgba(5,36,48,.93) 80%,
              rgba(50,140,170,.7)
            );
          border: 1px solid rgba(130,220,240,.4);
          backdrop-filter: blur(7px) saturate(1.15);
          -webkit-backdrop-filter:
            blur(7px) saturate(1.15);
          box-shadow:
            inset 0 0 46px rgba(100,210,230,.12);
        }

        .ffl-cover::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            100deg,
            transparent 22%,
            rgba(226,252,255,.12) 50%,
            transparent 78%
          );
        }

        .ffl-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .ffl-head {
          position: absolute;
          left: 13.5%;
          top: 30%;
          display: grid;
          row-gap: 12px;
          text-transform: uppercase;
        }

        .ffl-title {
          margin: 0 0 5px;
          color: #f1fbfc;
          font-family: "Space Grotesk", sans-serif;
          font-size: 38px;
          font-weight: 700;
          letter-spacing: -.04em;
          line-height: 1;
        }

        .ffl-head p {
          margin: 0;
          color: rgba(223,243,246,.9);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .12em;
          line-height: 1.5;
        }

        .ffl-foot {
          position: absolute;
          left: 13.5%;
          right: 8%;
          bottom: 4.2%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6%;
        }

        .ffl-foot p {
          margin: 0;
          color: rgba(223,243,246,.85);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: .08em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .ffl-wordmark {
          color: #e5f6ff;
          font-family: "Arial Black", Arial, sans-serif;
          font-size: 24px;
          font-style: italic;
          font-weight: 900;
          letter-spacing: -.07em;
          white-space: nowrap;
          flex-shrink: 0;
          text-shadow:
            0 1px 0 #ffffff,
            0 3px 8px rgba(130,200,255,.6);
        }

        .ffl-spine {
          position: absolute;
          z-index: 4;
          left: 0;
          top: 0;
          bottom: 0;
          border-radius: 3px 0 0 3px;
          pointer-events: none;
          background: linear-gradient(
            90deg,
            rgba(246,252,252,.92),
            rgba(196,232,236,.62) 30%,
            rgba(238,249,250,.74) 34%,
            rgba(160,216,223,.5) 63%,
            rgba(230,247,249,.6) 67%,
            rgba(120,196,206,.36)
          );
        }
          .ffl-open .ffl-spine {
  z-index: 1;
}

        .ffl-clip {
          position: absolute;
          z-index: 9;
          left: 0;
          top: 0;
          overflow: visible;
          pointer-events: none;
          filter: drop-shadow(
            0 6px 8px rgba(0,0,0,.5)
          );
        }

        /* CONTROLS */

        .ffl-hint {
          position: absolute;
          left: 50%;
          bottom: 70px;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 12px;
          border: none;
          background: transparent;
          color: rgba(223,243,246,.8);
          font-family: inherit;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .2em;
          text-transform: uppercase;
          cursor: pointer;
          white-space: nowrap;
        }

        .ffl-hint-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--ffl-tint);
          box-shadow: 0 0 12px var(--ffl-tint);
        }

        .ffl-pagination {
          position: absolute;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 30;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
        }

        .ffl-page-button {
          padding: 10px 16px;
          border: 1px solid rgba(130,190,235,.35);
          border-radius: 30px;
          background: rgba(43,96,158,.16);
          color: #e5f5ff;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition:
            background .25s,
            box-shadow .25s;
        }

        .ffl-page-button:hover:not(:disabled) {
          background: rgba(43,96,158,.35);
          box-shadow: 0 0 20px rgba(43,96,158,.4);
        }

        .ffl-page-button:disabled {
          opacity: .3;
          cursor: not-allowed;
        }

        .ffl-page-count {
          color: #bcd9e7;
          font-size: 12px;
          white-space: nowrap;
        }

        .ffl-preview {
          background: transparent;
          overflow: visible;
        }

        .ffl-preview .ffl-glow {
          display: none;
        }

        .ffl-preview .ffl-sheet,
        .ffl-preview .ffl-hint,
        .ffl-preview .ffl-pagination {
          display: none;
        }

        .ffl-hint:focus-visible,
        .ffl-page-button:focus-visible,
        .ffl-sheet:focus-visible {
          outline: 2px solid #8bc5ff;
          outline-offset: 4px;
        }

        @media (max-width: 700px) {
          .ffl-caption {
            font-size: 9px;
          }

          .ffl-page-button {
            padding: 8px 11px;
            font-size: 10px;
          }

          .ffl-pagination {
            gap: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ffl-in,
          .ffl-page-button {
            transition: none;
          }
        }
      `}</style>

      <div
        className="ffl-glow"
        aria-hidden="true"
      />

      {/* =====================================
          FOLDER SCENE
      ===================================== */}

      <div
        className="ffl-rig"
        style={{
          visibility: L ? "visible" : "hidden",

          ...(preview
            ? {
                width: PREVIEW_WIDTH,
                height: PREVIEW_HEIGHT,
                inset: "auto",
                left: "50%",
                top: "50%",
                transform:
                  `translate(-50%, -50%) ` +
                  `scale(${previewScale})`,
                transformOrigin: "center",
              }
            : {}),
        }}
      >
        <div
          ref={shellRef}
          className="ffl-shell"
          style={{
            width: fw,
            height: fh,
          }}
          onClick={() => {
            if (preview) {
              onPreviewClick?.();
            } else {
              toggle();
            }
          }}
        >
          {/* FOLDER BACK */}

          <div
            className="ffl-back"
            aria-hidden="true"
          />

          {/* WHITE PAPER STACK */}

          {PAPER.map((sheet, index) => (
            <div
              key={index}
              className={`ffl-paper ${
                index === PAPER.length - 1
                  ? "ffl-ruled"
                  : ""
              }`}
              style={{
                left: `${
                  (0.5 + sheet.dx - sheet.w / 2) *
                  100
                }%`,
                top: `${
                  (0.5 + sheet.dy - sheet.h / 2) *
                  100
                }%`,
                width: `${sheet.w * 100}%`,
                height: `${sheet.h * 100}%`,
                transform: `rotate(${sheet.r}deg)`,
              }}
            />
          ))}

          {/* EVENT PHOTOGRAPHS */}

          {!preview &&
            list.map((sheet, index) => (
              <div
                key={`${currentPage}-${sheet.title}-${index}`}
                ref={(element) => {
                  printRefs.current[index] = element;
                }}
                className="ffl-sheet"
                style={{
                  width: pw,
                  height: ph,
                }}
                role="button"
                tabIndex={open ? 0 : -1}
                aria-hidden={!open}
                aria-label={`View ${sheet.title}`}
                onClick={(event) =>
                  handlePrintClick(
                    event,
                    sheet,
                    index
                  )
                }
                onKeyDown={(event) => {
                  if (
                    open &&
                    (event.key === "Enter" ||
                      event.key === " ")
                  ) {
                    event.preventDefault();

                    handlePrintClick(
                      event,
                      sheet,
                      index
                    );
                  }
                }}
              >
                <div className="ffl-in">
                  <div className="ffl-photo">
                    <img
                      src={sheet.image}
                      alt={sheet.alt || sheet.title}
                      loading="lazy"
                      draggable={false}
                    />
                  </div>

                  <div className="ffl-caption">
                    <span className="ffl-name">
                      {sheet.title}
                    </span>

                    {sheet.code && (
                      <span className="ffl-code">
                        {sheet.code}
                      </span>
                    )}

                    {sheet.detail && (
                      <span className="ffl-detail">
                        {sheet.detail}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

          {/* FROSTED COVER */}

          <div
            ref={coverRef}
            className="ffl-cover"
            style={{
              left: `${SPINE * 100}%`,
              transformOrigin: "0 50%",
            }}
          >
            <div className="ffl-face">
              <div className="ffl-head">
                <h2 className="ffl-title">
                  {title}
                </h2>

                {subtitle && (
                  <p>{subtitle}</p>
                )}

                {line && (
                  <p>{line}</p>
                )}
              </div>

              <div className="ffl-foot">
                {footer && (
                  <p>{footer}</p>
                )}

                <span className="ffl-wordmark">
                  {wordmark}
                </span>
              </div>
            </div>
          </div>

          {/* METALLIC SPINE */}

          <div
            className="ffl-spine"
            style={{
              width: `${SPINE * 100}%`,
            }}
          />

          {/* BINDER CLIP */}

          <svg
            ref={clipRef}
            className="ffl-clip"
            viewBox="0 0 120 64"
            width={clipW}
            height={(clipW * 64) / 120}
            style={{
              marginLeft:
                fw - (clipW * 104) / 120,
              marginTop:
                fh * 0.415 -
                (clipW * 32) / 120,
              transformOrigin: "80% 50%",
            }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={`${uid}-metal`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0"
                  stopColor="#f3f8f9"
                />
                <stop
                  offset=".5"
                  stopColor="#8b9a9f"
                />
                <stop
                  offset="1"
                  stopColor="#dfe9eb"
                />
              </linearGradient>

              <linearGradient
                id={`${uid}-body`}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop
                  offset="0"
                  stopColor="#2c3134"
                />
                <stop
                  offset=".35"
                  stopColor="#0c0e0f"
                />
                <stop
                  offset="1"
                  stopColor="#1b1f21"
                />
              </linearGradient>
            </defs>

            <path
              d="M80 15C60 19 46 27 31 23.5a9 9 0 1 0 0 17C46 37 60 45 80 49"
              fill="none"
              stroke={`url(#${uid}-metal)`}
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            <path
              d="M76 5h30a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H76z"
              fill={`url(#${uid}-body)`}
            />

            <path
              d="M76 5v54"
              stroke="#3b4246"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>

      {/* OPEN / CLOSE */}

      {!preview && (
        <button
          type="button"
          className="ffl-hint"
          aria-expanded={open}
          onClick={() => toggle()}
        >
          <span className="ffl-hint-dot" />
          {open ? closeLabel : openLabel}
        </button>
      )}

      {/* EVENT PAGINATION */}

      {!preview && open && pageCount > 1 && (
        <div className="ffl-pagination">
          <button
            type="button"
            className="ffl-page-button"
            disabled={currentPage === 0}
            onClick={() => changePage(-1)}
          >
            ← Previous
          </button>

          <span className="ffl-page-count">
            {currentPage + 1} / {pageCount}
          </span>

          <button
            type="button"
            className="ffl-page-button"
            disabled={
              currentPage === pageCount - 1
            }
            onClick={() => changePage(1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
