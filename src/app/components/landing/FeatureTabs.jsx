"use client";

import { useState } from "react";
import Image from "next/image";
import { RollButton, WarmPill } from "./ui";
import { CheckIcon } from "./icons";

// One tab per marketing role Klux takes on; the copy describes what the
// Creativeklux app actually does in that role.
const TABS = [
  {
    label: "Media Buyer",
    blurb: "Runs your ads on every network",
    title: "Runs all your ads from one campaign",
    body: "Build one campaign for Facebook, Instagram and Google. Pick locations, ages, interests and keywords, set a daily or lifetime budget, and drop in creatives made in Creative Studio. New campaigns wait, paused, until you say go.",
    points: [
      "Every network launched at once",
      "Daily or lifetime budgets with bid caps",
      "Stalled campaigns flagged",
    ],
    image: { src: "/images/landing/feature-media-buyer.webp", w: 2100, h: 1736, alt: "One Black Friday campaign set up for Facebook, Instagram and Google, with audience, keywords, budget, bid cap and creatives, launched on every network, plus a stalled campaign alert" },
    bare: true,
    bg: "linear-gradient(135deg,#cfdcff,#eef2ff 55%,#f3e4ff)",
  },
  {
    label: "Account Manager",
    blurb: "Answers every customer, fast",
    title: "Keeps every customer answered and every lead moving",
    body: "Smart Inbox replies to DMs and comments in seconds, in your voice, and builds a profile for everyone who messages you: what they want, their likely value and where they came from. Money questions go to you.",
    points: [
      "Every DM replied in seconds",
      "A profile for every contact",
      "Hot customers flagged for you",
    ],
    image: { src: "/images/landing/feature-account-manager.webp", w: 2100, h: 1736, alt: "Smart Inbox answering an Instagram DM in seconds, pausing a price question for approval, and the customer profile with likely value and where they came from" },
    bare: true,
    bg: "linear-gradient(135deg,#ffd6ec,#fff0f7 55%,#fff0b8)",
  },
  {
    label: "Marketing Analyst",
    blurb: "Turns results into plain numbers",
    title: "Turns every post and ad into numbers you can read",
    body: "Spend, reach, clicks, CTR, CPC and conversions for every campaign, compared with the previous 7, 30 or 90 days. Views, likes, comments, shares and link clicks for every post, so you know what to make more of.",
    points: [
      "Results against last period",
      "Clicks, CTR and conversions",
      "Best time to post, worked out",
    ],
    image: { src: "/images/landing/feature-marketing-analyst.webp", w: 2100, h: 1736, alt: "Campaign results against the previous 30 days: spend, reach, clicks, CTR, CPC and conversions, the top post with its stats, and the best time to post" },
    bare: true,
    bg: "linear-gradient(135deg,#fff0b8,#fff8e0 55%,#ffd6ec)",
  },
  {
    label: "Social Media Manager",
    blurb: "Keeps every channel posting",
    title: "Keeps every channel posting, on brand and on schedule",
    body: "Klux designs your posts, ads, stories and videos in your brand colours, writes the captions and hashtags, and publishes them to Instagram, LinkedIn, TikTok and X on a calendar you can see at a glance.",
    points: [
      "Creatives made for you",
      "A full content calendar",
      "Captions and hashtags written",
    ],
    image: { src: "/images/landing/feature-social-media-manager.webp", w: 2100, h: 1736, alt: "A content calendar filled with on-brand creatives and an Instagram post with the caption and hashtags written by Klux" },
    bg: "linear-gradient(135deg,#dbe6ff,#eef2ff 55%,#ffd6ec)",
    bare: true,
  },
  {
    label: "Marketing Strategist",
    blurb: "Checks the work before you spend",
    title: "Checks the work before the money goes out",
    body: "Ad Intelligence gives every creative an Ad Score and checks it against Meta, Google, LinkedIn, TikTok and X ad policies before it goes out. SmartLinks then show which posts and ads bring in paying customers.",
    points: [
      "An Ad Score for every creative",
      "Policy checks before launch",
      "SmartLinks that show what sells",
    ],
    image: { src: "/images/landing/feature-marketing-strategist.webp", w: 2100, h: 1736, alt: "A fitness ad with an Ad Score of 92, a policy check across Meta, Google, LinkedIn, TikTok and X with one suggested fix, and a SmartLink showing customers and revenue" },
    bare: true,
    bg: "linear-gradient(135deg,#c9f2de,#ecfbf3 55%,#dbe6ff)",
  },
];

