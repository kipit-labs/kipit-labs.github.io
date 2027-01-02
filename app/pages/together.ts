import type { AppId } from "~/lib/apps";

/** What an app does with the others: with which (none for kipit itself), in a few words, then in a sentence. */
export const TOGETHER: Record<AppId, { with?: AppId; title: string; text: string }[]> = {
  kipitspend: [
    { with: "kipitdocs", title: "Docs reads the receipt", text: "Take its picture. The shop, the date and each article are filled in, and you fix what it got wrong." },
    { with: "kipitrip", title: "The trip knows its costs", text: "What you spent together shows on the trip’s page, with who owes whom." },
    { title: "The group is already there", text: "Make a group once in kipit. Its people are in Spend too, with no invites to send again." },
  ],
  kipitdocs: [
    { with: "kipitspend", title: "Receipts become expenses", text: "Docs reads the receipt. Spend gets the amount, the date and the articles." },
    { with: "kipitrip", title: "Tickets wait on the trip", text: "Put the train ticket in the group, and it shows on the trip’s page." },
    { with: "kipitshare", title: "Send one as a link", text: "A paper goes out by Share, to someone without an account." },
  ],
  kipitchat: [
    { with: "kipitrip", title: "A trip becomes a card", text: "Paste its link: the dates, the people and what comes next, right in the chat. Votes too." },
    { with: "kipitdocs", title: "Photos join the album", text: "Send a picture in the chat, then add it to the trip’s album in one tap." },
    { title: "One group everywhere", text: "The people you chat with are the same in Spend, Docs and Trip." },
  ],
  kipitrip: [
    { with: "kipitchat", title: "The plan is in the chat", text: "The trip’s link turns into a card, and its votes are answered right there." },
    { with: "kipitspend", title: "Costs, already split", text: "The trip’s page says what you spent together and who owes whom." },
    { with: "kipitdocs", title: "Tickets and photos", text: "The group’s tickets are on the page, and everyone’s photos make one album." },
    { with: "kipitrek", title: "The hikes you walked", text: "What you record there on those dates joins the trip and its recap." },
  ],
  kipitrek: [
    { with: "kipitrip", title: "The hike joins the trip", text: "What you walk on a trip’s dates shows on its page and in its recap." },
    { title: "Friends, added once", text: "Your friends in kipit are your friends here. Tag whoever walked with you." },
  ],
  kipitfit: [
    { title: "Friends, added once", text: "Your friends in kipit are the ones in your feed. Nobody to look for again." },
    { title: "One bell for everything", text: "Kudos and comments ring where your messages and votes do." },
  ],
  kipitshare: [
    { with: "kipitdocs", title: "A paper, sent as a link", text: "Send a document from Docs, and only you see the copy Share keeps." },
    { title: "Told when it’s downloaded", text: "Ask for it on a share, and the same bell as the rest of kipit rings." },
  ],
};
