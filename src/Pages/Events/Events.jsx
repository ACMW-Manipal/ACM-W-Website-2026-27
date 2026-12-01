
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Link,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";

import DotGrid from "../../components/DotGrid";
import FrostedFolderLookbook from "../../components/ui/FrostedFolderLookbook";
import "./Events.css";
import "./EventsFix.css";

/* =========================================
   EVENT IMAGES
========================================= */

const imageFiles = import.meta.glob(
  "../../../Events-page/images/*",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function eventImage(filename) {
  return imageFiles[
    `../../../Events-page/images/${filename}`
  ] || "";
}

/* =========================================
   EVENT DATA
========================================= */

const eventsByYear = {
  upcoming: [{
    id: "Kairos 2027",
    title: "Kairos 2027",
    date: "January 28 - February 2, 2026",
    cover: "cs.avif",
    photos: [
      
    ],
    description:
      "ACM-W Techweek 2027",
  }],
  "2026": [
  {
    id: "Kairos 2026",
    title: "Kairos 2026",
    date: "January 28 - February 2, 2026",
    cover: "Kairos1.jpeg",
    photos: [
      "comm.jpg",
      "hack.jpg","work.jpg"
    ],
    description:
      "ACM-W Techweek 2026",
  },
  {
    id: "PPS Workshop",
    title: "PPS Workshop",
    date: "16 September, 2026",
    cover: "pps.jpeg",
    photos: [
      
    ],
    description:
      "PPS Workshop aimed to help 1st year students with study prep",
  }
],
  "2025": [
    {
      id: "opencv",
      title: "OpenCV Workshop",
      date: "October 14–15, 2025",
      cover: "2025(1).png",
      photos: [
        "opencv-1.jpeg",
        "opencv-2.jpeg",
        "opencv-3.jpeg",
        "opencv-4.jpeg",
      ],
      description:
        "ACM-W Manipal hosted a hands-on OpenCV workshop where students learned Python basics, explored core computer vision concepts, and even built a real-time virtual paint app!",
    },
    {
      id: "pps",
      title: "PPS Workshop",
      date: "September 21, 2025",
      cover: "2025(2).png",
      photos: [
        "pps-1.png",
        "pps-2.png",
        "pps-3.png",
      ],
      description:
        "ACM-W just wrapped up an engaging workshop on PPS (Problem Solving and Programming Structures) — covering the basics of coding for our enthusiastic first-years and also an introduction to DSA concepts!",
    },
    {
      id: "she-builds",
      title: "She Builds: Summer School",
      date: "September 22, 2025",
      cover: "2025(3).png",
      photos: [
        "sheBuilds-1.png",
        "sheBuilds-2.png",
        "sheBuilds-3.png",
      ],
      description:
        "ACM-W just kicked off our Summer School 2025 with an incredible orientation session — and we couldn’t be more excited for what’s ahead!",
    },
  ],

  "2024": [
    {
      id: "serverless",
      title: "Serverless Simplified",
      date: "December 20, 2024",
      cover: "serverless-simplified.png",
      photos: ["serverless-simplified.png"],
      description:
        "A big thank you to everyone who joined us on 20/12/2024 at 4:00 pm as we dived into the world of serverless architecture and its practical applications. Our speaker, Prerna, a final-year club alumna, shared her expertise and passion, breaking down complex concepts into easy-to-understand insights. Her guidance and real-world examples made the session an enriching experience for all attendees, and we are incredibly grateful for her time and effort!",
    },
    {
      id: "academia-to-industry",
      title: "Academia to Industry",
      date: "July 25, 2024",
      cover: "academia-to-industry.png",
      photos: ["academia-to-industry.png"],
      description:
        'We are thrilled to share that our "Academia To Industry" event, featuring the esteemed Ms. Shilpi Mitra, Principal Software Engineering Manager at Microsoft, was a resounding success! We were delighted to have 80+ engineering students join us for this event. Participants gained a lot of valuable insights and are now better prepared to bridge the gap between academia and industry.',
    },
    {
      id: "hour-of-code",
      title: "Hour of Code",
      date: "April 13, 2024",
      cover: "hour-of-code(@).png",
      photos: ["hour-of-code(@).png"],
      description:
        "The event Hour Of Code was hosted online on Hackerrank on April 13th 2024. It was a women-only coding contest with a prize pool of 4.5K.",
    },
  ],

  "2023": [
    {
      id: "step-into-google",
      title: "STEP into Google",
      date: "December 25, 2023",
      cover: "step-into-google.png",
      photos: ["step-into-google.png"],
      description:
        "The event STEP into Google was hosted online on December 25th 2022. ACM-W's Open Mentorship Session gave insight into the application process and tips to ace the application, from a previous Google STEP Intern, Rijul Jain.",
    },
    {
      id: "coding-dreams",
      title: "Coding Dreams into Reality",
      date: "December 16, 2023",
      cover: "coding-dreams-into-reality.png",
      photos: ["coding-dreams-into-reality.png"],
      description:
        'ACM-W Manipal hosted a mentorship session on the Amazon FE Scholarship, which gave an informative and exciting insight into the opportunities and advantages of being an Amazon Future Engineer scholar. The session "Coding Dreams into Reality" was held online on December 16, 8 PM, for first-year female engineering students across all colleges in India. We are grateful to @asthavarshneyy, an AFE scholar, who gave useful insights into the program and cleared the doubts of many aspiring women engineers!',
    },
    {
      id: "git-it-together",
      title: "Git It Together",
      date: "November 8, 2023",
      cover: "git-it-together.png",
      photos: ["git-it-together.png"],
      description:
        "ACMW's 'Git It Together' Workshop successfully concluded, upskilling over 60 female students with the essential skills of Git and GitHub guided by @prernamittal03, our General Secretary and an MLSA. Beyond mastering the fundamentals, participants were awarded certificates and incentives.",
    },
  ],

  "2022": [
    {
      id: "faded",
      title: "Faded",
      date: "October 14, 2022",
      cover: "faded.png",
      photos: ["faded.png"],
      description:
        "The event Faded was hosted online on October 14th 2022. Participants worked their way through a myriad of puzzles and brainteasers about Women in Tech and made their way out or got FADED into oblivion. This was not quite your average online Escape Room, where there were exciting prizes awaiting you on the other side!",
    },
    {
      id: "knockout",
      title: "Knockout",
      date: "October 13, 2022",
      cover: "knockout.png",
      photos: ["knockout.png"],
      description:
        "The event Knockout was held in AB3 304 on October 13th 2022. Participants joined us to test their technical knowledge of their preferred domain in an exciting mashup of Passing the Parcel and Who Am I? Guess the technical phrase correctly and you survive to play another round in the game. You can take matters into your own hands (read foreheads) and battle it out in our WIT-Y’s event Knockout. Come test out your wits and discover how long you can last before you get Knocked Out!",
    },
    {
      id: "linkedin-optimization",
      title: "LinkedIn Optimization Workshop",
      date: "October 9, 2022",
      cover: "linkedin-optimization.png",
      photos: ["linkedin-optimization.png"],
      description:
        "The event LinkedIn Optimization Workshop was held in NLH 105 on October 9th 2022. Participants joined us for this workshop to revamp their profile to industry inclusion! Our host, Ms. Kaashvi Saxena was working as an Associate Manager at Razorpay. She has previously worked as a Product Intern at CRED and Marketing Intern at OnePlus. She has also worked as a consultant and independent designer for over five startups. With the help of her expertise and guidance you will be adeptly networking in no time!",
    },
  ],

  "2021": [
    {
      id: "rechersion",
      title: "recHERsion 2021",
      date: "December 4, 2021",
      cover: "recHERsion-2021.png",
      photos: ["recHERsion-2021.png"],
      description:
        "The event recHERsion 2021 was hosted on Hackerrank on December 4th 2021. Breaking barriers and the standard college routine, we present to you RecHERsion, the biggest, national-level all-girls coding competition! Participants dialed up the intensity with some fierce brainstorming, creativity, coding, testing and showcased their skills.",
    },
    {
      id: "ama-session",
      title: "AMA Session",
      date: "October 30, 2021",
      cover: "ama-1.png",
      photos: ["ama-1.png"],
      description:
        "An AMA Session was conducted on 30th October for our sophomore core committee members to guide them through the application process for Google STEP and the Generation Google Scholarship. It was an extremely enriching session with our panelists offering their valuable advice and paving a crystal clear path for our juniors to shine!",
    },
    {
      id: "demystifying-open-source",
      title: "Demystifying Open Source",
      date: "October 2, 2021",
      cover: "demystifying-open-source.png",
      photos: ["demystifying-open-source.png"],
      description:
        '“Demystifying Open Source", our very own open source special event to get you started on your journey of giving back to the society through free and open source software (FOSS). Participants joined us as we "demystified" the concept behind open source with our four panelists who have been accepted to prestigious open source programs such as GSoC, GSoD, etc., and are active members of the open source community. Topics covered included making your first open source contribution, opportunities, proposals, networking and much more! This event was hosted in collaboration with DSC Manipal and ACM Manipal.',
    },
  ],

  "2020": [
    {
      id: "hour-of-code",
      title: "Hour of Code",
      date: "December 13, 2020",
      cover: "hour-of-code.png",
      photos: ["hour-of-code.png"],
      description:
        "The event Hour Of Code was hosted on Hackerrank on December 13th 2020. Coding isn't just about loops and data structures, it's about creating. Going from an idea to execution and result. ACM-W Manipal invited first and second years to join us and experience what coding can be. On 13th of December, Sunday, 5:30 to 6:30pm we hosted an Hour of Code with the theme #CSForSocialGood.",
    },
    {
      id: "math-e-magic",
      title: "Math-E-Magic",
      date: "September 27, 2020",
      cover: "math-e-magic.png",
      photos: ["math-e-magic.png"],
      description:
        "The event MATH-E-MAGIC was hosted on MS Teams on September 27th 2020. It was an event that exposed participants to some of the most famous puzzles and paradoxes that have ever been discovered!",
    },
    {
      id: "internship-placement-ama",
      title: "Internship and Placement AMA",
      date: "August 1, 2020",
      cover: "internship-and-placement-ama.png",
      photos: ["internship-and-placement-ama.png"],
      description:
        "The event Internship and Placement AMA was hosted on Instagram Live on August 1st 2020. Participants joined us live on our Instagram page and had their queries about on- and off-campus placements and internships answered by Tanvi and Anisha. Tanvi Anand was an intern at Fractal Analytics and a researcher in the field of NLP. Anisha Pal was an AI Engineer working on Deep Learning at Hyperverge at the time the event was held.",
    },
  ],

  "2019": [
    {
      id: "search-for-research",
      title: "Search For Research",
      date: "September 15, 2019",
      cover: "1.png",
      photos: [
        "19-sept22.png",
        "19-sept22(1).png",
        "19-sept22(2).png",
      ],
      description:
        "The event Search For Research was held in Academic Block 5 on September 15th 2019. The speaker at the event was Tanvi Anand, a final year CCE student who had published a paper in IEEE TENCON. This event was organized in partnership with FIVE Manipal. Topics covered included an introduction to research, different kinds of papers, and FIVE ways to pursue research.",
    },
    {
      id: "tech-o-talk",
      title: "Tech-O-Talk",
      date: "August 19, 2019",
      cover: "2.png",
      photos: [
        "tech-o-talk(1).png",
        "tech-o-talk(2).png",
        "tech-o-talk(3).png",
      ],
      description:
        "The event TECH-O-TALK was held in NLH 4 on August 19th 2019. Three talks were conducted: 'Don't judge a program by its code' by Ullas Appranji, a PhD researcher at the Indian Institute of Science; 'Talking machines, killing machines and life in between' by Dwarakanath Gnaneshwar, GSoC 2019 participant with DBpedia and AI researcher; and 'Bumping down the hackathon road' by Ananya Gupta, Microsoft Intern 2019 and runner-up in code.fun.do Manipal 2018.",
    },
    {
      id: "data-structures-stl",
      title: "Data Structures with C++ STL",
      date: "March 15, 2019",
      cover: "3.png",
      photos: [
        "STL-1.png",
        "STL-2.png",
        "STL-3.png",
      ],
      description:
        "The event Data Structures With C++ STL was held on March 15th 2019. This hands-on, learn-as-you-do workshop was designed for everyone looking to get a head start in placement preparation and take a deep dive into competitive coding. It introduced students to essential concepts in C++ and helped them prepare for the upcoming placement season.",
    },
  ],
};

/* =========================================
   YEAR LIST
========================================= */
const years = Object.keys(eventsByYear)
  .filter((year) => /^\d{4}$/.test(year))
  .sort((a, b) => Number(b) - Number(a));

function GlassBackButton({ to, state, children }) {
  return (
    <Link
      to={to}
      state={state}
      className="events-glass-back"
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
      <span>{children}</span>
    </Link>
  );
}

function EventsLayout({ children }) {
  return (
    <main className="events-page">
      <div className="events-dotgrid" aria-hidden="true">
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#271e37"
          activeColor="#1C90CE"
          proximity={120}
          returnDuration={1.5}
        />
      </div>
      <div className="events-content">
        {children}
      </div>
    </main>
  );
}

/* =========================================
   UPCOMING EVENTS — 2026 FOLDER
========================================= */

/* =========================================
   UPCOMING EVENTS FOLDER
========================================= */

function UpcomingEvents() {
  const navigate = useNavigate();

  return (
    <section className="events-upcoming-folder">
      <div className="events-upcoming-folder-heading">
        <h2>UPCOMING EVENTS</h2>
        <p>
          Discover what's coming up at ACM-W Manipal.
          New events will be added soon!
        </p>
      </div>

      <div className="events-upcoming-folder-preview">
        <button
          type="button"
          className="events-folder-preview-button"
          onClick={() => navigate("/events/upcoming")}
          aria-label="Open upcoming events folder"
        >
          <div className="events-folder-preview-stage">
            <FrostedFolderLookbook
              title="UPCOMING EVENTS"
              subtitle="ACM-W MANIPAL"
              line="EVENTS"
              footer="WHAT'S NEXT"
              wordmark="ACM-W"
              preview={true}
              tint="#2B609E"
              paper="#f3f7f9"
              background="#030014"
            />
          </div>
        </button>
      </div>
    </section>
  );
}

/*function UpcomingEvents() {
  const navigate = useNavigate();

  return (
    <section className="events-upcoming-folder">
      <div className="events-upcoming-folder-heading">
        <h2>2026 EVENTS</h2>
        <p>
          Explore our events for 2026.
          More events will be added soon!
        </p>
      </div>

      <div className="events-upcoming-folder-preview">
        <FolderPreview
          year="2026"
        />
      </div>
    </section>
  );
}*/

/*function UpcomingEvents() {
  return (
    <section className="events-upcoming">
      <article className="events-card">
        <div className="events-card-image">
          <img
            src={eventImage("techweek_24cm_x_10cm_300dpi.png")}
            alt="KAIROS Techweek poster"
          />
          <span className="events-card-date">
            January 28 – February 2
          </span>
        </div>
        <div className="events-card-content">
          <h2>KAIROS TECHWEEK</h2>
          <p>
            A week-long technical festival featuring
            workshops, talks, hack sessions, and hands-on
            experiences across multiple domains.
          </p>
          <span className="events-registration-status">
            Registration link not provided
          </span>
        </div>
      </article>
    </section>
  );
}*/

/* YEAR GRID — NO EVENT COUNT BADGES */

function FolderPreview({ year }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="events-folder-preview-button"
      onClick={() => navigate(`/events/${year}`)}
      aria-label={`Open ${year} event archive`}
    >
      <div className="events-folder-preview-stage">
        <FrostedFolderLookbook
          
title={year === "upcoming" ? "UPCOMING EVENTS" : year}
subtitle="ACM-W MANIPAL"
line={year === "upcoming" ? "UPCOMING EVENTS" : "EVENT ARCHIVE"}
footer={year === "upcoming" ? "WHAT'S NEXT" : "MEMORIES & MILESTONES"}

          wordmark="ACM-W"
          preview={true}
          tint="#2B609E"
          paper="#f3f7f9"
          background="#030014"
        />
      </div>
    </button>
  );
}

