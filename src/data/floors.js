import overview from "../assets/images/split-it/overview.webp";
import addExpense from "../assets/images/split-it/add-expense.webp";
import history from "../assets/images/split-it/history.webp";

import dashboard from "../assets/images/support/dashboard.webp";
import anonymized from "../assets/images/support/anonymized.webp";
import review from "../assets/images/support/review.webp";

// To add a floor: put its 121 frames in public/frames/<clip> and add it here.
const SPLIT_IT = {
  clip: "split-it",
  floor: "Floor 4",
  title: "Split It",
  liveLink: "https://split-it-trip.vercel.app",
  githubLink: "https://github.com/nastiasolo/split-it",
  slides: [
    {
      image: overview,
      alt: "Trip overview with the total cost and your balance",
      heading: "Split trips, not friendships.",
      text: "An installable web app for sharing travel costs. Add expenses, see who owes whom, and watch friends' changes appear live.",
      note: "React · TypeScript · Supabase · PWA",
    },
    {
      image: addExpense,
      alt: "Adding an expense in Thai baht with an automatic exchange rate",
      heading: "Pay in baht. Settle in kroner.",
      text: "The exchange rate for the day of the expense fills in by itself. Amounts are stored as integers, never floats, so every split adds up to the last cent.",
      note: "155 currencies",
    },
    {
      image: history,
      focus: "88%",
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
  title: "Support Intelligence",
  githubLink: "https://github.com/nastiasolo/support-intelligence",
  slides: [
    {
      image: dashboard,
      alt: "Dashboard with the AI resolution rate and the most common issues",
      heading: "Why did the AI agent fail?",
      text: "A prototype for teams that run AI customer support. It reads call transcripts and shows what went wrong, why, and what to fix.",
      note: "React · TypeScript · FastAPI · OpenAI",
    },
    {
      image: anonymized,
      alt: "The same transcript with personal data replaced by labels",
      heading: "The story stays. The person doesn't.",
      text: "Real calls contain names, phone numbers and bank details. They are found locally and become labels like <PERSON>, before any AI sees the text.",
      note: "Presidio · spaCy · custom Danish recognizers",
    },
    {
      image: review,
      alt: "Privacy review with a confirmation step and a list of hidden items",
      heading: "Two checks before anything leaves.",
      text: "A person confirms the text, then the server scans it again. If it still finds personal data, the request to OpenAI is never made.",
      note: "Automated tests cover that guard",
    },
  ],
};

export const FLOORS = [SPLIT_IT, SUPPORT_INTELLIGENCE];
