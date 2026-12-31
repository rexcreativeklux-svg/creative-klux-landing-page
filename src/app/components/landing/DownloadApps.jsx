"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { WarmPill } from "./ui";

// Apps are built by GitHub Actions in rexcreativeklux-svg/creativeklux-native-apps
// and published to its latest release, so these links always serve the newest build.
const RELEASES = "https://github.com/rexcreativeklux-svg/creativeklux-native-apps/releases/latest/download";

// Shown until GitHub answers (and if it can't): the newest release when this was written.
const FALLBACK_VERSION = "v1.0.5";
const LATEST_API = "https://api.github.com/repos/rexcreativeklux-svg/creativeklux-native-apps/releases/latest";

// Example pushes shown over the app window. Same wording the app sends.
const PUSHES = [
  { tone: "#0866FF", title: "Your Reel is live on Facebook", body: "Northline Fitness · Post, Reel and Story published", time: "now", icon: "f" },
  { tone: "#22c55e", title: "Harbor Coffee Co. paid you $99", body: "Growth plan renewed through Stripe", time: "2m", icon: "$" },
  { tone: "#f59e0b", title: "A customer needs you", body: "Sarah Mitchell asked about a refund in Smart Inbox", time: "5m", icon: "!" },
];

function PushCard({ push, className = "", style }) {
  return (
    <div
      className={`flex w-[300px] items-start gap-3 rounded-[18px] bg-white/90 p-3 pr-4 shadow-[0_20px_44px_rgba(11,18,32,.18),0_0_0_1px_rgba(11,18,32,.06)] backdrop-blur-md ${className}`}
      style={style}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1447e6]">
        <Image src="/images/landing/klux-mark.png" alt="" width={158} height={166} style={{ width: 19, height: "auto" }} />
        <span
          className="absolute -right-1 -bottom-1 flex h-[18px] w-[18px] items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-white"
          style={{ background: push.tone }}
        >
          {push.icon}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="text-[12px] font-medium text-[#6b7686]">Creativeklux</span>
          <span className="text-[11px] text-[#8a94a6]">{push.time}</span>
        </span>
        <span className="block text-[14px] leading-[1.3] font-semibold text-[#0b1220]">{push.title}</span>
        <span className="block truncate text-[12.5px] text-[#576470]">{push.body}</span>
      </span>
    </div>
  );
}

const APPS = [
  {
    id: "windows",
    name: "Windows",
    href: `${RELEASES}/Creativeklux-Windows.zip`,
    file: "Windows 10 or 11 · .zip",
    tip: "Unzip and open Creativeklux. If Windows shows a warning, click More info, then Run anyway.",
  },
  {
    id: "mac",
    name: "Mac",
    href: `${RELEASES}/Creativeklux-Mac.zip`,
    file: "macOS 12 or later · .zip",
    tip: "Unzip, move Creativeklux to Applications, then right-click it and choose Open the first time.",
  },
  {
    id: "android",
    name: "Android",
    href: `${RELEASES}/Creativeklux-Android.apk`,
    file: "Android 7 or later · .apk",
    tip: "Open the file on your phone and allow installs from your browser when asked.",
  },
];

function PlatformIcon({ id, size = 22, color = "currentColor" }) {
  if (id === "windows")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color}>
        <path d="M3 5.1 10.4 4v7.2H3V5.1Zm8.3-1.2L21 2.5v8.7h-9.7V3.9ZM3 12.6h7.4v7.3L3 18.8v-6.2Zm8.3 0H21v8.9l-9.7-1.4v-7.5Z" />
      </svg>
    );
  if (id === "android")
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color}>
        <path d="M17.6 9.48 19.44 6.3a.38.38 0 0 0-.66-.38l-1.87 3.23a11.43 11.43 0 0 0-9.82 0L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.78 10.78 0 0 0 1 18h22a10.78 10.78 0 0 0-5.4-8.52ZM7 15.25A1.25 1.25 0 1 1 8.25 14 1.25 1.25 0 0 1 7 15.25Zm10 0A1.25 1.25 0 1 1 18.25 14 1.25 1.25 0 0 1 17 15.25Z" />
      </svg>
    );
  // apple (mac + iphone)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color}>
      <path d="M16.37 12.6c-.02-2.37 1.94-3.51 2.03-3.57-1.1-1.62-2.83-1.84-3.44-1.86-1.46-.15-2.86.86-3.6.86-.75 0-1.89-.84-3.1-.82-1.6.02-3.07.93-3.89 2.35-1.66 2.88-.42 7.14 1.19 9.48.79 1.14 1.73 2.42 2.96 2.38 1.19-.05 1.64-.77 3.07-.77 1.43 0 1.84.77 3.1.75 1.28-.02 2.09-1.16 2.87-2.31.9-1.32 1.28-2.6 1.3-2.67-.03-.01-2.48-.95-2.5-3.79ZM14.03 5.64c.65-.79 1.1-1.89.98-2.99-.94.04-2.09.63-2.76 1.42-.6.7-1.13 1.82-.99 2.9 1.05.08 2.12-.53 2.77-1.33Z" />
    </svg>
  );
}

// Which app to put first, from the visitor's device. Runs after hydration so
// the server-rendered order (Windows, Mac, Android) is what crawlers see.
function detectPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/mac/i.test(ua)) return "mac";
  if (/win/i.test(ua)) return "windows";
  return null;
}

