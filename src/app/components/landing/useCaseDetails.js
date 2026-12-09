// Content for each use case's own page (/pages/use-cases/[id]), keyed by the
// ids in useCaseData.js.
//
//   headline / sub  the page hero
//   demo            one run of the job as it shows in Klux: what you ask, what
//                   Klux replies, the result rows, the approval and the outcome.
//                   Row `tone` picks the chip colour (see DEMO_TONES).
//   steps           the four numbered points beside the demo
//   apps            BrandIcon names for "Where it works"
//   related         other use case ids for "Goes well with"
//   faq             questions for this job

export const USE_CASE_DETAILS = {
  "social-ads": {
    headline: "Ads ready to post, from one sentence.",
    sub: "Describe the offer and Klux designs the ads for every network, sized, written and in your brand, with text you can still edit.",
    demo: {
      tool: "Creative Studio",
      ask: "Weekend sale, 30% off all boots. Ads for Instagram, Facebook and TikTok.",
      reply: "Here are 4 ads in your brand kit, sized for each network, with headlines and captions written.",
      table: "weekend_sale_ads",
      rows: [
        { tag: "IG", tone: "pink", title: "Instagram Feed · 1:1", meta: "“30% off every boot. This weekend only.”" },
        { tag: "IG", tone: "pink", title: "Instagram Story · 9:16", meta: "Swipe-up offer with countdown" },
        { tag: "FB", tone: "blue", title: "Facebook Feed · 4:5", meta: "Product grid with price tags" },
        { tag: "TT", tone: "purple", title: "TikTok · 9:16", meta: "Bold headline over lifestyle shot" },
      ],
      approve: "Schedule all 4 for Saturday at 9:00?",
      approveLabel: "Schedule 4 ads",
      done: "Scheduled. I'll show you how they did on Monday.",
    },
    steps: [
      { title: "Describe the offer", body: "A product, a price, a deadline. One sentence is enough to start." },
      { title: "Sized for every network", body: "Facebook, Instagram, TikTok, LinkedIn and Pinterest, each in the shape that network wants." },
      { title: "Copy written for you", body: "Headlines, captions and hashtags come with every design, in your brand's voice." },
      { title: "Still yours to edit", body: "Every word stays editable text, so a price change takes seconds, not a redesign." },
    ],
    apps: ["facebook", "instagram", "tiktok", "linkedin", "pinterest"],
    related: ["variations", "brand-kit", "auto-post"],
    faq: [
      { q: "Do I need design skills?", a: "No. You describe what you're selling and Klux does the layout, the copy and the sizing. You only pick what you like." },
      { q: "Can I change the text after it's made?", a: "Yes. Headlines, prices and captions stay editable on every design." },
      { q: "Which networks are the ads sized for?", a: "Facebook, Instagram, TikTok, LinkedIn and Pinterest, including feed and story formats." },
    ],
  },

  "video-ads": {
    headline: "Video ads, without filming a thing.",
    sub: "Describe the ad and Klux makes a 15 to 30 second video with captions, music and a voice-over, ready for Reels, TikTok and Shorts.",
    demo: {
      tool: "Video ads",
      ask: "A 20 second ad for our new cold brew. Upbeat, for TikTok.",
      reply: "Your video is ready: 20 seconds, 9:16, with captions, music and a voice-over.",
      table: "cold_brew_video",
      rows: [
        { tag: "1", tone: "yellow", title: "0:00 Hook", meta: "“Your 3pm slump just met its match.”" },
        { tag: "2", tone: "yellow", title: "0:04 Product", meta: "Pour shot, ice, slow motion" },
        { tag: "3", tone: "yellow", title: "0:12 Offer", meta: "“First can free with any order.”" },
        { tag: "4", tone: "green", title: "0:17 Call to action", meta: "Logo, link and voice-over sign-off" },
      ],
      approve: "Post it to TikTok and Instagram Reels tomorrow at 12:00?",
      approveLabel: "Post tomorrow",
      done: "Booked for 12:00. I'll show you the views once it's out.",
    },
    steps: [
      { title: "Describe the ad", body: "What you're selling, the mood and where it's going. No script needed." },
      { title: "15 to 30 seconds", body: "The length short-form ads work best at, cut for vertical feeds." },
      { title: "Captions, music, voice", body: "Every video comes with on-screen captions, a music bed and a voice-over." },
      { title: "Straight to your feeds", body: "Post it, schedule it or run it as an ad without leaving Klux." },
    ],
    apps: ["tiktok", "instagram", "youtube", "facebook"],
    related: ["product-shots", "social-ads", "run-ads"],
    faq: [
      { q: "Do I need footage of my own?", a: "No. Klux makes the video from your description. You can upload product photos if you want your product in it." },
      { q: "How long are the videos?", a: "Between 15 and 30 seconds, the length that works for Reels, TikTok and Shorts." },
      { q: "Does it add a voice-over?", a: "Yes. Every video comes with a voice-over, captions and music." },
    ],
  },

  "product-shots": {
    headline: "One product photo. A whole shoot's worth of ads.",
    sub: "Upload a single photo of your product and Klux places it in real lifestyle scenes, then turns them into ads and videos.",
    demo: {
      tool: "Product Studio",
      ask: "Here's our new serum bottle. Put it in a few bathroom and outdoor scenes.",
      reply: "Done. 4 scenes with your bottle, lit to match each one.",
      table: "serum_scenes",
      rows: [
        { tag: "S", tone: "pink", title: "Marble bathroom shelf", meta: "Morning light, towels, plants" },
        { tag: "S", tone: "green", title: "Garden table", meta: "Leaves, water drops, soft shade" },
        { tag: "S", tone: "yellow", title: "Beach towel", meta: "Sunglasses, warm afternoon light" },
        { tag: "S", tone: "blue", title: "Vanity mirror", meta: "Evening routine, close-up" },
      ],
      approve: "Turn the marble bathroom scene into an Instagram ad and a Story?",
      approveLabel: "Make the ads",
      done: "Both are in Creative Studio, ready to post.",
    },
    steps: [
      { title: "Upload one shot", body: "A clean photo of the product is all Klux needs." },
      { title: "Real-looking scenes", body: "Your product placed in lifestyle settings, lit and shadowed to fit." },
      { title: "Ads and videos from it", body: "Any scene becomes a social ad, a Story or a video ad in a click." },
      { title: "No studio bill", body: "New scenes for every season and sale, without booking a shoot." },
    ],
    apps: ["instagram", "facebook", "pinterest", "tiktok"],
    related: ["social-ads", "video-ads", "variations"],
    faq: [
      { q: "What photo should I upload?", a: "A clear, well-lit photo of the product on its own works best." },
      { q: "Can I use the scenes in ads?", a: "Yes. Each scene can go straight into a social ad, a Story or a video." },
    ],
  },

  "ads-from-link": {
    headline: "Paste your website. Get ads that look like you.",
    sub: "Give Klux a link and it pulls your brand, products and copy from the page, then makes the ads from them.",
    demo: {
      tool: "Ads from a link",
      ask: "yourstore.com/products/linen-shirt",
      reply: "Found your logo, colours, the product, its price and 3 reviews. Here's what I made.",
      table: "from_link",
      rows: [
        { tag: "B", tone: "blue", title: "Brand", meta: "Logo, navy and sand, serif headings" },
        { tag: "P", tone: "green", title: "Product", meta: "Linen shirt · $68 · 5 colours" },
        { tag: "R", tone: "yellow", title: "Proof", meta: "“Softest shirt I own” · 4.9 stars" },
        { tag: "A", tone: "pink", title: "Ads", meta: "3 feed ads and 2 Stories, ready" },
      ],
      approve: "Save the brand to your brand kit for next time?",
      approveLabel: "Save brand",
      done: "Saved. Every new design will use it.",
    },
    steps: [
      { title: "Paste a URL", body: "A homepage or a product page. Klux reads it for you." },
      { title: "Brand pulled in", body: "Your logo, colours and fonts come from the site itself." },
      { title: "Products and copy", body: "Names, prices and the words already on your page become the ad." },
      { title: "Ads in minutes", body: "Feed ads and Stories, made and ready to post or run." },
    ],
    apps: ["facebook", "instagram", "google", "tiktok"],
    related: ["brand-kit", "social-ads", "run-ads"],
    faq: [
      { q: "What kind of link works?", a: "Your homepage or any product page. Klux pulls the brand, products and copy from it." },
      { q: "Will the ads match my site?", a: "Yes. The logo, colours and fonts come from your site, and you can save them to your brand kit." },
    ],
  },

  "brand-kit": {
    headline: "Every design, exactly on brand.",
    sub: "Your brand kit keeps your colours, logo and fonts on every ad, post and video Klux makes, so nothing goes out looking off.",
    demo: {
      tool: "Brand kit",
      ask: "Use our new brand: navy, coral, the round logo and Satoshi headings.",
      reply: "Brand kit updated. Here's how your next designs will look.",
      table: "brand_kit",
      rows: [
        { tag: "C", tone: "blue", title: "Colours", meta: "Navy #14213D · Coral #FF6B6B · Sand #F4EDE4" },
        { tag: "L", tone: "purple", title: "Logo", meta: "Round mark, light and dark versions" },
        { tag: "F", tone: "yellow", title: "Fonts", meta: "Satoshi for headings, Inter for body" },
        { tag: "V", tone: "green", title: "Voice", meta: "Warm, short, no jargon" },
      ],
      approve: "Make next week's posts with the new brand kit?",
      approveLabel: "Use new kit",
      done: "Done. Every new design starts from the new kit.",
    },
    steps: [
      { title: "Set it once", body: "Colours, logo, fonts and the way you talk, saved in one kit." },
      { title: "Used everywhere", body: "Ads, posts, videos and Stories all start from your kit." },
      { title: "One kit per brand", body: "Run more than one brand? Each keeps its own kit." },
      { title: "Change it any time", body: "Update the kit and new designs follow it straight away." },
    ],
    apps: ["instagram", "facebook", "linkedin", "tiktok", "pinterest"],
    related: ["ads-from-link", "social-ads", "variations"],
    faq: [
      { q: "Can I have more than one brand?", a: "Yes. Each brand gets its own kit. How many you can have depends on your plan." },
      { q: "What goes in a brand kit?", a: "Your colours, logo, fonts and brand voice." },
    ],
  },

  variations: {
    headline: "Twenty versions of the ad. Find the one that sells.",
    sub: "Klux makes many versions of one ad, with different headlines, photos and layouts, so you can A/B test instead of guessing.",
    demo: {
      tool: "Variations",
      ask: "Give me versions of the boots ad to test. Change the headline and the photo.",
      reply: "Here are 6 versions, each changing one thing so the test is clean.",
      table: "boots_variations",
      rows: [
        { tag: "A", tone: "blue", title: "“Built for wet weekends”", meta: "Photo: rain street" },
        { tag: "B", tone: "blue", title: "“Built for wet weekends”", meta: "Photo: hiking trail" },
        { tag: "C", tone: "pink", title: "“30% off, this weekend”", meta: "Photo: rain street" },
        { tag: "D", tone: "pink", title: "“30% off, this weekend”", meta: "Photo: hiking trail" },
      ],
      approve: "Run A to D as a test on Instagram with $20 a day each?",
      approveLabel: "Start the test",
      done: "Test is set up, paused until you press go.",
    },
    steps: [
      { title: "Start from one ad", body: "Pick the ad you want to test, or describe a new one." },
      { title: "Change what matters", body: "Different headlines, photos and layouts, mixed for you." },
      { title: "Ready to A/B test", body: "Every version is sized and ready to run side by side." },
      { title: "Keep the winner", body: "Results show which version sells, so the budget can follow it." },
    ],
    apps: ["facebook", "instagram", "tiktok", "google"],
    related: ["run-ads", "ads-autopilot", "ad-intelligence"],
    faq: [
      { q: "How many versions can it make?", a: "As many as you need. Each one changes the headline, photo or layout." },
      { q: "Can I run the test from Klux?", a: "Yes. Send the versions straight to a campaign, which starts paused until you confirm." },
    ],
  },

  "auto-post": {
    headline: "Your feeds stay busy while you run the business.",
    sub: "The autopilot plans your content and posts it on every connected account, on schedule, at the times your audience is around.",
    demo: {
      tool: "Content calendar",
      ask: "Plan next week. Two posts a day, mostly Instagram and TikTok.",
      reply: "Here's next week. Times are picked from when your audience is most active.",
      table: "next_week",
      rows: [
        { tag: "M", tone: "pink", title: "Monday 12:30 · Instagram", meta: "New arrivals carousel" },
        { tag: "T", tone: "purple", title: "Tuesday 18:00 · TikTok", meta: "Behind the scenes video" },
        { tag: "W", tone: "blue", title: "Wednesday 9:00 · LinkedIn", meta: "Founder story post" },
        { tag: "T", tone: "pink", title: "Thursday 19:30 · Instagram", meta: "Customer review Story" },
      ],
      approve: "Approve the week? 14 posts across 4 accounts.",
      approveLabel: "Approve the week",
      done: "Approved. I'll post each one on time and report back Friday.",
    },
    steps: [
      { title: "A full week, planned", body: "Posts mapped out across your accounts, so the calendar is never empty." },
      { title: "Posted on time", body: "Each post goes out on schedule, on every connected network." },
      { title: "Your best times", body: "The best time to post is worked out from your own results." },
      { title: "You stay in charge", body: "Posts wait for your approval until you switch on autopilot." },
    ],
    apps: ["instagram", "facebook", "tiktok", "linkedin", "x", "youtube", "pinterest"],
    related: ["edit-live-posts", "social-ads", "copilot"],
    faq: [
      { q: "Will it post without asking me?", a: "Only if you let it. By default every post waits for your one-tap approval. Switch to autopilot when you're ready." },
      { q: "Which accounts can it post to?", a: "Every social account you connect, including Instagram, Facebook, TikTok, LinkedIn, X, YouTube and Pinterest." },
    ],
  },

  "edit-live-posts": {
    headline: "Fix a live post without opening five apps.",
    sub: "Change YouTube titles, Pinterest pins and Facebook or LinkedIn post text from one place, after they've gone out.",
    demo: {
      tool: "Live posts",
      ask: "The sale ends Sunday, not Saturday. Fix it everywhere.",
      reply: "Found 4 live posts that say Saturday. Here's the fix for each.",
      table: "posts_to_edit",
      rows: [
        { tag: "YT", tone: "pink", title: "YouTube title", meta: "“Sale ends Saturday” → “Sale ends Sunday”" },
        { tag: "P", tone: "pink", title: "Pinterest pin", meta: "Description updated" },
        { tag: "FB", tone: "blue", title: "Facebook post", meta: "Text updated" },
        { tag: "in", tone: "blue", title: "LinkedIn post", meta: "Text updated" },
      ],
      approve: "Update all 4 live posts now?",
      approveLabel: "Update 4 posts",
      done: "All 4 are updated. The likes and comments stay where they were.",
    },
    steps: [
      { title: "Every live post in one list", body: "What you've published, across networks, side by side." },
      { title: "Edit in place", body: "Titles, descriptions and post text change without reposting." },
      { title: "One change, everywhere", body: "Fix a date or a price once and apply it across networks." },
      { title: "No app hopping", body: "No logging into each network to find the post." },
    ],
    apps: ["youtube", "pinterest", "facebook", "linkedin"],
    related: ["auto-post", "brand-kit", "copilot"],
    faq: [
      { q: "Which posts can I edit?", a: "YouTube titles, Pinterest pins, and Facebook and LinkedIn post text." },
      { q: "Do I lose likes or comments?", a: "No. The post is edited where it is, not deleted and posted again." },
    ],
  },

  "run-ads": {
    headline: "Every campaign, on every network, from one dashboard.",
    sub: "Launch, pause, change budgets and edit campaigns on Meta, Google, TikTok, Snapchat and Pinterest without opening five ad managers.",
    demo: {
      tool: "Campaigns",
      ask: "Launch the spring sale on Facebook, Instagram and Google. $50 a day, women 25 to 45.",
      reply: "Campaign built with 3 creatives from Creative Studio. It's paused until you say go.",
      table: "spring_sale",
      rows: [
        { tag: "FB", tone: "blue", title: "Facebook Feed", meta: "$20 a day · Women 25–45 · 3 creatives" },
        { tag: "IG", tone: "pink", title: "Instagram Feed and Stories", meta: "$20 a day · Same audience" },
        { tag: "G", tone: "green", title: "Google Search", meta: "$10 a day · 12 keywords" },
        { tag: "$", tone: "yellow", title: "Budget", meta: "Daily · bid cap $1.20" },
      ],
      approve: "Start the campaign at $50 a day?",
      approveLabel: "Start campaign",
      done: "Live on all 3. I'll flag it if anything stops getting impressions.",
    },
    steps: [
      { title: "One campaign, every network", body: "Build once for Facebook, Instagram and Google, with your locations, ages, interests and keywords." },
      { title: "Budgets your way", body: "Daily or lifetime budgets, with bid caps." },
      { title: "Starts paused", body: "New campaigns wait until you confirm, so nothing spends by surprise." },
      { title: "Stalls flagged", body: "Live campaigns that stop getting impressions are flagged straight away." },
    ],
    apps: ["meta", "google", "tiktok", "pinterest"],
    related: ["ads-autopilot", "variations", "ad-intelligence"],
    faq: [
      { q: "Will it spend money without asking?", a: "No. New campaigns start paused until you confirm, and spend never goes past the limit you set." },
      { q: "Which ad networks does it run?", a: "Meta (Facebook and Instagram), Google, TikTok, Snapchat and Pinterest." },
    ],
  },

  "ads-autopilot": {
    headline: "Your ads, checked every 10 minutes.",
    sub: "Klux watches how every ad is doing and shifts or pauses spend on its own, so budget goes to what works and never past your limit.",
    demo: {
      tool: "Ads autopilot",
      ask: "Keep spend under $80 a day. Move it to whatever's selling.",
      reply: "Autopilot is on. Here's what I changed in the last hour.",
      table: "autopilot_log",
      rows: [
        { tag: "P", tone: "pink", title: "Paused · Broad audience", meta: "$41 spent, no sales" },
        { tag: "S", tone: "green", title: "Scaled · UGC video", meta: "4.1x return, +$15 a day" },
        { tag: "S", tone: "green", title: "Scaled · Lookalike buyers", meta: "3.2x return, +$10 a day" },
        { tag: "=", tone: "blue", title: "Spend today", meta: "$62 of your $80 limit" },
      ],
      approve: "The UGC video could take $20 more a day. Raise the limit to $100?",
      approveLabel: "Raise to $100",
      done: "Limit raised. I'll keep checking every 10 minutes.",
    },
    steps: [
      { title: "Every 10 minutes", body: "Performance is checked all day, weekends included." },
      { title: "Losers paused", body: "Ads that spend without selling are paused before they cost more." },
      { title: "Winners scaled", body: "Budget moves to the ads that bring sales." },
      { title: "Your limit, always", body: "Spend never goes past the limit you set. Raising it is your call." },
    ],
    apps: ["meta", "google", "tiktok"],
    related: ["run-ads", "ad-intelligence", "variations"],
    faq: [
      { q: "Can it overspend?", a: "No. Autopilot works inside the spend limit you set. Only you can raise it." },
      { q: "How often does it check?", a: "Every 10 minutes." },
    ],
  },

  "smart-inbox": {
    headline: "Every DM and comment, answered in your voice.",
    sub: "Smart Inbox brings comments and messages from every network into one place, drafts the replies and tells you who's ready to buy.",
    demo: {
      tool: "Smart Inbox",
      ask: "What came in overnight?",
      reply: "23 new messages. 19 answered. 4 need you.",
      table: "inbox_overnight",
      rows: [
        { tag: "H", tone: "pink", title: "Ada · Instagram DM", meta: "Hot customer · wants the yellow set in M" },
        { tag: "N", tone: "blue", title: "Tom · Facebook comment", meta: "New · asked about delivery times" },
        { tag: "$", tone: "yellow", title: "Mia · WhatsApp", meta: "Needs you · asking for a refund" },
        { tag: "C", tone: "green", title: "Leo · TikTok comment", meta: "Customer · left a 5 star review" },
      ],
      approve: "Send Ada the link to the yellow set in M?",
      approveLabel: "Send reply",
      done: "Sent. Ada is marked Hot customer.",
    },
    steps: [
      { title: "One inbox", body: "Comments and messages from every network in one list." },
      { title: "Replies drafted", body: "AI-suggested replies in your voice, ready to send." },
      { title: "A profile for everyone", body: "What they want, their likely value, where they came from and a summary." },
      { title: "Money goes to you", body: "Refunds and complaints land in Needs you with a short summary." },
    ],
    apps: ["instagram", "facebook", "whatsapp", "tiktok", "telegram"],
    related: ["smartlinks", "ad-intelligence", "copilot"],
    faq: [
      { q: "What if Klux can't answer a customer?", a: "Money questions, refunds and complaints go to Needs you with a short summary, so you can step in fast." },
      { q: "Can I track customers through stages?", a: "Yes. Tag them, add notes and move them from New to Hot customer to Customer." },
    ],
  },

  smartlinks: {
    headline: "One link in bio that sends people to the right place.",
    sub: "SmartLinks give you one page that sends each visitor to the right product, offer or store, and shows which links bring buyers.",
    demo: {
      tool: "SmartLinks",
      ask: "Make a link-in-bio for the spring sale.",
      reply: "Your SmartLink is live. Here's how it did this week.",
      table: "spring_smartlink",
      rows: [
        { tag: "1", tone: "pink", title: "Shop the sale", meta: "412 clicks · 38 customers" },
        { tag: "2", tone: "blue", title: "New arrivals", meta: "190 clicks · 11 customers" },
        { tag: "3", tone: "green", title: "Book a fitting", meta: "64 clicks · 9 bookings" },
        { tag: "4", tone: "yellow", title: "WhatsApp us", meta: "51 chats started" },
      ],
      approve: "Move “Shop the sale” to the top of every bio?",
      approveLabel: "Update bios",
      done: "Done. It's first on Instagram and TikTok.",
    },
    steps: [
      { title: "One link, every bio", body: "A single page for Instagram, TikTok and everywhere else." },
      { title: "The right next step", body: "Send people to a product, an offer, a store or a chat." },
      { title: "Customers per link", body: "See which links turn visitors into customers, and their value." },
      { title: "Tied to your inbox", body: "People who message you from a SmartLink show where they came from." },
    ],
    apps: ["instagram", "tiktok", "facebook", "whatsapp"],
    related: ["smart-inbox", "ad-intelligence", "auto-post"],
    faq: [
      { q: "What is a SmartLink?", a: "A link-in-bio page that sends each customer to the right product, offer or store." },
      { q: "Can I see which links sell?", a: "Yes. Klux shows the customers and value each SmartLink brings in." },
    ],
  },

  "ad-intelligence": {
    headline: "Know what's working, and what to change.",
    sub: "Ad Intelligence shows your best ads, the best times to post and which designs perform, then tells you what to do next.",
    demo: {
      tool: "Ad Intelligence",
      ask: "How did last week go?",
      reply: "Better than the week before. Here's what stood out.",
      table: "last_7_days",
      rows: [
        { tag: "92", tone: "green", title: "Best ad · UGC video", meta: "Ad Score 92 · 4.1x return" },
        { tag: "41", tone: "pink", title: "Weakest ad · Static banner", meta: "Ad Score 41 · CTR 0.4%" },
        { tag: "⏰", tone: "blue", title: "Best time to post", meta: "Weekdays 18:00 to 20:00" },
        { tag: "!", tone: "yellow", title: "Policy check", meta: "1 ad uses a claim Meta may reject" },
      ],
      approve: "Pause the static banner and make 3 more ads like the UGC video?",
      approveLabel: "Do both",
      done: "Banner paused. 3 new ads are in Creative Studio for you to check.",
    },
    steps: [
      { title: "An Ad Score for every creative", body: "Know which ads are strong before you spend more on them." },
      { title: "Policy checks first", body: "Ads are checked against Meta, Google, LinkedIn, TikTok and X policies before they go out." },
      { title: "Against last period", body: "Spend, clicks, CTR and conversions compared with the previous 7, 30 or 90 days." },
      { title: "What to do next", body: "Plain advice on what to pause, what to make more of and when to post." },
    ],
    apps: ["meta", "google", "linkedin", "tiktok", "x"],
    related: ["ads-autopilot", "variations", "run-ads"],
    faq: [
      { q: "What is an Ad Score?", a: "A score Klux gives every creative, so you can see which ads are strong before you spend more." },
      { q: "Which ad policies does it check?", a: "Meta, Google, LinkedIn, TikTok and X." },
    ],
  },

  copilot: {
    headline: "Say what you need. Klux does the work.",
    sub: "Ask Copilot in plain words, like “make 5 Black Friday ads and schedule them for Friday”, and it makes, schedules and changes things for you.",
    demo: {
      tool: "Copilot",
      ask: "Make 5 Black Friday ads and schedule them for Friday. Raise the Spring Sale budget to $40 a day.",
      reply: "On it. Here's what I did.",
      table: "copilot_tasks",
      rows: [
        { tag: "✓", tone: "green", title: "5 Black Friday ads made", meta: "In your brand kit, sized for each network" },
        { tag: "✓", tone: "green", title: "Scheduled for Friday", meta: "9:00, 12:30 and 18:00 across 3 accounts" },
        { tag: "?", tone: "yellow", title: "Spring Sale budget", meta: "$25 → $40 a day, waiting for you" },
      ],
      approve: "Raise the Spring Sale budget from $25 to $40 a day?",
      approveLabel: "Raise budget",
      done: "Budget is $40 a day from now. Anything else?",
    },
    steps: [
      { title: "Plain words", body: "No menus to learn. Ask the way you'd ask a teammate." },
      { title: "Does the whole job", body: "Makes the ads, schedules the posts, changes the budgets." },
      { title: "Knows your brand", body: "Every brand has its own copilot that keeps its voice." },
      { title: "Asks before money moves", body: "Spend changes wait for your yes." },
    ],
    apps: ["instagram", "facebook", "tiktok", "meta", "google"],
    related: ["social-ads", "auto-post", "run-ads"],
    faq: [
      { q: "What can I ask Copilot to do?", a: "Make ads and posts, schedule them, and change your campaigns and budgets, all in plain words." },
      { q: "Will it change budgets on its own?", a: "No. Budget changes wait for your approval." },
    ],
  },
};

// Chip colours for demo rows, from the landing page palette
export const DEMO_TONES = {
  blue: "bg-[#e3ebff] text-[#1447e6]",
  pink: "bg-[#ffd6ec] text-[#be185d]",
  green: "bg-[#c9f2de] text-[#047857]",
  yellow: "bg-[#fff0b8] text-[#92400e]",
  purple: "bg-[#e7dcff] text-[#5b3cc4]",
};
