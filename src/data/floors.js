import overview from "../assets/images/split-it/overview.webp";
import overviewDesktop from "../assets/images/split-it/overview-desktop.webp";
import addExpense from "../assets/images/split-it/add-expense.webp";
import addExpenseDesktop from "../assets/images/split-it/add-expense-desktop.webp";
import history from "../assets/images/split-it/history.webp";
import historyDesktop from "../assets/images/split-it/history-desktop.webp";

import dashboard from "../assets/images/support/dashboard.webp";
import dashboardDesktop from "../assets/images/support/dashboard-desktop.webp";
import anonymized from "../assets/images/support/anonymized.webp";
import anonymizedDesktop from "../assets/images/support/anonymized-desktop.webp";
import review from "../assets/images/support/review.webp";
import reviewDesktop from "../assets/images/support/review-desktop.webp";
import library from "../assets/images/readiculous/library.webp";
import libraryDesktop from "../assets/images/readiculous/library-desktop.webp";
import progress from "../assets/images/readiculous/progress.webp";
import progressDesktop from "../assets/images/readiculous/progress-desktop.webp";
import challenges from "../assets/images/readiculous/challenges.webp";
import challengesDesktop from "../assets/images/readiculous/challenges-desktop.webp";
import ranking from "../assets/images/leaderboard/leaderboard.webp";
import mySales from "../assets/images/leaderboard/dashboard.webp";
import display from "../assets/images/leaderboard/display.webp";
import agarthaHero from "../assets/images/agartha/hero.webp";
import agarthaDescent from "../assets/images/agartha/descent.webp";
import agarthaJourney from "../assets/images/agartha/journey.webp";

// Phones show `mobileImage`, a landscape screenshot, when there is one; `focus`
// is its vertical position if a short screen crops it.
// To add a floor: put its frames in public/frames/<clip> and add it here.
// Optional: `wide` for landscape screenshots, `hallFrames` for the part of the
// clip behind the card, `doorsOpen` / `doorsClose` for timing in screens.
const SPLIT_IT = {
  clip: "split-it",
  floor: "Floor 4",
  button: "4",
  title: "Split It",
  liveLink: "https://split-it-trip.vercel.app",
  githubLink: "https://github.com/nastiasolo/split-it",
  slides: [
    {
      image: overview,
      mobileImage: overviewDesktop,
      alt: "Trip overview with the total cost and your balance",
      heading: "Split trips, not friendships.",
      text: "An installable web app for sharing travel costs. Add expenses, see who owes whom, and watch friends' changes appear live.",
      note: "React · TypeScript · Supabase · PWA",
    },
    {
      image: addExpense,
      mobileImage: addExpenseDesktop,
      alt: "Adding an expense in Thai baht with an automatic exchange rate",
      heading: "Pay in baht. Settle in kroner.",
      text: "The exchange rate for the day of the expense fills in by itself. Amounts are stored as integers, never floats, so every split adds up to the last cent.",
      note: "155 currencies",
    },
    {
      image: history,
      mobileImage: historyDesktop,
      focus: "100%",
      alt: "Expense details with the split and the change history",
      heading: "Nobody can quietly edit the bill.",
      text: "Every change is recorded: who, what and when. The database recalculates each share itself and only shows a trip to the people in it.",
      note: "328 unit and component tests · 210 database tests",
    },
  ],
};

const SUPPORT_INTELLIGENCE = {
  clip: "support",
  floor: "Floor 3",
  button: "3",
  title: "Support Intelligence",
  githubLink: "https://github.com/nastiasolo/support-intelligence",
  slides: [
    {
      image: dashboard,
      mobileImage: dashboardDesktop,
      alt: "Dashboard with the AI resolution rate and the most common issues",
      heading: "Why did the AI agent fail?",
      text: "A prototype for teams that run AI customer support. It reads call transcripts and shows what went wrong, why, and what to fix.",
      note: "React · TypeScript · FastAPI · OpenAI",
    },
    {
      image: anonymized,
      mobileImage: anonymizedDesktop,
      alt: "The same transcript with personal data replaced by labels",
      heading: "The story stays. The person doesn't.",
      text: "Real calls contain names, phone numbers and bank details. They are found locally and become labels like <PERSON>, before any AI sees the text.",
      note: "Presidio · spaCy · custom Danish recognizers",
    },
    {
      image: review,
      mobileImage: reviewDesktop,
      focus: "100%",
      alt: "Privacy review with a confirmation step and a list of hidden items",
      heading: "Two checks before anything leaves.",
      text: "A person confirms the text, then the server scans it again. If it still finds personal data, the request to OpenAI is never made.",
      note: "Automated tests cover that guard",
    },
  ],
};

