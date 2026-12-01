import { allBoardData } from "./legacyBoardData";
/* =========================================
   ACM-W BOARD MEMBER DATA
========================================= */

/*
  Current board details are placeholders.
  Replace them when the 2026-27 information
  is available.

  Images can be stored in public/board/
  or imported later from your existing folders.
*/


/* =========================================
   CURRENT BOARD 2026–27
========================================= */

export const currentBoard = {
  year: "2026–27",

  members: [
    {
      id: "current-1",
      name: "Dishita Sanvi Thogata",
      role: "Chairperson",
      image: "/images/3.png",
      linkedin: "https://www.linkedin.com/in/dishita-sanvi-thogata-837ab4319/",
      instagram: "",
      github: "https://github.com/Dishita06",
    },
    {
      id: "current-2",
      name: "Bhuvi Sanga",
      role: "Vice Chairperson",
      image: "/images/6.png",
      linkedin: "https://www.linkedin.com/in/bhuvi-sanga-113306341/",
      instagram: "",
      github: "",
    },
    {
      id: "current-3",
      name: "Aditi Srivastava",
      role: "Treasurer",
      image: "/images/1.png",
      linkedin: "https://www.linkedin.com/in/aditi-srivastava-847aa2376/",
      instagram: "",
      github: "",
    },
    {
      id: "current-4",
      name: "Rutu A. Talathi",
      role: "General Secretary",
      image: "/images/5.png",
      linkedin: "https://www.linkedin.com/in/rutu-a-talathi-325368395/",
      instagram: "",
      github: "",
    },
    {
      id: "current-5",
      name: "Danielle Gonsalves",
      role: "Web Master",
      image: "/images/8.png",
      linkedin: "https://www.linkedin.com/in/danielle-gonsalves7/",
      instagram: "",
      github: "https://github.com/Danielle-Gonsalves",
    },
    {
      id: "current-6",
      name: "Vanshika Agarwal",
      role: "Membership Chair",
      image: "/images/2.png",
      linkedin: "https://www.linkedin.com/in/vanshika-agarwal-610ba5235/",
      instagram: "",
      github: "",
    },
    {
      id: "current-7",
      name: "Atisha Ariga",
      role: "SMGD Head",
      image: "/images/7.png",
      linkedin: "https://www.linkedin.com/in/atisha-s-ariga-3b5007341/",
      instagram: "",
      github: "",
    },
    {
      id: "current-8",
      name: "Ashna Angela Saldanha",
      role: "Ambassador",
      image: "/images/4.png",
      linkedin: "https://www.linkedin.com/in/ashna-saldanha-764689330/",
      instagram: "",
      github: "https://github.com/ashna3",
    },
  ],
};


/*
  Past board data:
  Do not invent member names or social links.
  Add verified data from your original
  boarddata.js file here.
*/


/* =========================================
   PAST BOARDS
========================================= */

const convertMembers = (members, year) =>
  members.map((member, index) => ({
    id: `past-${year}-${index}`,
    name: member.name,
    role: member.role,
    image: member.image || "",
    linkedin: member.linkedin || "",
    instagram: member.instagram || "",
    github: member.github || "",
    tagline: member.tagline || "",
    highlight: member.highlight || false,
  }));

/* =========================================
   PAST BOARDS
========================================= */

const pastBoardYears = [
  "2025–26",
  "2024–25",
  "2023–24",
  "2022–23",
  "2021–22",
  "2020–21",
  "2019–20",
  "2018–19",
  "2017–18",
];

export const pastBoards = pastBoardYears.map((year) => ({
  year,
  members: convertMembers(allBoardData[year] || [], year),
}));