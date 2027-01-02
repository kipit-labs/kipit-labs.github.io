import { colorOf } from "./colours";

/** kipit's source, and how to install it. */
export const KIPIT = "https://github.com/kipit-labs/kipitworld";
/** The demo's address; without one the page doesn't speak of it. */
export const DEMO = "https://kipit-labs.github.io/kipitworld/demo/";

/** kipit's apps: slot is their colour's. on: picked when the page opens. */
export const APPS = [
  { id: "kipitchat", name: "Chat", slot: 7, text: "Messages and calls, with friends or a whole group.", on: true },
  { id: "kipitrip", name: "Trip", slot: 9, text: "Days, ideas, votes, to-dos and who packs what.", on: true },
  { id: "kipitspend", name: "Spend", slot: 6, text: "What you spend, and who owes whom.", on: true },
  { id: "kipitdocs", name: "Docs", slot: 8, text: "Bills and papers, found by any word in them.", on: true },
  { id: "kipitrek", name: "Trek", slot: 4, text: "Every hike on one map, planned or done.", on: true },
  { id: "kipitfit", name: "Fit", slot: 2, text: "Workouts, records and your friends’ progress.", on: false },
  { id: "kipitshare", name: "Share", slot: 5, text: "Files too big to send, as one link.", on: false },
] as const;
export type AppId = (typeof APPS)[number]["id"];

export const appOf = (id: AppId) => APPS.find((a) => a.id === id)!;
/** The app's own page. */
export const pageOf = (id: AppId) => `/${appOf(id).name.toLowerCase()}/`;
export const dotOf = (id: AppId) => colorOf(appOf(id).slot);

/** The order of kipit's own menu. */
export const MENU: AppId[] = ["kipitspend", "kipitdocs", "kipitchat", "kipitrip", "kipitrek", "kipitfit", "kipitshare"];

/** What two apps do once both are there. */
export const TIES: [AppId, AppId, string][] = [
  ["kipitchat", "kipitrip", "A trip’s link becomes a card in the chat"],
  ["kipitspend", "kipitdocs", "Docs reads your receipts for Spend"],
  ["kipitrip", "kipitspend", "Shared costs show on the trip page"],
  ["kipitrip", "kipitdocs", "Tickets and photos show on the trip page"],
  ["kipitrip", "kipitrek", "Hikes you walk there join the trip"],
  ["kipitdocs", "kipitshare", "A paper goes out as a link, to someone without an account"],
];

/** One weekend with kipit; picture is public/kipit/{light,dark}-<picture>.webp. */
export const STORY: { app: AppId; title: string; text: string; picture: string; width: number; height: number; alt: string }[] = [
  {
    app: "kipitchat",
    title: "Bo asks who is in",
    text: "Someone asks, everyone answers. Drop the trip’s link in the chat and it turns into a card: dates, people, what comes next.",
    picture: "chat", width: 897, height: 771,
    alt: "A group chat where a link to the trip shows as a card with its dates and people",
  },
  {
    app: "kipitrip",
    title: "The plan gets a page",
    text: "Days, a vote for the hut, and who books the train. Each person sees first what is waiting for them.",
    picture: "trip", width: 1452, height: 938,
    alt: "The trip page: a to-do, a vote between two huts, the plan day by day and the money",
  },
  {
    app: "kipitspend",
    title: "Ana pays, nobody does the maths",
    text: "Train, hut, food: whoever paid adds it. The trip page says who is ahead and who owes.",
    picture: "spend", width: 695, height: 513,
    alt: "Shared costs of the trip: 172.80 euros spent, you are 30 euros ahead",
  },
  {
    app: "kipitdocs",
    title: "The booking is where you look for it",
    text: "Take a photo of the paper. Docs reads it, so any word in it finds it again, and the whole group has it.",
    picture: "docs", width: 732, height: 354,
    alt: "Two papers of the trip: the hut booking and a gas receipt",
  },
  {
    app: "kipitrek",
    title: "Sunday night, the walk is on the map",
    text: "Import the track from your watch. The hike joins the trip, next to everyone’s photos.",
    picture: "trek", width: 1482, height: 717,
    alt: "The hike: its track on a map, its elevation and its speed",
  },
];

export const OWN = [
  ["On your server", "Docker images and SQLite files. No company in the middle, and no ads."],
  ["One account", "Everyone signs in once, with a passkey if they like. Friends and groups are the same in every app."],
  ["On every phone", "Add it to the home screen and it rings when someone needs you."],
  ["Open to your AI agent", "Let Claude or another agent add an expense or find a paper, as you, once you say yes."],
];
