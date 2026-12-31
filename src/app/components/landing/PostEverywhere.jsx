import Image from "next/image";
import { BrandIcon } from "./icons";
import { RollButton, WarmPill } from "./ui";

// One post, every format: Facebook and Instagram Post + Reel + Story at once,
// YouTube Video + Short or an image Post, and media pasted from a link.
// The pictures are the real composer: the Facebook type picker and the
// YouTube post preview.

const ROWS = [
  {
    icons: ["facebook", "instagram"],
    title: "Post, Reel and Story at once",
    text: "Tick one, two or all three. One video goes out to the feed, Reels and Stories on Facebook and Instagram, each in its own format.",
    chips: ["Post", "Reel", "Story"],
  },
  {
    icons: ["youtube"],
    title: "Video and Short, or a Post",
    text: "Upload a video and a Short together, or publish a YouTube Post on your channel's Posts tab with up to 10 images.",
    chips: ["Video", "Short", "Post"],
  },
  {
    icons: [],
    link: true,
    title: "Paste a link to any image or video",
    text: "Already hosted somewhere? Paste the direct link and Klux posts it as it is. No downloading, no re-uploading.",
    chips: ["From URL"],
  },
];

function LinkGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#1447e6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.43" />
      <path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.33-1.33" />
    </svg>
  );
}

export default function PostEverywhere() {
  return (
    <section id="post-everywhere" className="scroll-mt-6 px-6 py-[100px] max-sm:px-3 max-sm:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-wrap-reverse items-center gap-x-16 gap-y-12">
        {/* Copy */}
        <div className="lp-reveal min-w-0 max-w-[540px] flex-[1_1_420px]">
          <WarmPill>New: every format in one post</WarmPill>
          <h2 className="font-display mt-6 text-[clamp(36px,4.4vw,58px)] leading-[1.12] font-semibold">
            Write it once. Post it in every format.
          </h2>
          <p className="mt-5 text-[18px] leading-[1.7] text-[#3b4a63]">
            Feed post, Reel, Story, Short or a YouTube Post: pick the formats and Klux sends each one
            the way that network wants it, from the same caption and media.
          </p>

          <ul className="mt-9 space-y-3">
            {ROWS.map((row) => (
              <li key={row.title} className="rounded-[20px] bg-[#f7f3ee] px-5 py-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 shrink-0 items-center gap-1 rounded-full bg-white px-3">
                    {row.link ? <LinkGlyph /> : row.icons.map((n) => <BrandIcon key={n} name={n} size={20} />)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[17px] font-semibold text-[#0b1220]">{row.title}</h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-[#576470]">{row.text}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {row.chips.map((c) => (
                        <span key={c} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-[#1447e6] shadow-[0_0_0_1px_#dfe5f2]">
                          <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <RollButton href="#deal" className="mt-10">
            Start posting everywhere
          </RollButton>
        </div>

        {/* Product: the real composer with the type picker open, and the YouTube post preview */}
        <div data-m-skip className="lp-reveal relative min-w-0 flex-[1_1_560px]">
          <div className="relative rounded-[30px] bg-[#dfe7ff] px-6 pt-8 pb-8 max-sm:px-3 max-sm:pt-4 max-sm:pb-4">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[30px] [mask-image:radial-gradient(75%_70%_at_40%_45%,#000_30%,transparent_100%)]"
              style={{ backgroundImage: "radial-gradient(rgba(20,71,230,.18) 1.2px,transparent 1.2px)", backgroundSize: "14px 14px" }}
            />
            <div className="relative w-[70%] overflow-hidden rounded-[18px] bg-white shadow-[0_30px_70px_rgba(20,71,230,.22),0_0_0_1px_#d9e2f7]">
              <Image
                src="/images/landing/composer-facebook-picker.jpg"
                alt="The Creativeklux composer with Facebook Post, Reel and Story all ticked for one video"
                width={1300}
                height={1418}
                sizes="(min-width: 1280px) 420px, (min-width: 768px) 45vw, 64vw"
                className="h-auto w-full"
              />
            </div>
            <div className="lp-bob absolute top-1/2 right-[3%] w-[36%] max-w-[250px] -translate-y-1/2">
              <Image
                src="/images/landing/composer-youtube-phone.png"
                alt="Preview of a YouTube Post with three images, made in Creativeklux"
                width={613}
                height={1256}
                sizes="250px"
                className="h-auto w-full drop-shadow-[0_24px_40px_rgba(11,18,32,.28)]"
              />
            </div>
          </div>

          <div
            className="lp-bob absolute -top-4 left-[8%] flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0b1220] shadow-[0_14px_30px_rgba(11,18,32,.14)] max-sm:hidden"
            style={{ animationDelay: ".6s" }}
          >
            <BrandIcon name="facebook" size={16} />
            3 posts from 1 video
          </div>
          <div
            className="lp-bob absolute -bottom-4 left-[14%] flex items-center gap-2 rounded-full bg-[#0b1220] px-3.5 py-2 text-[13px] font-semibold text-white shadow-[0_14px_30px_rgba(11,18,32,.22)] max-sm:hidden"
            style={{ animationDelay: "1.2s" }}
          >
            <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
            Or paste a link to the video
          </div>
        </div>
      </div>
    </section>
  );
}