function PastEvents() {
  return (
    <section className="events-folder-archive">
      <div className="events-folder-heading">
        <h2>EVENT ARCHIVE</h2>
        <p>
          Explore ACM-W Manipal's journey through the years.
          Select a folder to discover the events, workshops
          and memories inside.
        </p>
      </div>

      <div className="events-folder-preview-grid">
        {years.map((year) => (
          <FolderPreview key={year} year={year} />
        ))}
      </div>
    </section>
  );
}

export default function Events() {
  const location = useLocation();

  
  const [activeTab, setActiveTab] = useState(
    location.state?.tab === "past"
      ? "past"
      : "upcoming"
  );

  useEffect(() => {
    if (location.state?.tab === "past") {
      setActiveTab("past");
    } else if (location.state?.tab === "upcoming") {
      setActiveTab("upcoming");
    }
  }, [location.state]);


  return (
    <EventsLayout>
      <section className="events-hero">
        <h1>EVENTS</h1>
        <p>Take a look at what we've been busy with!</p>

        <div className="events-tabs">
          <button
            type="button"
            className={`events-tab ${
              activeTab === "upcoming" ? "active" : ""
            }`}
            onClick={() => setActiveTab("upcoming")}
          >
            Upcoming Events
          </button>

          <button
            type="button"
            className={`events-tab ${
              activeTab === "past" ? "active" : ""
            }`}
            onClick={() => setActiveTab("past")}
          >
            Past Events
          </button>
        </div>
      </section>

      {activeTab === "upcoming"
        ? <UpcomingEvents />
        : <PastEvents />}
    </EventsLayout>
  );
}

