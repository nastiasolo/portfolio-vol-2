import splitIt from "../assets/images/split-it.webp";
import support from "../assets/images/support.webp";
import leaderboard from "../assets/images/leaderboard/leaderboard.webp";
import readiculous from "../assets/images/readiculous-desktop.png";
import agartha from "../assets/images/agartha/hero.webp";

// Same order as the elevator floors. The first two get the large cards.
export const PROJECTS = [
  {
    title: "Split It",
    description:
      "An installable web app for sharing travel costs with friends, in 155 currencies.",
    stack: ["React", "TypeScript", "Supabase", "PWA"],
    image: splitIt,
    liveLink: "https://split-it-trip.vercel.app",
    githubLink: "https://github.com/nastiasolo/split-it",
  },
  {
    title: "Support Intelligence",
    description:
      "A prototype that removes personal data from support calls, then finds out why the AI agent failed.",
    stack: ["React", "TypeScript", "FastAPI", "OpenAI"],
    image: support,
    githubLink: "https://github.com/nastiasolo/support-intelligence",
  },
  {
    title: "Sales Leaderboard",
    description:
      "A full-stack app where a sales team logs deals and sees who leads.",
    stack: ["React", "Express", "PostgreSQL"],
    image: leaderboard,
    githubLink: "https://github.com/nastiasolo/leader-board",
  },
  {
    title: "Readiculous",
    description:
      "A reading tracker that guilt-trips you into finishing your books. Team project.",
    stack: ["React", "Context API", "CSS"],
    image: readiculous,
    liveLink: "https://readiculous-app.vercel.app/",
    githubLink: "https://github.com/nastiasolo/readiculous",
  },
  {
    title: "Agartha",
    description:
      "A cinematic scroll story about a legendary kingdom beneath the Earth.",
    stack: ["JavaScript", "Canvas", "CSS"],
    image: agartha,
    liveLink: "https://agartha-three.vercel.app",
    githubLink: "https://github.com/nastiasolo/agartha",
  },
];
