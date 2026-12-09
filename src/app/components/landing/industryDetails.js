// Content for each industry's own page (/pages/industries/[id]), keyed by the
// ids in industries.js.
//
//   sub    the hero line under "Your AI marketing team for …"
//   who    what the business is called in headings ("a store", "a gym")
//   week   Monday to Friday, each day linking the use case (`use`) it belongs to
//   pains  the three places this kind of business loses customers
//   apps   BrandIcon names for "The apps of the trade"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const week = (...items) => items.map(([text, use], i) => ({ day: DAYS[i], text, use }));

export const INDUSTRY_DETAILS = {
  ecommerce: {
    sub: "Product ads from one product shot, launches that go out on time, and every “is this in stock?” answered while you pack orders.",
    who: "an online store",
    week: week(
      ["New product shots placed in lifestyle scenes", "product-shots"],
      ["Ads made straight from the product page", "ads-from-link"],
      ["Overnight DMs answered, buyers flagged", "smart-inbox"],
      ["Spend moved to the ads that sell", "ads-autopilot"],
      ["Weekend sale posts scheduled", "auto-post"],
    ),
    pains: [
      { title: "Products nobody sees", body: "A new product with one flat photo doesn't stop the scroll. Klux puts it in real scenes and makes the ads." },
      { title: "Ad spend on the wrong ads", body: "Budget keeps flowing to ads that don't sell. Autopilot checks every 10 minutes and moves it." },
      { title: "Questions answered too late", body: "A buyer asking about sizes at midnight buys elsewhere by morning. Smart Inbox answers in seconds." },
    ],
    apps: ["instagram", "facebook", "tiktok", "pinterest", "google"],
  },
  fashion: {
    sub: "Lookbook ads, new-collection videos and a steady stream of Instagram and TikTok content, without a shoot for every drop.",
    who: "a fashion brand",
    week: week(
      ["New collection placed on models and in scenes", "product-shots"],
      ["Lookbook video cut for Reels and TikTok", "video-ads"],
      ["Headline and photo versions ready to test", "variations"],
      ["Size and fit questions answered", "smart-inbox"],
      ["Drop-day posts lined up for the weekend", "auto-post"],
    ),
    pains: [
      { title: "A drop with no content", body: "The collection is ready but the posts aren't. Klux makes the lookbook ads and videos from your product photos." },
      { title: "Feeds that go quiet", body: "Between drops, the feed stops. Autopilot keeps posting every day." },
      { title: "Fit questions left unanswered", body: "“Does this run small?” is a sale waiting to happen. Smart Inbox replies in your voice." },
    ],
    apps: ["instagram", "tiktok", "pinterest", "facebook"],
  },
  beauty: {
    sub: "Product videos, before/after creatives and influencer-style ads that look like your brand, made from the photos you already have.",
    who: "a beauty brand",
    week: week(
      ["Serum placed in bathroom and outdoor scenes", "product-shots"],
      ["A 20 second routine video for TikTok", "video-ads"],
      ["Before/after ad versions ready to test", "variations"],
      ["Ingredient questions answered in DMs", "smart-inbox"],
      ["Weak ads paused, best one scaled", "ads-autopilot"],
    ),
    pains: [
      { title: "Every product needs a video", body: "Short-form video sells beauty, and filming each product takes days. Klux makes the video from a description." },
      { title: "Claims that get ads rejected", body: "Beauty ads trip ad policies. Klux checks them before they go out." },
      { title: "Routine questions piling up", body: "“Can I use this with retinol?” Smart Inbox drafts the answer, and anything tricky comes to you." },
    ],
    apps: ["instagram", "tiktok", "youtube", "pinterest"],
  },
  food: {
    sub: "Menu promos, dish photos, delivery ads and daily specials, posted on time, with every booking question answered fast.",
    who: "a restaurant",
    week: week(
      ["This week's specials designed and posted", "social-ads"],
      ["Dish photos placed in warm table scenes", "product-shots"],
      ["Table and delivery questions answered", "smart-inbox"],
      ["Weekend delivery ads switched on", "run-ads"],
      ["Order and booking links updated in bio", "smartlinks"],
    ),
    pains: [
      { title: "Specials nobody hears about", body: "The special is gone before anyone saw the post. Klux makes and posts it the same morning." },
      { title: "Booking DMs missed in service", body: "Nobody checks Instagram mid-rush. Smart Inbox answers while you cook." },
      { title: "Too many links to one menu", body: "Order, book, call. One SmartLink sends each guest to the right place." },
    ],
    apps: ["instagram", "facebook", "tiktok", "whatsapp", "google"],
  },
  fitness: {
    sub: "Membership offers, class promos, transformation ads and workout reels, with every “how much is it?” answered before they cool off.",
    who: "a gym",
    week: week(
      ["Class timetable posts for the week", "auto-post"],
      ["Workout reel made for TikTok and Reels", "video-ads"],
      ["Trial and pricing DMs answered", "smart-inbox"],
      ["January offer running on Meta", "run-ads"],
      ["Best performing ad scaled up", "ads-autopilot"],
    ),
    pains: [
      { title: "Prices asked, never answered", body: "Someone asking about membership is ready to join today. Smart Inbox replies in seconds." },
      { title: "A feed that only posts in January", body: "Consistency sells memberships. Autopilot keeps posting all year." },
      { title: "Offers that run past their best", body: "Ads keep spending after they stop converting. Autopilot pauses them." },
    ],
    apps: ["instagram", "tiktok", "facebook", "youtube"],
  },
  health: {
    sub: "Clinic and spa promos, supplement ads and appointment campaigns, with questions answered and bookings sent to the right page.",
    who: "a clinic",
    week: week(
      ["Treatment promos designed in your brand", "social-ads"],
      ["Appointment campaign launched on Meta", "run-ads"],
      ["Booking questions answered, urgent ones to you", "smart-inbox"],
      ["Ads checked against health ad policies", "ad-intelligence"],
      ["Booking link pinned in every bio", "smartlinks"],
    ),
    pains: [
      { title: "Ads rejected for health claims", body: "Health ads are policy-heavy. Klux checks them against each network's rules before launch." },
      { title: "Enquiries that don't become bookings", body: "Smart Inbox answers and sends people straight to booking." },
      { title: "A brand that looks different everywhere", body: "Your brand kit keeps every promo looking like your clinic." },
    ],
    apps: ["instagram", "facebook", "google", "whatsapp"],
  },
  "real-estate": {
    sub: "Listing ads, open-house promos and agent branding, with every enquiry answered while you're out on viewings.",
    who: "an estate agency",
    week: week(
      ["New listing ads for Facebook and Instagram", "social-ads"],
      ["Open-house campaign launched locally", "run-ads"],
      ["Viewing enquiries answered and tagged", "smart-inbox"],
      ["Agent branding applied to every post", "brand-kit"],
      ["Weekend listings scheduled", "auto-post"],
    ),
    pains: [
      { title: "An enquiry answered three hours late", body: "The first agent to reply gets the viewing. Smart Inbox answers as the enquiry comes in." },
      { title: "Listings that look like everyone's", body: "Your brand kit puts your colours and logo on every listing ad." },
      { title: "Open houses nobody knew about", body: "Klux makes the promo and runs it locally, with spend you set." },
    ],
    apps: ["facebook", "instagram", "linkedin", "youtube"],
  },
  hospitality: {
    sub: "Hotel and resort ads, destination videos and booking promos, with guest questions answered at any hour.",
    who: "a hotel",
    week: week(
      ["Destination video for Reels and Shorts", "video-ads"],
      ["Last-minute rooms ad on Meta", "run-ads"],
      ["Guest questions answered overnight", "smart-inbox"],
      ["Direct booking link in every bio", "smartlinks"],
      ["Best ads and posting times reviewed", "ad-intelligence"],
    ),
    pains: [
      { title: "Guests asking from another time zone", body: "Questions arrive while you sleep. Smart Inbox answers them in your voice." },
      { title: "Bookings lost to the big sites", body: "A SmartLink sends guests to book direct." },
      { title: "Empty rooms with no promo", body: "Klux makes the offer and runs the ad the same day." },
    ],
    apps: ["instagram", "facebook", "youtube", "tiktok", "google"],
  },
  automotive: {
    sub: "Dealership offers, vehicle showcase videos and service promos, running on every network with budgets you control.",
    who: "a dealership",
    week: week(
      ["Showcase video for this week's arrivals", "video-ads"],
      ["Finance offer campaign launched", "run-ads"],
      ["Test drive enquiries answered", "smart-inbox"],
      ["Headline versions of the offer tested", "variations"],
      ["Service promo posts scheduled", "auto-post"],
    ),
    pains: [
      { title: "Stock that sits unseen", body: "Every arrival gets its own showcase video and ad." },
      { title: "Leads that wait until Monday", body: "Weekend test drive enquiries get answered on the weekend." },
      { title: "Offers that don't get tested", body: "Variations show which offer actually brings people in." },
    ],
    apps: ["facebook", "instagram", "youtube", "google"],
  },
  education: {
    sub: "Course launches, webinar promos and student sign-up ads, with every “is this for me?” question answered.",
    who: "a course creator",
    week: week(
      ["Webinar promo posts and Stories", "social-ads"],
      ["Sign-up campaign launched", "run-ads"],
      ["Course questions answered in DMs", "smart-inbox"],
      ["Sign-up link pinned in every bio", "smartlinks"],
      ["Next week's content planned by chat", "copilot"],
    ),
    pains: [
      { title: "A launch nobody hears about", body: "Klux makes the launch ads and posts them on schedule." },
      { title: "Questions that stall sign-ups", body: "Smart Inbox answers “is this for beginners?” the moment it's asked." },
      { title: "Clicks that go nowhere", body: "A SmartLink sends people straight to the sign-up." },
    ],
    apps: ["instagram", "youtube", "linkedin", "tiktok", "facebook"],
  },
  saas: {
    sub: "Product-launch ads, feature explainers and free-trial campaigns, made from your own website and tested until one wins.",
    who: "a software company",
    week: week(
      ["Launch ads made from the feature page", "ads-from-link"],
      ["Explainer video for the new feature", "video-ads"],
      ["Headline versions ready to test", "variations"],
      ["Free-trial campaign live on Google and Meta", "run-ads"],
      ["Ad Scores and results reviewed", "ad-intelligence"],
    ),
    pains: [
      { title: "Features shipped, never shown", body: "Paste the feature page and Klux makes the launch ads." },
      { title: "Trial ads that burn budget", body: "Autopilot moves spend to the ads that bring sign-ups." },
      { title: "Guessing which message works", body: "Variations let you test headlines instead of arguing about them." },
    ],
    apps: ["linkedin", "google", "meta", "x", "youtube"],
  },
  finance: {
    sub: "Trust-building ads, product explainers and sign-up campaigns, checked against ad policies before they go out.",
    who: "a finance company",
    week: week(
      ["Explainer ads in your brand", "brand-kit"],
      ["Sign-up campaign versions ready to test", "variations"],
      ["Ads checked against network policies", "ad-intelligence"],
      ["Campaign launched, paused until you confirm", "run-ads"],
      ["Questions answered, sensitive ones to you", "smart-inbox"],
    ),
    pains: [
      { title: "Ads rejected for financial claims", body: "Klux checks ads against Meta, Google, LinkedIn, TikTok and X policies before launch." },
      { title: "A brand that doesn't feel trustworthy", body: "A strict brand kit keeps every ad consistent." },
      { title: "Money questions in public comments", body: "Anything about money goes to Needs you, not an auto-reply." },
    ],
    apps: ["linkedin", "facebook", "google", "x"],
  },
  events: {
    sub: "Ticket sales, event countdowns and artist and show promos, with spend that follows the ads selling tickets.",
    who: "an event organiser",
    week: week(
      ["Lineup announcement video", "video-ads"],
      ["Countdown posts scheduled to the day", "auto-post"],
      ["Ticket ads live on Meta and TikTok", "run-ads"],
      ["Budget moved to the ads selling tickets", "ads-autopilot"],
      ["Ticket link pinned in every bio", "smartlinks"],
    ),
    pains: [
      { title: "Tickets that sell in the last week", body: "Countdown posts keep the event in people's feeds from day one." },
      { title: "Spend on ads that don't sell tickets", body: "Autopilot shifts budget every 10 minutes." },
      { title: "Fans who can't find the ticket link", body: "One SmartLink, everywhere." },
    ],
    apps: ["instagram", "tiktok", "facebook", "youtube", "x"],
  },
  "home-services": {
    sub: "Plumbing, cleaning, HVAC and landscaping ads, and seasonal offers, with every quote request answered while you're on the job.",
    who: "a home services business",
    week: week(
      ["Seasonal offer ads designed", "social-ads"],
      ["Local campaign launched with a daily budget", "run-ads"],
      ["Quote requests answered and tagged", "smart-inbox"],
      ["Before/after job photos posted", "auto-post"],
      ["Best ads and times reviewed", "ad-intelligence"],
    ),
    pains: [
      { title: "Calls missed on the job", body: "Smart Inbox answers messages while your hands are full." },
      { title: "Offers that miss the season", body: "Klux makes the seasonal ad the day you ask for it." },
      { title: "Ads that bring the wrong jobs", body: "See which ads bring customers and move the budget." },
    ],
    apps: ["facebook", "instagram", "google", "whatsapp"],
  },
  "local-retail": {
    sub: "Store promos, in-store events and holiday sales, posted every week, with every “are you open?” answered.",
    who: "a shop",
    week: week(
      ["Weekend promo designed in your brand", "social-ads"],
      ["New stock placed in lifestyle scenes", "product-shots"],
      ["Opening hours and stock questions answered", "smart-inbox"],
      ["In-store event posts scheduled", "auto-post"],
      ["Directions and offers link in bio", "smartlinks"],
    ),
    pains: [
      { title: "A feed that looks closed", body: "Autopilot keeps posting, so people know you're open." },
      { title: "Stock questions nobody answers", body: "Smart Inbox replies in seconds." },
      { title: "Holiday sales announced too late", body: "Ask Copilot and the posts are made and scheduled." },
    ],
    apps: ["instagram", "facebook", "whatsapp", "google"],
  },
  agencies: {
    sub: "Ads and posts for every client brand from one account, each with its own brand kit, copilot and calendar.",
    who: "an agency",
    week: week(
      ["Each client's week planned and approved", "auto-post"],
      ["Client ads made in their brand kits", "brand-kit"],
      ["Live post fixes across networks", "edit-live-posts"],
      ["Campaigns adjusted for three clients", "run-ads"],
      ["Results ready for client calls", "ad-intelligence"],
    ),
    pains: [
      { title: "A different tool for every job", body: "Design, scheduling, inbox and ads in one place, for every client." },
      { title: "Client brands bleeding into each other", body: "Each client has its own brand kit and copilot." },
      { title: "Reporting that eats Fridays", body: "Results compared with the last period, ready to share." },
    ],
    apps: ["instagram", "facebook", "linkedin", "tiktok", "meta", "google"],
  },
  nonprofits: {
    sub: "Fundraising campaigns, awareness videos and volunteer drives, made without a design budget.",
    who: "a nonprofit",
    week: week(
      ["Awareness video for Reels and Shorts", "video-ads"],
      ["Fundraising posts scheduled", "auto-post"],
      ["Donate and volunteer links in one bio", "smartlinks"],
      ["Supporter messages answered", "smart-inbox"],
      ["Best posts reviewed", "ad-intelligence"],
    ),
    pains: [
      { title: "A cause with no content team", body: "Klux makes the posts and videos a small team can't." },
      { title: "Supporters who can't find how to help", body: "One SmartLink for donate, volunteer and events." },
      { title: "Messages nobody has time for", body: "Smart Inbox thanks supporters and answers questions." },
    ],
    apps: ["instagram", "facebook", "youtube", "tiktok", "linkedin"],
  },
  creators: {
    sub: "Content, merch and course promos across every social network, posted on schedule in your own voice.",
    who: "a creator",
    week: week(
      ["Next week's posts planned by chat", "copilot"],
      ["Merch drop ads made", "social-ads"],
      ["Posts going out on every network", "auto-post"],
      ["Fan DMs and comments answered", "smart-inbox"],
      ["Course and merch links in one bio", "smartlinks"],
    ),
    pains: [
      { title: "Burnout from posting every day", body: "Autopilot keeps you consistent without the grind." },
      { title: "DMs you'll never get through", body: "Smart Inbox answers the common ones in your voice." },
      { title: "Links scattered across your bios", body: "One SmartLink for courses, merch and bookings." },
    ],
    apps: ["instagram", "tiktok", "youtube", "x", "linkedin"],
  },
};