/* FULL YEAR FOLDER — NO DUPLICATE HEADING */

function YearFolder({ year }) {
  const navigate = useNavigate();
  const location = useLocation();

  const events = eventsByYear[year] || [];

  const sheets = events.map((event, index) => ({
    image: eventImage(event.cover),
    alt: event.title,
    title: event.title,
    detail: event.date,
    code: `EVENT ${String(index + 1).padStart(2, "0")}`,
    eventId: event.id,
  }));

  return (
    <div className="events-folder-view">
      <div className="events-folder-stage">
        <FrostedFolderLookbook

      key={year}
  title={year === "upcoming" ? "UPCOMING EVENTS" : year}
  subtitle="ACM-W MANIPAL"
  line={year === "upcoming" ? "WHAT'S NEXT" : "EVENT ARCHIVE"}
  footer={year === "upcoming" ? "STAY TUNED" : "MEMORIES & MILESTONES"}
  wordmark="ACM-W"

          tint="#2B609E"
          paper="#f3f7f9"
          background="#030014"
          height="min(760px, 85svh)"
          sheets={sheets}
          defaultOpen={true}
          initialPage={location.state?.folderPage ?? 0}
          openLabel="Open Folder"
          closeLabel="Close Folder"
          onSheetClick={(sheet, index) => {
            navigate(
              `/events/${year}/${sheet.eventId}`,
              {
                state: {
                  folderPage: Math.floor(index / 4),
                },
              }
            );
          }}
        />
      </div>
    </div>
  );
}