const READICULOUS = {
  clip: "readiculous",
  floor: "Floor 1",
  button: "1",
  title: "Readiculous",
  liveLink: "https://readiculous-app.vercel.app/",
  githubLink: "https://github.com/nastiasolo/readiculous",
  slides: [
    {
      image: library,
      mobileImage: libraryDesktop,
      alt: "Book catalog with search and book cards",
      heading: "Your unread books are judging you.",
      text: "A reading tracker that guilt-trips you into finishing your list. Search real books through the Open Library API and add them in one tap.",
      note: "React · Context API · React Router · Pure CSS",
    },
    {
      image: progress,
      mobileImage: progressDesktop,
      alt: "Reading progress with statistics and books in progress",
      heading: "Three developers, one library.",
      text: "Our final HackYourFuture project. I built the book catalog, the progress page, the mobile navigation and the shared state that connects them.",
      note: "Built in a team of three",
    },
    {
      image: challenges,
      mobileImage: challengesDesktop,
      focus: "45%",
      alt: "Challenges page with earned and locked badges",
      heading: "Guilt works better with badges.",
      text: "Daily streaks, yearly goals and a trophy cabinet that turns from gray to color as you read. On a phone it feels like an app.",
      note: "Fully responsive",
    },
  ],
};

const LEADERBOARD = {
  clip: "leaderboard",
  wide: true,
  floor: "Floor 2",
  button: "2",
  title: "Sales Leaderboard",
  githubLink: "https://github.com/nastiasolo/leader-board",
  slides: [
    {
      image: ranking,
      alt: "Leaderboard ranking employees by sales this month",
      heading: "Who's winning this month?",
      text: "A full-stack app where a sales team records its deals and sees who leads this week, this month or this year.",
      note: "React · Node.js · Express · PostgreSQL",
    },
    {
      image: mySales,
      alt: "Sales dashboard with a form and a list of past sales",
      heading: "Your sales. Nobody else's.",
      text: "Employees can edit only their own entries, and admins manage the whole team. The server checks every request, not just the buttons.",
      note: "JWT login · three roles",
    },
    {
      image: display,
      alt: "Large read-only leaderboard for a shared screen",
      heading: "Built for the office wall.",
      text: "A read-only view for the big screen refreshes by itself. If the connection drops, the last results stay up instead of an error.",
      note: "Screenshots use fictional data",
    },
  ],
};

// The last stop: the film ends in the city, so the doors never close.
const AGARTHA = {
  clip: "agartha",
  frames: 84,
  hallFrames: [69, 83],
  doorsOpen: 1.9,
  doorsClose: 0.5,
  wide: true,
  floor: "Basement",
  button: "B",
  title: "Agartha",
  liveLink: "https://agartha-three.vercel.app",
  githubLink: "https://github.com/nastiasolo/agartha",
  slides: [
    {
      image: agarthaHero,
      alt: "Agartha opening screen with the title The world below",
      heading: "It all started down here.",
      text: "A cinematic scroll story about the legendary kingdom beneath the Earth, and the project that inspired this elevator.",
      note: "HTML · CSS · JavaScript · no framework",
    },
    {
      image: agarthaDescent,
      alt: "The scroll descent with a legend caption",
      heading: "363 frames. No long wait.",
      text: "Scrolling plays the film on a canvas. Only the frames around you are loaded, so the page never downloads the whole sequence up front.",
      note: "No dependencies, no build step",
    },
    {
      image: agarthaJourney,
      alt: "Interactive map of Agartha",
      heading: "A legend anyone can explore.",
      text: "An interactive map that works with mouse, touch and keyboard, a soundscape you choose to turn on, and a calm version without motion.",
      note: "Responsive · accessible",
    },
  ],
};

export const FLOORS = [
  SPLIT_IT,
  SUPPORT_INTELLIGENCE,
  LEADERBOARD,
  READICULOUS,
  AGARTHA,
];
