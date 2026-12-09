import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ButtonLink, LogoMark, WindowDots } from "./ui";
import { ArrowRightIcon, BrandIcon, PlayIcon } from "./icons";
import DemoVideoButton from "./DemoVideoButton";
import { PLATFORMS } from "./content";
import { DEMO_TONES } from "./useCaseDetails";

// Building blocks shared by the single use case and single industry pages,
// laid out after rerun.build's detail pages in the landing page's style.

const HERO_BG =
  "radial-gradient(55% 60% at 0% 0%,#cfdcff 0%,rgba(207,220,255,0) 70%),radial-gradient(50% 60% at 100% 10%,#f1dcff 0%,rgba(241,220,255,0) 70%),radial-gradient(60% 50% at 50% 100%,#dbe6ff 0%,rgba(219,230,255,0) 70%),#f6f8ff";

// Breadcrumb pill, big headline, one line under it and the landing page CTAs
export function DetailHero({ crumb, crumbHref, current, title, sub }) {
  return (
    <section className="px-3">
      <div className="relative overflow-hidden rounded-[30px] px-6 pt-14 pb-20 text-center max-sm:pt-10 max-sm:pb-14" style={{ background: HERO_BG }}>
        <nav aria-label="Breadcrumb" className="inline-flex items-center gap-1.5 rounded-full bg-white py-1.5 pr-4 pl-4 text-[14px] font-medium shadow-[0_6px_20px_rgba(20,71,230,.12)]">
          <Link href={crumbHref} className="text-[#576470] hover:text-[#1447e6]">
            {crumb}
          </Link>
          <ChevronRight size={14} className="text-[#94a3b8]" />
          <span className="font-semibold text-[#0b1220]">{current}</span>
        </nav>
        <h1 className="font-display mx-auto mt-7 max-w-[900px] text-[clamp(40px,5.6vw,72px)] leading-[1.02] font-bold text-balance">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-[660px] text-[19px] leading-[1.6] text-[#3b4a63] max-sm:text-[17px]">{sub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/#deal" variant="blue" className="px-[30px] py-[17px] text-[16px] font-bold">
            Get lifetime access
            <ArrowRightIcon />
          </ButtonLink>
          <DemoVideoButton className="flex items-center gap-2.5 rounded-full bg-white px-[26px] py-[17px] text-[16px] font-bold text-[#0b1220] shadow-[0_0_0_1px_#dfe5f2] hover:shadow-[0_0_0_1px_#b6bfcf]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0b1220]">
              <PlayIcon />
            </span>
            Watch 2-min demo
          </DemoVideoButton>
        </div>
      </div>
    </section>
  );
}

// Left-aligned section heading with an optional line beside it
export function SectionHead({ title, sub, className = "" }) {
  return (
    <div className={`lp-reveal flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <h2 className="font-display max-w-[640px] text-[clamp(32px,3.8vw,52px)] leading-[1.1] font-semibold tracking-[-.02em] text-balance">
        {title}
      </h2>
      {sub && <p className="max-w-[400px] text-[17px] leading-[1.7] text-[#576470]">{sub}</p>}
    </div>
  );
}

export function Section({ children, className = "" }) {
  return (
    <section className={`px-6 py-[100px] max-lg:py-16 max-sm:px-4 ${className}`}>
      <div className="mx-auto max-w-[1180px]">{children}</div>
    </section>
  );
}

// A card that links somewhere: icon tile, title, a line of text, an arrow
export function LinkCard({ href, icon: Icon, title, text }) {
  return (
    <Link
      href={href}
      className="lp-reveal lp-lift group flex flex-col gap-4 rounded-2xl bg-[#faf4ef] p-7 text-[#0b1220] hover:text-[#0b1220]"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white transition-colors group-hover:bg-[#1447e6] group-hover:text-white">
        <Icon size={22} strokeWidth={1.8} />
      </span>
      <div className="flex flex-col gap-1.5">
        <span className="font-display text-[21px] font-medium tracking-[-.02em]">{title}</span>
        <span className="text-[15px] leading-[1.6] text-[#576470]">{text}</span>
      </div>
      <span className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1447e6]">
        Learn more
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          <ArrowRightIcon size={14} color="#1447e6" />
        </span>
      </span>
    </Link>
  );
}

// "The apps it works in": white tiles with the brand mark and its name
export function AppsRow({ apps }) {
  const names = Object.fromEntries(PLATFORMS.map((p) => [p.id, p.name]));
  names.google = "Google";
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {apps.map((a) => (
        <span key={a} className="lp-reveal flex items-center gap-3 rounded-2xl bg-white py-3 pr-5 pl-3 shadow-[0_0_0_1px_#ece6df]">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7f3ee]">
            <BrandIcon name={a} size={20} />
          </span>
          <span className="text-[15px] font-semibold">{names[a] ?? a}</span>
        </span>
      ))}
    </div>
  );
}

// One run of a use case as it shows in Klux: your ask, Klux's reply, the
// result rows, the approval card and what happened after you approved.
export function UseCaseDemo({ demo }) {
  return (
    <div className="lp-reveal overflow-hidden rounded-[26px] bg-white p-5 shadow-[0_24px_60px_rgba(20,40,90,.12)] max-sm:p-4">
      <div className="flex items-center justify-between border-b border-[#f0ebe5] pb-3">
        <div className="flex items-center gap-2.5">
          <LogoMark size={28} />
          <span className="text-[14px] font-semibold">{demo.tool}</span>
        </div>
        <WindowDots />
      </div>

      <div className="mt-4 flex flex-col gap-3 text-[14px] leading-[1.55]">
        <div className="flex justify-end">
          <span className="max-w-[85%] rounded-[16px] rounded-br-[4px] bg-[#0b1220] px-4 py-2.5 text-white">{demo.ask}</span>
        </div>
        <div className="flex items-end gap-2">
          <LogoMark size={26} radius="50%" />
          <span className="max-w-[85%] rounded-[16px] rounded-bl-[4px] bg-[#eef3ff] px-4 py-2.5">{demo.reply}</span>
        </div>

        <div className="overflow-hidden rounded-2xl bg-[#faf4ef]">
          <div className="px-4 pt-3 pb-1 font-mono text-[12px] text-[#94a3b8]">{demo.table}</div>
          {demo.rows.map((r, i) => (
            <div key={i} className="flex items-center gap-3 border-t border-[#efe7de] px-4 py-2.5 first:border-t-0">
              <span className={`flex h-8 min-w-8 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${DEMO_TONES[r.tone]}`}>
                {r.tag}
              </span>
              <div className="min-w-0">
                <div className="truncate font-semibold">{r.title}</div>
                <div className="truncate text-[13px] text-[#576470]">{r.meta}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#ffd2b8] bg-[#fff8f3] p-4">
          <div className="text-[12px] font-semibold tracking-[.04em] text-[#c2410c] uppercase">Waiting for you</div>
          <p className="mt-1.5 font-medium">{demo.approve}</p>
          <div className="mt-3 flex justify-end gap-2 text-[13px] font-semibold">
            <span className="rounded-full px-3 py-1.5 text-[#576470]">Edit</span>
            <span className="rounded-full bg-white px-3 py-1.5 shadow-[0_0_0_1px_#ece6df]">Not now</span>
            <span className="rounded-full bg-[#0b1220] px-3.5 py-1.5 text-white">{demo.approveLabel}</span>
          </div>
        </div>

        <div className="flex items-end gap-2">
          <LogoMark size={26} radius="50%" />
          <span className="max-w-[85%] rounded-[16px] rounded-bl-[4px] bg-[#eef3ff] px-4 py-2.5">{demo.done}</span>
        </div>
      </div>
    </div>
  );
}

// The numbered points beside the demo
export function Steps({ steps }) {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map((s, i) => (
        <li key={s.title} className="lp-reveal rounded-2xl bg-white p-6 shadow-[0_0_0_1px_#ece6df]">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b1220] text-[13px] font-bold text-white">
              {i + 1}
            </span>
            <h3 className="font-display text-[20px] font-medium tracking-[-.02em]">{s.title}</h3>
          </div>
          <p className="mt-2 text-[15px] leading-[1.65] text-[#576470]">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
