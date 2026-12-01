
import React, { useState } from "react";
import {
  Linkedin,
  Instagram,
  Github,
  UserRound,
} from "lucide-react";

import DotGrid from "../../components/DotGrid";
import { currentBoard, pastBoards } from "./boardData";
import "./Board.css";

/* =========================================
   MEMBER CARD
========================================= */

function MemberCard({ member, index }) {
  const [showOverlay, setShowOverlay] = useState(false);

  const socials = [
    {
      name: "LinkedIn",
      url: member.linkedin,
      Icon: Linkedin,
    },
    {
      name: "Instagram",
      url: member.instagram,
      Icon: Instagram,
    },
    {
      name: "GitHub",
      url: member.github,
      Icon: Github,
    },
  ].filter((social) => social.url);

  return (
    <article
      className={`board-member-card board-offset-${index % 4}`}
      onMouseEnter={() => setShowOverlay(true)}
      onMouseLeave={() => setShowOverlay(false)}
    >
      {/* FRONT OF CARD */}

      <div className="board-card-front">
        
<div className="board-card-photo">
  {member.image ? (
    <img
      src={`${import.meta.env.BASE_URL}${member.image.replace(/^\/+/, "")}`}
      alt={member.name}
      loading="lazy"
    />
  ) : (
    <div className="board-photo-placeholder">
      <UserRound size={70} strokeWidth={1.2} />
    </div>
  )}
</div>


        <div className="board-card-info">
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>
      </div>

      {/* FROSTED GLASS SOCIAL OVERLAY */}

      <div
        className={`board-card-overlay ${
          showOverlay ? "visible" : ""
        }`}
      >
        <div className="board-overlay-content">
          <h3>{member.name}</h3>
          <p>{member.role}</p>

          {socials.length > 0 ? (
            <div className="board-social-links">
              {socials.map(({ name, url, Icon }) => (
                <a
  key={name}
  href={url}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={`${member.name} ${name}`}
  onClick={(e) => {
    setShowOverlay(false);
    e.currentTarget.blur();
  }}
>
                  <Icon size={21} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          ) : (
            <span className="board-no-socials">
              Social links coming soon
            </span>
          )}
        </div>
      </div>

      {/* MOBILE OVERLAY TOGGLE */}

      <button
        type="button"
        className="board-mobile-toggle"
        onClick={() => setShowOverlay(!showOverlay)}
        aria-label={`Toggle details for ${member.name}`}
        aria-expanded={showOverlay}
      >
        {showOverlay ? "Close" : "View"}
      </button>
    </article>
  );
}

/* =========================================
   BOARD GRID
========================================= */

function BoardGrid({ members }) {
  return (
    <div className="board-members-grid">
      {members.map((member, index) => (
        <MemberCard
          key={member.id || index}
          member={member}
          index={index}
        />
      ))}
    </div>
  );
}

/* =========================================
   MAIN BOARD PAGE
========================================= */

export default function Board() {
  const [selectedBoard, setSelectedBoard] =
    useState("current");

  const selectedPastBoard = pastBoards.find(
    (board) => board.year === selectedBoard
  );

  const displayedBoard =
    selectedBoard === "current"
      ? currentBoard
      : selectedPastBoard;

  return (
    <main className="board-page">

      {/* DOT GRID BACKGROUND */}

      <div className="board-dotgrid">
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#271e37"
          activeColor="#1C90CE"
          proximity={120}
          returnDuration={1.5}
        />
      </div>

      <div className="board-content">

        {/* PAGE HEADING */}

        <header className="board-page-header">
          

          <h1>MEET OUR BOARD</h1>

          <p className="board-intro">
            Meet the people behind our community.
          </p>
        </header>

        {/* BOARD SELECTION */}

        <div className="board-year-selector">
          <button
            type="button"
            className={
              selectedBoard === "current"
                ? "board-year-button active"
                : "board-year-button"
            }
            onClick={() => setSelectedBoard("current")}
          >
            Current Board
          </button>

          {pastBoards.map((board) => (
            <button
              key={board.year}
              type="button"
              className={
                selectedBoard === board.year
                  ? "board-year-button active"
                  : "board-year-button"
              }
              onClick={() => setSelectedBoard(board.year)}
            >
              {board.year}
            </button>
          ))}
        </div>

        {/* SELECTED BOARD */}

        {displayedBoard && (
          <section className="board-section">
            <h2>
              {selectedBoard === "current"
                ? `CURRENT BOARD ${displayedBoard.year}`
                : `BOARD ${displayedBoard.year}`}
            </h2>

            <BoardGrid
              key={displayedBoard.year}
              members={displayedBoard.members}
            />
          </section>
        )}

      </div>
    </main>
  );
}