export default function DownloadApps() {
  const [platform, setPlatform] = useState(null);
  useEffect(() => setPlatform(detectPlatform()), []);

  // The version number of the newest release, read from GitHub.
  const [version, setVersion] = useState(FALLBACK_VERSION);
  useEffect(() => {
    let live = true;
    fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && d && typeof d.tag_name === "string" && /^v?\d/.test(d.tag_name)) {
          setVersion(d.tag_name.startsWith("v") ? d.tag_name : `v${d.tag_name}`);
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const primary = APPS.find((a) => a.id === platform);
  const ordered = primary ? [primary, ...APPS.filter((a) => a !== primary)] : APPS;

  return (
    <section id="download" className="scroll-mt-6 px-6 py-[90px] max-sm:px-3 max-sm:py-16">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1fr_1.05fr] max-lg:gap-10">
        <div className="lp-reveal min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <WarmPill>Desktop & mobile apps</WarmPill>
            <a
              href="https://github.com/rexcreativeklux-svg/creativeklux-native-apps/releases/latest"
              className="inline-flex items-center gap-2 rounded-full bg-[#eef3ff] px-3 py-1.5 text-[13px] font-semibold text-[#1447e6] hover:text-[#0d34b0]"
            >
              <span className="relative flex h-2 w-2">
                <span className="lp-ring absolute inset-0 rounded-full bg-[#22c55e]" />
                <span className="relative h-2 w-2 rounded-full bg-[#22c55e]" />
              </span>
              Latest version {version}
            </a>
          </div>
          <h2 className="font-display mt-6 text-[clamp(34px,4.4vw,56px)] leading-[1.1] font-semibold">
            Get Creativeklux on every device
          </h2>
          <p className="mt-5 max-w-[520px] text-[18px] leading-[1.7] text-[#3b4a63]">
            Same account, same brands, same copilot. The apps add what a browser tab can't: push
            notifications the moment something happens, creatives saved straight to your phone or
            Downloads, and on desktop, Klux in your menu bar with a shortcut to open it.
          </p>

          <ul className="mt-6 grid max-w-[520px] gap-2 text-[15px] text-[#1d2a44] sm:grid-cols-2">
            {[
              "A post goes live or fails",
              "A client pays you",
              "A customer needs a reply",
              "A design or video is ready",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#1447e6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[14px] text-[#6b7686]">Push notifications for each of these, on your phone and desktop.</p>

          {platform === "ios" && (
            <p className="mt-6 rounded-2xl bg-[#eef3ff] px-5 py-4 text-[15px] leading-[1.6] text-[#1d2a44]">
              The iPhone app is coming to the App Store. Until then, add{" "}
              <a href="https://app.creativeklux.com" className="font-semibold text-[#1447e6]">app.creativeklux.com</a>{" "}
              to your Home Screen from Safari's Share menu.
            </p>
          )}

          <ul className="mt-8 space-y-3">
            {ordered.map((app, i) => {
              const isPrimary = primary && i === 0;
              return (
                <li key={app.id}>
                  <a
                    href={app.href}
                    className={`group flex items-center gap-4 rounded-[20px] px-5 py-4 transition-colors ${
                      isPrimary
                        ? "bg-[#1447e6] text-white hover:bg-[#0f3bc4] hover:text-white"
                        : "bg-[#f7f3ee] text-[#0b1220] hover:bg-[#efe8de] hover:text-[#0b1220]"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                        isPrimary ? "bg-white/15" : "bg-white"
                      }`}
                    >
                      <PlatformIcon id={app.id} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold">Download for {app.name}</span>
                      <span className={`block text-[14px] ${isPrimary ? "text-[#d6e0ff]" : "text-[#576470]"}`}>
                        {app.file}
                      </span>
                    </span>
                    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="shrink-0">
                      <path d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <p className="mt-1.5 px-5 text-[13px] leading-[1.5] text-[#6b7686]">{app.tip}</p>
                </li>
              );
            })}
            <li>
              <div className="flex items-center gap-4 rounded-[20px] border border-dashed border-[#d7dce6] px-5 py-4 text-[#576470]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3f5f9]">
                  <PlatformIcon id="ios" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold text-[#0b1220]">iPhone & iPad</span>
                  <span className="block text-[14px]">Coming soon to the App Store</span>
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div data-m-skip className="lp-reveal relative min-w-0 pb-24 max-sm:pb-0">
          <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_30px_80px_rgba(20,71,230,.18),0_0_0_1px_#e3e8f2]">
            <div className="flex items-center gap-2 border-b border-[#eef1f6] bg-[#f8f9fc] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-[13px] font-medium text-[#576470]">Creativeklux</span>
            </div>
            <Image
              src="/images/landing/dashboard-home.jpg"
              alt="The Creativeklux desktop app showing the home dashboard"
              width={2200}
              height={1543}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full"
            />
          </div>

          {/* Push notifications stacked over the window, like they land on a desktop */}
          <div className="pointer-events-none absolute right-[-22px] bottom-0 flex flex-col items-end gap-2.5 max-xl:right-3 max-sm:static max-sm:mt-5 max-sm:items-stretch">
            {PUSHES.map((p, i) => (
              <PushCard
                key={p.title}
                push={p}
                className="lp-bob max-sm:w-full"
                style={{ animationDelay: `${i * 0.7}s`, marginRight: i === 1 ? 28 : 0 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