/* =========================================
   YEAR / UPCOMING FOLDER PAGE
========================================= */

export function EventYear() {
  const { year } = useParams();

  const isUpcoming = year === "upcoming";

  const events = eventsByYear[year];

  if (!events) {
    return (
      <EventsLayout>
        <section className="events-detail-header">
          <h1>Folder not found</h1>

          <GlassBackButton
            to="/events"
            state={{ tab: "past" }}
          >
            Back to Events
          </GlassBackButton>
        </section>
      </EventsLayout>
    );
  }

  return (
    <EventsLayout>
      <section className="events-folder-archive events-year-archive">

        <div className="events-year-heading-row">

          {/* BACK BUTTON */}
          <GlassBackButton
            to="/events"
            state={{
              tab: isUpcoming ? "upcoming" : "past"
            }}
          >
            {isUpcoming
              ? "Back to Upcoming Events"
              : "All Years"}
          </GlassBackButton>

          {/* HEADING */}
          <div className="events-year-heading-text">

            <p>
              {isUpcoming
                ? "ACM-W MANIPAL"
                : "ACM-W MANIPAL ARCHIVE"}
            </p>

            <h1>
              {isUpcoming
                ? "UPCOMING EVENTS"
                : year}
            </h1>

            <span>
              {events.length === 0
                ? "Events will be added soon"
                : `${events.length} Events`}
            </span>

          </div>
        </div>

        {/* FOLDER */}
        <YearFolder year={year} />

      </section>
    </EventsLayout>
  );
}

