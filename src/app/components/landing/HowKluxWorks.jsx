"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckIcon } from "./icons";

/*
  "One brand, from idea to paying customers": the Features section.
  Six numbered cards stack on top of each other as you scroll (sticky on
  desktop, a plain list on phones); each card underneath shrinks and dims a
  little as the next one covers it. The pills at the top pick a kind of
  business and swap the example brand used in the cards.
*/

const IMG = "/images/landing";

const BUSINESSES = [
  {
    id: "store",
    label: "An online store",
    brand: "Vela Audio",
    brief: ["a holiday sale on", "our wireless headphones", "for", "music lovers in the US", "with", "30% off this week"],
    creatives: ["creative-01.jpg", "creative-07.jpg", "creative-boots.jpg"],
    question: "Do these come in white? And how much is shipping to Ohio?",
  },
  {
    id: "local",
    label: "A local restaurant",
    brand: "Juniper Kitchen",
    brief: ["our new", "20-minute dinner menu", "for", "busy families in Austin", "with", "free delivery on Fridays"],
    creatives: ["creative-10.jpg", "creative-smoothie.jpg", "creative-03.jpg"],
    question: "Can you cater a party of 30 on Saturday? What would that cost?",
  },
  {
    id: "coach",
    label: "A coach or course",
    brand: "Amara Reed Coaching",
    brief: ["a free class on", "landing your next job", "for", "mid-career professionals", "with", "1:1 sessions from $89"],
    creatives: ["creative-04.jpg", "creative-09.jpg", "creative-05.jpg"],
    question: "Is the $89 session online? I'm in Seattle and work until 6.",
  },
  {
    id: "fitness",
    label: "A gym or studio",
    brand: "Northline Fitness",
    brief: ["a 30-day challenge at", "our Denver studio", "for", "beginners who want to get strong", "with", "a free first class"],
    creatives: ["creative-05.jpg", "creative-smoothie.jpg", "creative-09.jpg"],
    question: "Is the first class really free? Can I bring a friend?",
  },
  {
    id: "realestate",
    label: "Real estate",
    brand: "Selvara Homes",
    brief: ["an open house for", "new 4-bed villas in Phoenix", "for", "families moving to Arizona", "with", "tours every Saturday"],
    creatives: ["creative-real-estate.jpg", "creative-07.jpg", "creative-04.jpg"],
    question: "What's the price of the corner villa, and is financing available?",
  },
  {
    id: "agency",
    label: "An agency",
    brand: "Rowan Studio",
    brief: ["a fall campaign for", "our fashion clients", "for", "shoppers aged 18–34", "with", "a new drop every week"],
    creatives: ["creative-02.jpg", "creative-06.jpg", "creative-handbag.jpg"],
    question: "Can you run ads for my boutique too? What's your monthly price?",
  },
];

