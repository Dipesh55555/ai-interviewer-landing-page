import { getAssetPath } from "./assets";

export const FEATURE_TABS = [
  {
    label: "Adaptive Follow-ups",
    image: getAssetPath("assets/images/followup-gif.mp4"),
    content:
      "Gain deeper insight into the candidate's thought process with tailored follow-up questions based on their performance.",
    timerInterval: 13_000, // 13 seconds
  },
  {
    label: "Built-In Integrity",
    image: getAssetPath("assets/images/integrity-tab-switch.mp4"),
    content:
      "Our proctoring capabilities keep interviews fair with real-time detection and flagging of suspicious behavior.",
    timerInterval: 18_000, // 18 seconds
  },
  {
    label: "Smart, Actionable Reports",
    image: getAssetPath("assets/images/reports-session-replay.mp4"),
    content:
      "Clear reports that indicate performance, benchmark and integrity status helping you make a decision with confidence.",
    timerInterval: 19_000, // 19 seconds
  },
];

export const FAQ_DATA = [
  {
    id: 1,
    question: "How does an AI coding interview work?",
    answer:
      "The walkthrough shows an AI interviewer presenting a coding problem, offering hints, and asking follow-up questions. The sample scorecard summarizes the candidate's solution and approach.",
  },
  {
    id: 2,
    question: "What does the integrity example show?",
    answer:
      "It shows how a tab switch could be flagged during an interview and included in a report. The walkthrough does not record your webcam or screen.",
  },
  {
    id: 3,
    question: "Can I start an interview from this page?",
    answer:
      "The page presents a simulated interview. Scroll through the workspace and explore the feature demos to see each step.",
  },
];