/*export function EventYear() {
  const { year } = useParams();
  const events = eventsByYear[year];

  if (!events) {
    return (
      <EventsLayout>
        <section className="events-detail-header">
          <h1>Year not found</h1>
          <GlassBackButton
            to="/events"
            state={{ tab: "past" }}
          >
            All Years
          </GlassBackButton>
        </section>
      </EventsLayout>
    );
  }

  return (
    <EventsLayout>
      <section className="events-folder-archive events-year-archive">
        <div className="events-year-heading-row">
          <GlassBackButton
            to="/events"
            state={{ tab: "past" }}
          >
            All Years
          </GlassBackButton>

          <div className="events-year-heading-text">
            <p>ACM-W MANIPAL ARCHIVE</p>
            <h1>{year}</h1>
            <span>{events.length} Events</span>
          </div>
        </div>

        <YearFolder year={year} />
      </section>
    </EventsLayout>
  );
}*/

export function EventDetail() {
  const { year, eventId } = useParams();
  const location = useLocation();

  const [selectedImage, setSelectedImage] = useState(null);

  const event = eventsByYear[year]?.find(
    (item) => item.id === eventId
  );

  const folderPage = location.state?.folderPage ?? 0;

  useEffect(() => {
    if (!selectedImage) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [selectedImage]);

  if (!event) {
    return (
      <EventsLayout>
        <section className="events-detail-header">
          <h1>Event not found</h1>
          <GlassBackButton
            to={`/events/${year}`}
            state={{ folderPage }}
          >
            Back to Folder
          </GlassBackButton>
        </section>
      </EventsLayout>
    );
  }

  return (
    <EventsLayout>
      <section className="events-detail-header">
        <GlassBackButton
          to={`/events/${year}`}
          state={{ folderPage }}
        >
          Back to {year} Folder
        </GlassBackButton>

        <p className="events-detail-eyebrow">
          {event.date}
        </p>
        <h1>{event.title}</h1>
      </section>

      <section className="events-photo-grid">
        {(event.photos || []).map((photo, index) => {
          const src = eventImage(photo);

          return (
            <button
              key={`${photo}-${index}`}
              type="button"
              className="events-photo-item"
              onClick={() => setSelectedImage(src)}
              aria-label={`Enlarge ${event.title} photo ${index + 1}`}
            >
              <img
                src={src}
                alt={`${event.title} photo ${index + 1}`}
                loading="lazy"
              />
            </button>
          );
        })}
      </section>

      <section className="events-description">
        <div className="events-description-glass">
          <h2>About the Event</h2>
          <p>{event.description}</p>
        </div>
      </section>

      {selectedImage && createPortal(
        <div
          className="events-lightbox"
          role="presentation"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="events-lightbox-close"
            aria-label="Close expanded image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
          >
            &times;
          </button>

          <img
            src={selectedImage}
            alt="Expanded event photograph"
            onClick={(e) => e.stopPropagation()}
          />
        </div>,
        document.body
      )}
    </EventsLayout>
  );
}