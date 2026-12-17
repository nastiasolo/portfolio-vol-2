import overview from "../assets/images/split-it/overview.webp";
import addExpense from "../assets/images/split-it/add-expense.webp";
import settleUp from "../assets/images/split-it/settle-up.webp";
import history from "../assets/images/split-it/history.webp";

export const SPLIT_IT = {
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
      image: settleUp,
      focus: "72%", // part of the screenshot shown on mobile
      alt: "Suggested payments that settle the whole trip",
      heading: "Fewer payments, fewer awkward chats.",
      text: "The app turns a whole trip of shared costs into a short list of payments. One tap copies the summary for the group chat.",
      note: "4 friends never need more than 3 payments",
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
