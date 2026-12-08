import {
  Bot,
  CalendarClock,
  Camera,
  Clapperboard,
  Gauge,
  Inbox,
  Layers,
  Lightbulb,
  Link2,
  Megaphone,
  Palette,
  PenLine,
  SlidersHorizontal,
  Split,
} from "lucide-react";

// Every Creativeklux use case, grouped by the job each one does. The nav's
// Use cases menu shows `title` + `short`; the /pages/use-cases page shows the
// full `body`. `id` is the anchor on that page.
export const USE_CASES_PATH = "/pages/use-cases";

export const USE_CASE_GROUPS = [
  {
    id: "make",
    title: "Make ads and content",
    intro: "Ads, videos and product shots from a sentence, a photo or a link, always in your brand.",
    items: [
      {
        id: "social-ads",
        title: "Social media ads",
        short: "Describe the offer, get ads ready to post.",
        body: "Describe the offer and get ready-to-post ad designs for Facebook, Instagram, TikTok, LinkedIn and Pinterest, with text you can still edit.",
        icon: Megaphone,
      },
      {
        id: "video-ads",
        title: "Video ads",
        short: "A 15 to 30 second ad, no camera needed.",
        body: "Describe the ad and get a 15 to 30 second video with captions, music and a voice-over. No filming, no editing.",
        icon: Clapperboard,
      },
      {
        id: "product-shots",
        title: "Product photos",
        short: "One product shot, placed in real scenes.",
        body: "Upload a photo of your product and it appears in real lifestyle scenes, ads and videos.",
        icon: Camera,
      },
      {
        id: "ads-from-link",
        title: "Ads from a link",
        short: "Paste your site, get ads in your brand.",
        body: "Paste a URL and Klux pulls your brand, products and copy from the page, then makes the ads.",
        icon: Link2,
      },
      {
        id: "brand-kit",
        title: "Stay on brand",
        short: "Your colours, logo and fonts on every design.",
        body: "A brand kit keeps every design in your exact colours, logo and fonts, so nothing goes out looking off.",
        icon: Palette,
      },
      {
        id: "variations",
        title: "Test ad variations",
        short: "Many versions of one ad, ready to A/B test.",
        body: "Get many versions of one ad, with different headlines, photos and layouts, ready for A/B testing.",
        icon: Layers,
      },
    ],
  },
  {
    id: "publish",
    title: "Publish and grow",
    intro: "Posts go out on schedule and paid campaigns run from one place, with spend that follows results.",
    items: [
      {
        id: "auto-post",
        title: "Post on autopilot",
        short: "Content planned and posted on every account.",
        body: "The autopilot plans your content and posts it across every connected social account, on schedule.",
        icon: CalendarClock,
      },
      {
        id: "edit-live-posts",
        title: "Edit live posts",
        short: "Fix titles and captions without opening each app.",
        body: "Change YouTube titles, Pinterest pins and Facebook or LinkedIn post text from one place, without opening each app.",
        icon: PenLine,
      },
      {
        id: "run-ads",
        title: "Run your ads",
        short: "Launch, pause and budget every campaign.",
        body: "Launch, pause, change budgets and edit campaigns on Meta, Google, TikTok, Snapchat and Pinterest from one dashboard.",
        icon: SlidersHorizontal,
      },
      {
        id: "ads-autopilot",
        title: "Ads autopilot",
        short: "Spend moved to what works, on its own.",
        body: "Klux watches ad performance every 10 minutes and shifts or pauses spend on its own, within the limits you set.",
        icon: Gauge,
      },
    ],
  },
  {
    id: "customers",
    title: "Win and keep customers",
    intro: "Every message answered, every visitor sent to the right place, and a clear read on what sells.",
    items: [
      {
        id: "smart-inbox",
        title: "Reply to customers",
        short: "Every comment and DM in one inbox, replies drafted.",
        body: "Smart Inbox brings comments and messages from every network into one inbox, with AI-suggested replies.",
        icon: Inbox,
      },
      {
        id: "smartlinks",
        title: "SmartLinks",
        short: "One link in bio, sending people to the right offer.",
        body: "One link-in-bio page that sends each customer to the right product, offer or store.",
        icon: Split,
      },
      {
        id: "ad-intelligence",
        title: "Know what's working",
        short: "Best ads, best times, and what to change next.",
        body: "Ad Intelligence shows your best ads, the best times to post and which designs perform, then tells you what to change.",
        icon: Lightbulb,
      },
    ],
  },
  {
    id: "chat",
    title: "Do it by chat",
    intro: "Skip the menus. Tell Klux what you want in plain words.",
    items: [
      {
        id: "copilot",
        title: "Ask the Copilot",
        short: "Say it in plain words, Klux does the work.",
        body: "Ask in plain words and Copilot does the work: making ads, scheduling posts or changing a budget.",
        icon: Bot,
        examples: [
          "Make 5 Black Friday ads and schedule them for Friday",
          "Raise the Spring Sale budget to $40 a day",
        ],
      },
    ],
  },
];

export const USE_CASES = USE_CASE_GROUPS.flatMap((g) => g.items);