// The active tab and the panel share this colour, so the tab reads as
// growing out of the panel below it.
const PANEL = "#f8f0e9";

export default function FeatureTabs() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];
  const last = TABS.length - 1;

  return (
    <section id="features" className="scroll-mt-6 px-[30px] max-sm:px-3">
      <div className="mx-auto max-w-[1376px] rounded-3xl bg-[rgba(252,248,245,.75)] px-[30px] py-[120px] max-lg:py-20 max-sm:px-4 max-sm:py-14">
        <div className="lp-reveal mx-auto flex max-w-[680px] flex-col items-center gap-6 text-center">
          <WarmPill>Benefits</WarmPill>
          <h2 className="font-display text-[clamp(38px,4.6vw,60px)] leading-[1.2] font-semibold">
            One AI, the whole marketing team
          </h2>
          <p className="max-w-[552px] text-[18px] leading-[1.7] text-[#576470]">
            Klux covers the jobs you&apos;d otherwise hire for, from buying ads and reading the numbers to posting every day and answering customers.
          </p>
        </div>

        <div className="mx-auto mt-20 max-w-[1280px] max-lg:mt-12">
          {/* Phones: a swipeable row of pills (titles only) */}
          <div
            role="tablist"
            className="grid grid-cols-5 max-lg:grid-cols-3 max-sm:-mx-4 max-sm:flex max-sm:gap-2 max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-1 max-sm:[scrollbar-width:none]"
          >
            {TABS.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className="flex cursor-pointer flex-col items-start justify-start rounded-t-3xl px-7 pt-8 pb-6 text-left transition-colors duration-300 max-lg:rounded-3xl max-lg:p-6 max-sm:shrink-0 max-sm:rounded-full max-sm:px-5 max-sm:py-2.5"
                style={{ background: i === active ? PANEL : "transparent" }}
              >
                <div className="font-display text-[20px] font-medium tracking-[-.02em] max-sm:text-[16px]">{t.label}</div>
                <div className="mt-2 text-[16px] leading-[1.7] text-[#576470] max-sm:hidden">{t.blurb}</div>
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            className={`flex flex-wrap items-center justify-between gap-10 rounded-3xl px-[60px] pt-10 pb-[60px] max-lg:mt-2 max-sm:p-6 ${
              active === 0 ? "lg:rounded-tl-none" : active === last ? "lg:rounded-tr-none" : ""
            }`}
            style={{ background: PANEL }}
          >
            <div key={active} className="lp-in min-w-0 max-w-[480px] flex-[1_1_360px]">
              <h3 className="font-display text-[clamp(32px,3.4vw,48px)] leading-[1.2] font-semibold tracking-[-.02em]">
                {tab.title}
              </h3>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#576470]">{tab.body}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {tab.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-[15px] text-[#576470]">
                    <CheckIcon size={20} />
                    {pt}
                  </li>
                ))}
              </ul>
              <RollButton href="#deal" className="mt-8">
                Get lifetime access
              </RollButton>
            </div>

            <div
              key={`img-${active}`}
              className="lp-in flex aspect-[500/420] min-w-0 max-w-[500px] flex-[1_1_360px] items-center justify-center rounded-2xl p-6"
              style={{ background: tab.bg }}
            >
              <Image
                src={tab.image.src}
                alt={tab.image.alt}
                width={tab.image.w}
                height={tab.image.h}
                sizes="(max-width: 900px) 100vw, 452px"
                className={tab.bare ? "block h-auto w-full object-contain" : "block w-full rounded-xl shadow-[0_24px_50px_rgba(20,40,90,.18)]"}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