function BriefCard({ biz }) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="rounded-2xl bg-white p-5 shadow-[0_18px_40px_rgba(20,40,90,.12)]">
        <div className="text-[13px] font-medium text-[#64748b]">You write one sentence</div>
        <p className="mt-2 text-[19px] leading-[1.55] text-[#0b1220] max-sm:text-[16px]">
          Run {biz.brief[0]} <mark className="rounded-md bg-[#e4e9ff] px-1.5 py-0.5 text-[#0b1220]">{biz.brief[1]}</mark>{" "}
          {biz.brief[2]} <mark className="rounded-md bg-[#fff2bd] px-1.5 py-0.5 text-[#0b1220]">{biz.brief[3]}</mark>{" "}
          {biz.brief[4]} <mark className="rounded-md bg-[#e4e9ff] px-1.5 py-0.5 text-[#0b1220]">{biz.brief[5]}</mark>.
        </p>
      </div>
      <div className="text-[13px] font-semibold text-[#3b4a63]">Klux makes these for {biz.brand}</div>
      <div className="grid max-w-[430px] grid-cols-3 gap-3">
        {biz.creatives.map((c, i) => (
          <div key={`${biz.id}-${c}`} className="overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_12px_30px_rgba(20,40,90,.12)]">
            <Image src={`${IMG}/${c}`} alt="" width={360} height={450} className="aspect-[4/5] w-full rounded-lg object-cover" />
            <div className="px-1 pt-1.5 pb-0.5 text-[11px] font-semibold text-[#3b4a63]">
              {["Feed post", "Story ad", "Video ad"][i]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InboxCard({ biz }) {
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3">
      <div className="flex items-center gap-2 text-[13px] font-medium text-[#64748b]">
        <span className="h-2 w-2 rounded-full bg-[#16a34a]" /> New DM for {biz.brand} on Instagram
      </div>
      <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[15px] leading-[1.5] text-[#0b1220] shadow-[0_12px_30px_rgba(20,40,90,.12)]">
        {biz.question}
      </div>
      <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#1447e6] px-4 py-3 text-[15px] leading-[1.5] text-white">
        Great question! I'm getting you the exact details now, back in a moment.
        <div className="mt-1 text-[11px] text-[#d6e0ff]">Klux · replied in 9 sec</div>
      </div>
      <div className="rounded-2xl bg-[#fff7e6] px-4 py-3 text-[14px] leading-[1.5] text-[#7c2d12] shadow-[inset_0_0_0_1px_#fcd34d]">
        <b>Money question, sent to you.</b> Klux drafted the answer with your prices. Approve it in one tap.
      </div>
    </div>
  );
}

function steps(biz) {
  return [
    {
      label: "Create",
      title: "Ready to post this week, not next month.",
      body: "Tell Klux what you sell in one sentence. It designs posts, stories, ads, product photos and video ads in your brand's logo, colours and fonts, with captions and hashtags for each one.",
      points: ["Creative Studio and Magic Studio", "Product photos made studio-ready", "A copy pack with every design"],
      bg: "#ebe5ff",
      visual: <BriefCard biz={biz} />,
    },
    {
      label: "Check",
      title: "Know it passes before a dollar is spent.",
      body: "Every creative gets an Ad Score, and Ad Guard checks it against Meta, Google, LinkedIn, TikTok and X rules. If something could get rejected, Klux shows the fix.",
      points: ["An Ad Score for every creative", "Policy checks on 5 networks", "One-click fixes"],
      bg: "#ffffff",
      image: { src: `${IMG}/feature-marketing-strategist.webp`, alt: "A fitness ad with an Ad Score of 92 and a policy check across five networks" },
    },
    {
      label: "Publish",
      title: "On every channel, without logging into any.",
      body: "Klux fills your calendar, picks the best time and posts to Instagram, Facebook, TikTok, LinkedIn, X, YouTube, Pinterest, Threads and more. Autopilot drafts wait for your OK.",
      points: ["A full content calendar", "Best time to post, worked out", "Captions and hashtags written"],
      bg: "#dbe6ff",
      image: { src: `${IMG}/feature-social-media-manager.webp`, alt: "A content calendar of creatives and an Instagram post with a caption written by Klux" },
    },
    {
      label: "Advertise",
      title: "One campaign. Every network.",
      body: "Set up one campaign for Facebook, Instagram and Google: locations, ages, interests, keywords, budget and bid cap. It waits, paused, until you say go, and stalled campaigns get flagged.",
      points: ["Launch on 3 networks at once", "Spend limits you set", "Budget moves to what works"],
      dark: true,
      bg: "#0f1a3a",
      image: { src: `${IMG}/feature-media-buyer.webp`, alt: "One campaign set up for Facebook, Instagram and Google with budget, bid cap and creatives" },
    },
    {
      label: "Answer",
      title: "No customer waits. No sale slips.",
      body: `Smart Inbox answers DMs and comments for ${biz.brand} in seconds, in your voice, and builds a profile for everyone who messages: what they want, their likely value and where they came from.`,
      points: ["Every DM answered in seconds", "A profile for every customer", "Money questions come to you"],
      bg: "#ffe4f1",
      visual: <InboxCard biz={biz} />,
    },
    {
      label: "Measure",
      title: "See what made money. Make more of it.",
      body: "Spend, reach, clicks, CTR, CPC and conversions for every campaign, against the last 7, 30 or 90 days. SmartLinks show which posts and ads brought in paying customers.",
      points: ["Results against last period", "Top posts and best times", "SmartLinks that show what sells"],
      bg: "#e3f7ec",
      image: { src: `${IMG}/feature-marketing-analyst.webp`, alt: "Campaign results against the previous 30 days, the top post and the best time to post" },
    },
  ];
}

export default function HowKluxWorks() {
  const [bizId, setBizId] = useState(BUSINESSES[0].id);
  const biz = BUSINESSES.find((b) => b.id === bizId);
  const list = steps(biz);
  const cards = useRef([]);

  // Each card shrinks and dims as the next one slides over it (desktop only).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = cards.current.filter(Boolean);
      els.forEach((el, i) => {
        const next = els[i + 1];
        if (!mq.matches || !next) {
          el.style.removeProperty("--hk-p");
          return;
        }
        const r = el.getBoundingClientRect();
        const n = next.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, 1 - (n.top - r.top) / r.height));
        el.style.setProperty("--hk-p", p.toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="how-klux-works" className="scroll-mt-6 px-3">
      <div className="mx-auto max-w-[1376px] rounded-[36px] bg-[#0b1220] px-[30px] pt-[110px] pb-[120px] max-lg:pt-20 max-sm:rounded-3xl max-sm:px-3 max-sm:pt-14 max-sm:pb-14">
        <div className="mx-auto max-w-[760px] text-center">
          <div className="text-[14px] font-medium text-[#8ea2c8]">How Klux works</div>
          <h2 className="font-display mt-4 text-[clamp(36px,4.6vw,62px)] leading-[1.06] font-semibold text-white">
            One brand, from idea
            <br />
            to paying customers
          </h2>
          <p className="mt-5 text-[18px] text-[#b6c2da]">Pick what you sell, and see how Klux runs it.</p>
        </div>

        <div data-m-skip className="mx-auto mt-9 flex max-w-[900px] flex-wrap justify-center gap-2.5" role="tablist" aria-label="What you sell">
          {BUSINESSES.map((b) => {
            const on = b.id === bizId;
            return (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setBizId(b.id)}
                className={`rounded-full px-5 py-2.5 text-[15px] font-medium transition-[background-color,color,box-shadow,scale] duration-300 active:scale-95 ${
                  on ? "bg-white text-[#0b1220]" : "text-[#d6deee] shadow-[inset_0_0_0_1px_rgba(255,255,255,.22)] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,.6)]"
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>

        <div data-m-skip className="mx-auto mt-14 max-w-[1180px] max-sm:mt-10">
          {list.map((s, i) => (
            <article
              key={s.label}
              ref={(el) => (cards.current[i] = el)}
              className="hk-card mb-6 min-[900px]:sticky min-[900px]:mb-[18vh] last:mb-0"
              style={{ top: `${96 + i * 14}px`, zIndex: i + 1 }}
            >
              <div
                className={`grid items-center gap-10 overflow-hidden rounded-[30px] p-12 shadow-[0_-12px_40px_rgba(0,0,0,.18)] min-[900px]:min-h-[560px] min-[900px]:grid-cols-[1fr_1.1fr] max-lg:p-9 max-sm:gap-7 max-sm:rounded-3xl max-sm:p-6 ${
                  s.dark ? "text-white" : "text-[#0b1220]"
                }`}
                style={{ background: s.bg }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 text-[15px] font-semibold">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold ${
                        s.dark ? "bg-white text-[#0b1220]" : "bg-[#0b1220] text-white"
                      }`}
                    >
                      {i + 1}
                    </span>
                    {s.label}
                  </div>
                  <h3 className="font-display mt-6 text-[clamp(30px,3.3vw,44px)] leading-[1.08] font-semibold max-sm:mt-4">{s.title}</h3>
                  <p className={`mt-4 max-w-[480px] text-[17px] leading-[1.65] ${s.dark ? "text-[#c3cde3]" : "text-[#3b4a63]"}`}>{s.body}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map((pt) => (
                      <li key={pt} className={`flex items-center gap-3 text-[16px] ${s.dark ? "text-[#e3e9f6]" : "text-[#1d2a44]"}`}>
                        <CheckIcon size={20} {...(s.dark ? { fill: "#fff", tick: "#0f1a3a" } : {})} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#deal"
                    className={`mt-7 inline-flex items-center gap-2 text-[15px] font-semibold ${s.dark ? "text-white hover:text-[#c3cde3]" : "text-[#1447e6] hover:text-[#0d34b0]"}`}
                  >
                    Get lifetime access <span aria-hidden="true">→</span>
                  </a>
                </div>

                <div className="flex min-w-0 items-center justify-center">
                  {s.visual ? (
                    s.visual
                  ) : (
                    <Image src={s.image.src} alt={s.image.alt} width={2100} height={1736} sizes="(max-width: 900px) 100vw, 600px" className="h-auto w-full" />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
