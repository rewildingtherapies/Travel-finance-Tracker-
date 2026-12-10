// Goa, 6–22 January 2027, in three chapters: Connection & Celebration, Wilderness & Discovery, Rest & Integration.
// Upgrades saved data once (stays, days, activities, to-dos, filming) without touching anything else,
// then adds chapter views, the Goa wishlist, chapter reflections and planned costs.
const GOA_V = 1;
const GOA = (() => {
  const chapters = [
    { id: "c1", n: 1, name: "Connection & Celebration", area: "North Goa · Arambol", from: "2027-01-06", last: "2027-01-13", nights: 8, color: "#c0623b", place: "arambol",
      intention: "Connection, community, celebration, creativity and curiosity.",
      experiences: ["Arambol, Mandrem, Ashwem and Morjim beaches", "Birthday on 7 Jan", "Museum of Goa (its own day)", "Saraya ecological living and art project", "Old Goa and Fontainhas cultural day", "Ecstatic dance", "Contact improvisation", "Sunset drum circles", "Live music and handpan", "Yoga and breathwork", "Permaculture and intentional communities", "Alternative healing and spiritual practices", "Community meals and gatherings"],
      prompts: ["Where do I feel a genuine sense of belonging?", "What happens when I allow myself to receive rather than always facilitate?", "What can I learn from how other communities live?", "What does another year of life mean to me?"],
      tasks: /happy panda|namah|kochi (to|→) goa|transfer|scooter|events|alternative communit|museum of goa|old goa/i,
      film: {
        role: "Connection and belonging. The film opens out from solo travel into community: people, music, movement, celebration, and different spiritual traditions meeting.",
        focus: ["Connection and belonging", "Communal meals", "Music and movement", "Birthday reflections", "Alternative communities", "Art and creativity", "Contrasting spiritual traditions", "Candid moments, with consent"],
        wide: ["Arambol beach and headland at golden hour", "The drum circle from a distance as the sun drops", "Old Goa's churches against the sky"],
        medium: ["Shared meals: food passing, people laughing (ask first)", "A workshop or dance space before and after people arrive", "You walking through Fontainhas lanes"],
        close: ["Hands on drums", "Feet in sand during movement", "Candles or rosaries, only where appropriate", "Birthday details: a card, a cake, a smile"],
        audio: ["Drums at sunset, 60s", "Church bells or a quiet nave, where recording is allowed", "Café and market ambience", "Waves under hostel chatter"],
        broll: ["Flyers on noticeboards", "Scooters in the lanes", "Fontainhas walls", "Fishing boats on Arambol beach"],
        ptc: ["Birthday morning: what another year means", "After a gathering: where did I belong?", "At the Mount: faith, power and history"],
        consent: "Candid moments only with consent. Ask organisers before filming workshops or dances; many are camera-free. When in doubt, take part instead." } },
    { id: "c2", n: 2, name: "Wilderness & Discovery", area: "Eastern Goa · Mollem / Kulem", from: "2027-01-14", last: "2027-01-15", nights: 2, color: "#3f7a4a", place: "mollem",
      intention: "Adventure, wilderness, discovery, nature connection and spirituality.",
      experiences: ["Dudhsagar Falls", "Tambdi Surla Mahadev Temple", "Tambdi Surla Waterfall", "Bhagwan Mahavir Wildlife Sanctuary", "Guided forest trekking", "Wildlife observation"],
      prompts: ["What does the wilderness reveal when I slow down enough to notice?", "How do different cultures understand the sacredness of nature?", "What is the relationship between spirituality, place and healing?"],
      tasks: /mollem|kulem|dudhsagar|forest guide/i,
      film: {
        role: "Wilderness and discovery. The film goes quiet and green: forest, water, ancient stone, and the question of what is sacred in nature.",
        focus: ["Forest immersion", "Waterfalls", "Natural soundscapes", "Ancient temples", "Walking sequences", "Nature connection", "Wilderness and spirituality"],
        wide: ["Forest canopy from a clearing", "Dudhsagar from a permitted viewpoint", "Tambdi Surla temple framed by forest"],
        medium: ["Walking sequences: set the camera down, walk in, walk out", "A guide pointing out tracks or plants (ask)", "You sitting still by water"],
        close: ["Carved basalt at Tambdi Surla", "Water over rock", "Leaves, insects, light"],
        audio: ["Dawn chorus, 60s", "Waterfall from far, middle and near", "Forest at night", "Temple bells, if present and appropriate"],
        broll: ["The road climbing into the hills", "Jeep track or railway near Dudhsagar", "Footsteps on leaf litter"],
        ptc: ["What does the wilderness show me when I slow down?", "Sacredness of nature, quietly, near the temple"],
        consent: "Check camera rules at the sanctuary and the temple. Don't film worshippers without asking." } },
    { id: "c3", n: 3, name: "Rest & Integration", area: "South Goa · Patnem", from: "2027-01-16", last: "2027-01-22", nights: 6, color: "#2f6f9f", place: "patnem",
      intention: "Rest, reflection, integration and being.",
      experiences: ["Patnem, Palolem and Agonda", "Cola Beach and lagoon", "Galgibaga", "Swimming and kayaking", "Natural movement and yoga", "Reading and journalling", "Sunset walks and relaxed cafés", "Optional Netravali day", "Documentary closing reflections", "Three unstructured final days"],
      prompts: ["What has this journey taught me?", "What do I want to bring home?", "What am I ready to leave behind?", "What does a meaningful life look like to me now?", "How can I carry this way of being into my everyday life?"],
      tasks: /south goa|patnem|netravali|onward travel|closing reflection/i,
      film: {
        role: "Rest and integration. The film slows to a breath: fewer shots, longer holds, more silence. The closing reflections live here.",
        focus: ["Slow mornings", "Beach walks", "Reading and journalling", "Hammock scenes", "Ocean soundscapes", "Sunsets", "Closing reflections", "Quiet moments without narration"],
        wide: ["Patnem bay at first light", "A sunset locked off for a full minute", "Cola lagoon meeting the sea"],
        medium: ["Slow morning: coffee, book, journal", "A hammock, held for a minute", "Walking away along the beach"],
        close: ["Pen on a journal page", "Feet in the surf, ending the road motif", "Hands in sand"],
        audio: ["Ocean, 2–3 minutes with nobody talking", "The sea at night", "Room tone of your last room"],
        broll: ["Footprints washing away", "A kayak paddle in water", "Palms in wind"],
        ptc: ["What has this journey taught me?", "What am I ready to leave behind?", "Closing reflections, only if it feels right"],
        consent: "No obligation to film. Some days the camera stays in the bag." } },
  ];

  const places = {
    arambol: { name: "Arambol (North Goa)", color: "#c0623b", notes: "Chapter 1: Connection & Celebration. Happy Panda Hostel 6–10 Jan, then Namahstay 10–14 Jan (both booked). Earlier research list (not confirmed): Shunya Wellness, Rewoga Retreat, Eden of Zen." },
    mollem: { name: "Mollem / Kulem (Eastern Goa)", region: "Goa", color: "#3f7a4a", lat: 15.385, lng: 74.225, notes: "Chapter 2: Wilderness & Discovery. Stay not booked: ideally a forest lodge, ecological farm or traditional homestay." },
    patnem: { name: "Patnem (South Goa)", region: "Goa", color: "#2f6f9f", lat: 15.0058, lng: 74.0327, notes: "Chapter 3: Rest & Integration. Stay not booked: Patnem preferred, Agonda or Palolem as alternatives." },
  };

  const stays = [
    { key: /happy panda/i, name: "Happy Panda Hostel", place: "arambol", checkIn: "2027-01-06", checkOut: "2027-01-10", status: "booked", notes: "Chapter 1. Check-in 6 Jan, check-out 10 Jan." },
    { key: /namah/i, name: "Namahstay", place: "arambol", checkIn: "2027-01-10", checkOut: "2027-01-14", status: "booked", notes: "Chapter 1. Check-in 10 Jan, check-out 14 Jan." },
    { key: /mollem|kulem/i, name: "Mollem / Kulem stay", place: "mollem", checkIn: "2027-01-14", checkOut: "2027-01-16", status: "tobook", notes: "Chapter 2. Ideally a forest lodge, ecological farm or traditional homestay." },
    { key: /patnem|south goa/i, name: "South Goa stay (Patnem)", place: "patnem", checkIn: "2027-01-16", checkOut: "2027-01-22", status: "tobook", notes: "Chapter 3. Patnem preferred; Agonda or Palolem as alternatives. Somewhere peaceful with gentle social connection." },
  ];

  const O = x => ({ status: "optional", ...x }), P = x => ({ status: "proposed", ...x }), V = "Requires verification";
  const days = {
    "2027-01-06": { place: "arambol", title: "Kumarakom → Kochi → Goa",
      travel: "Ride to Kochi and return the motorbike, then travel Kochi → Goa. Flight or train TBC, not booked. Preferred airport: Manohar International (GOX), nearer Arambol. Alternative: Dabolim (GOI). If a train means arriving on 7 Jan, move this evening's plans.",
      summary: "Chapter 1 begins: Connection & Celebration. Check in at Happy Panda Hostel, settle in and meet people.",
      acts: [["", "", "Travel Kochi → Goa (flight or train TBC)", "travel", P({ label: "Afternoon", desc: "Not booked. Preferred: Manohar International Airport (GOX). Alternative: Dabolim (GOI). Leave plenty of time after returning the bike." })],
        ["", "", "Transfer to Happy Panda Hostel, Arambol", "travel", P({ label: "Evening", desc: "Airport or station transfer, not arranged yet." })],
        ["", "", "Check in: Happy Panda Hostel", "admin", { label: "Evening", desc: "Booked. Check-in 6 Jan, check-out 10 Jan.", loc: "Arambol" }],
        ["", "", "Settle in and meet fellow travellers", "social", { label: "Late evening" }],
        ["", "", "Evening hostel activities", "social", O({ label: "Late evening" })]] },
    "2027-01-07": { place: "arambol", title: "Birthday in Arambol",
      summary: "Suggestions, not confirmed events. The priority is meeting people and celebrating with others; drop anything that gets in the way of that.",
      acts: [["08:00", "", "Beach walk, swim and natural movement", "water", O({ loc: "Arambol beach" })], ["09:00", "", "Yoga or movement workshop", "wellness", O({ desc: "See what's on that morning." })],
        ["10:30", "", "Birthday breakfast", "food", O()], ["12:00", "", "Arambol Sweet Water Lake", "nature", O({ desc: "At the north end of the beach, round the headland.", loc: "Arambol" })],
        ["14:00", "", "Local cafés and markets", "culture", O()], ["16:00", "", "Free time or spontaneous adventure", "rest", O()],
        ["17:30", "", "Sunset drum circle", "social", O({ loc: "Arambol beach" })], ["19:30", "", "Birthday dinner with fellow travellers", "food", O()],
        ["21:00", "", "Live music, ecstatic dance or hostel gathering", "social", O()]] },
    "2027-01-08": { place: "arambol", title: "Mandrem and Ashwem", summary: "A slow beach day. Everything optional, with plenty of free time.",
      acts: [["", "", "Morning swim or yoga", "wellness", O({ label: "Morning" })], ["", "", "Mandrem and Ashwem beaches", "nature", O({ label: "Late morning", desc: "Quieter beaches just south of Arambol.", loc: "Mandrem / Ashwem" })],
        ["", "", "Free time", "rest", { label: "Afternoon" }], ["", "", "Sunset drum circle", "social", O({ label: "Sunset", loc: "Arambol beach" })],
        ["", "", "Live music or handpan", "social", O({ label: "Evening", desc: "Check what's on locally." })]] },
    "2027-01-09": { place: "arambol", title: "Museum of Goa", summary: "A culture day of its own. Check opening hours first; if it's closed, move it to another day.",
      acts: [["", "", "Museum of Goa (MOG)", "culture", P({ label: "Day", desc: "Contemporary art museum. Opening hours, tickets and the route from Arambol still to check.", loc: "Pilerne" })],
        ["", "", "Free time", "rest", { label: "Afternoon" }], ["", "", "Ecstatic dance", "wellness", O({ label: "Evening", desc: "Look for a session in local listings." })]] },
    "2027-01-10": { place: "arambol", title: "Move to Namahstay", travel: "Short move within Arambol: Happy Panda Hostel → Namahstay.",
      summary: "Check out of Happy Panda Hostel and into Namahstay (both booked). Leave time to settle.",
      acts: [["", "", "Check out: Happy Panda Hostel", "admin", { label: "Morning" }], ["", "", "Move to Namahstay", "travel", { label: "Late morning", desc: "Within Arambol." }],
        ["", "", "Check in: Namahstay", "admin", { label: "Afternoon", desc: "Booked. Check-in 10 Jan, check-out 14 Jan.", loc: "Arambol" }], ["", "", "Settle in", "rest", { label: "Afternoon" }],
        ["", "", "Sunset on Arambol beach", "nature", O({ label: "Sunset" })]] },
    "2027-01-11": { place: "arambol", title: "Old Goa and Fontainhas",
      summary: "One cultural day: Christianity, mysticism, colonial history and faith, and how spiritual traditions relate here. Check opening times; cover shoulders and knees in churches.",
      travel: "Day trip from Arambol to Old Goa and Panaji and back. Scooter or taxi TBC.",
      permit: "Check whether filming is allowed inside each church. Never film during services.",
      acts: [["", "", "Travel to Old Goa", "travel", P({ label: "Morning", desc: "Scooter or taxi, not arranged." })], ["", "", "Basilica of Bom Jesus", "culture", { label: "Morning", loc: "Old Goa" }],
        ["", "", "Sé Cathedral", "culture", { label: "Late morning", loc: "Old Goa" }], ["", "", "Ruins of St Augustine", "culture", { label: "Late morning", loc: "Old Goa" }],
        ["", "", "Chapel of Our Lady of the Mount", "culture", { label: "Midday", loc: "Old Goa", desc: "Hilltop chapel with views over Old Goa." }], ["", "", "Lunch", "food", { label: "Midday" }],
        ["", "", "Fontainhas, Panaji: walk, cafés and galleries", "culture", { label: "Afternoon", loc: "Panaji" }], ["", "", "Return to Arambol", "travel", P({ label: "Evening" })]] },
    "2027-01-12": { place: "arambol", title: "Saraya and community living", summary: "Ecology, art and different ways of living together.",
      acts: [["", "", "Saraya ecological living and art project", "culture", P({ label: "Day", desc: "Check visiting arrangements and opening times first.", loc: "Sangolda" })],
        ["", "", "Permaculture or intentional community visit", "nature", O({ label: "Afternoon", desc: "Add places to the Goa wishlist as you find them." })],
        ["", "", "Community meal or gathering", "social", O({ label: "Evening" })]] },
    "2027-01-13": { place: "arambol", title: "Movement, music and Morjim", summary: "A flexible day: join what calls, skip the rest. Last night in North Goa.",
      acts: [["", "", "Yoga or breathwork", "wellness", O({ label: "Morning" })], ["", "", "Morjim beach", "nature", O({ label: "Late morning", loc: "Morjim" })],
        ["", "", "Contact improvisation", "wellness", O({ label: "Afternoon", desc: "Look for a jam or class in local listings." })],
        ["", "", "Alternative healing or spiritual practice", "wellness", O({ label: "Afternoon", desc: "Go as a curious participant; ask about training and approach." })],
        ["", "", "Sunset drum circle", "social", O({ label: "Sunset" })], ["", "", "Community meal or gathering", "social", O({ label: "Evening" })],
        ["", "", "Pack for the forest", "admin", { label: "Late evening" }]] },
    "2027-01-14": { place: "mollem", title: "Arambol → Mollem / Kulem",
      travel: "From the coast to the forested east of Goa. Transport (scooter, taxi or bus) and journey time: requires verification. Accommodation not booked yet.",
      summary: "Chapter 2 begins: Wilderness & Discovery. Arrive, settle, listen to the forest. Keep it light.",
      permit: `${V}: transport, temple access and waterfall access.`,
      acts: [["", "", "Check out: Namahstay", "admin", { label: "Morning" }], ["", "", "Travel Arambol → Mollem / Kulem", "travel", P({ label: "Morning", desc: `${V}: transport and journey time.` })],
        ["", "", "Check in: Mollem / Kulem stay", "admin", P({ label: "Afternoon", desc: "Not booked. Preference: forest lodge, ecological farm or traditional homestay." })],
        ["", "", "Tambdi Surla Mahadev Temple", "culture", O({ label: "Afternoon", desc: `If arrival time allows; otherwise tomorrow afternoon. ${V}: access and timings.`, loc: "Tambdi Surla" })],
        ["", "", "Tambdi Surla Waterfall", "nature", O({ label: "Afternoon", desc: `Near the temple. ${V}: access, and whether there's water in January.` })],
        ["", "", "Forest sounds and an early night", "rest", { label: "Evening" }]] },
    "2027-01-15": { place: "mollem", title: "Dudhsagar and the forest", summary: "One big outing, then rest. Don't add more.",
      permit: `${V}: Dudhsagar access (regulated, usually by permitted jeep from Kulem), trekking permissions, guide requirements and swimming rules.`,
      acts: [["", "", "Dawn forest walk or wildlife observation", "nature", O({ label: "Morning", desc: `Bhagwan Mahavir Wildlife Sanctuary. ${V}: guide requirement and permitted routes.`, loc: "Bhagwan Mahavir Wildlife Sanctuary" })],
        ["", "", "Dudhsagar Falls", "nature", P({ label: "Late morning", desc: `${V}: access, transport from Kulem, opening times and whether swimming is allowed.`, loc: "Dudhsagar" })],
        ["", "", "Rest and journalling", "rest", { label: "Afternoon" }],
        ["", "", "Short guided forest trek", "nature", O({ label: "Afternoon", desc: `With a guide if one is required. ${V}.` })],
        ["", "", "Evening by the forest: sounds and reflection", "rest", { label: "Evening" }]] },
    "2027-01-16": { place: "patnem", title: "Mollem → Patnem",
      travel: "Forest to coast: Mollem / Kulem → Patnem, South Goa. Transport and journey time: requires verification. South Goa stay not booked yet.",
      summary: "Chapter 3 begins: Rest & Integration.",
      acts: [["", "", "Birdsong at dawn", "nature", O({ label: "Morning" })], ["", "", "Check out: Mollem / Kulem stay", "admin", { label: "Morning" }],
        ["", "", "Travel Mollem → Patnem", "travel", P({ label: "Late morning", desc: `${V}: transport and journey time.` })],
        ["", "", "Check in: South Goa stay (Patnem)", "admin", P({ label: "Afternoon", desc: "Not booked. Patnem preferred; Agonda or Palolem as alternatives." })],
        ["", "", "Sunset walk on Patnem beach", "nature", O({ label: "Sunset" })]] },
    "2027-01-17": { place: "patnem", title: "Patnem and Palolem", summary: "Slow. Swim, read, walk.",
      acts: [["", "", "Slow morning, swim and natural movement", "water", O({ label: "Morning" })], ["", "", "Kayaking", "water", O({ label: "Late morning", desc: "Check sea conditions; hire locally.", loc: "Palolem" })],
        ["", "", "Reading and journalling", "rest", { label: "Afternoon" }], ["", "", "Sunset walk to Palolem", "nature", O({ label: "Sunset" })]] },
    "2027-01-18": { place: "patnem", title: "Optional Netravali day",
      summary: "Optional. If it feels like too much, stay by the sea. One waterfall, not both: Mainapi is the main option, Savari the alternative.",
      travel: "Day trip inland from Patnem. Transport TBC.",
      permit: `${V}: Netravali trekking access, guide requirement, opening times, waterfall access and transport.`,
      acts: [["", "", "Travel to Netravali", "travel", P({ label: "Morning" })],
        ["", "", "Mainapi Waterfall (guided trek)", "nature", P({ label: "Morning", desc: `${V}: guide, permits and trail access.`, loc: "Netravali Wildlife Sanctuary" })],
        ["", "", "Savari Waterfall (alternative, not both)", "nature", O({ label: "Late morning", desc: `Instead of Mainapi if it's easier to reach. ${V}.` })],
        ["", "", "Bubbling Lake and Gopinath Temple", "culture", O({ label: "Afternoon", loc: "Netravali" })], ["", "", "Return to Patnem", "travel", P({ label: "Evening" })]] },
    "2027-01-19": { place: "patnem", title: "Cola, Agonda and Galgibaga", summary: "Optional beach exploring. Choose one or two, not all.",
      acts: [["", "", "Cola Beach and lagoon", "water", O({ label: "Morning", desc: `${V}: road access and transport.`, loc: "Cola" })], ["", "", "Agonda", "nature", O({ label: "Afternoon", loc: "Agonda" })],
        ["", "", "Galgibaga beach", "nature", O({ label: "Afternoon", desc: "Protected turtle-nesting beach; keep clear of marked nests.", loc: "Galgibaga" })],
        ["", "", "Sunset and a relaxed café", "rest", O({ label: "Sunset" })]] },
    "2027-01-20": { place: "patnem", title: "Unstructured", summary: "Deliberately unplanned: rest, reflection, integration, the beach. No obligation to film.",
      acts: [["", "", "Free time", "rest", { label: "All day" }]] },
    "2027-01-21": { place: "patnem", title: "Unstructured", summary: "Deliberately unplanned. Start preparing for home, gently. No obligation to film.",
      acts: [["", "", "Free time", "rest", { label: "All day" }], ["", "", "Documentary closing reflections", "filming", O({ label: "Sunset", desc: "Only if it feels right." })]] },
    "2027-01-22": { place: "patnem", title: "Leaving Goa", travel: "Planned departure from Goa. Transport TBC, not booked.", summary: "No rushing. Return home on 23 Jan.",
      acts: [["", "", "Slow last morning by the sea", "rest", { label: "Morning" }], ["", "", "Check out: South Goa stay", "admin", { label: "Late morning" }],
        ["", "", "Depart Goa (transport TBC)", "travel", P({ label: "Flight dependent", desc: "Not booked. Confirm onward travel." })]] },
  };
  // Seeded activities from the earlier Goa plan that this replaces (only removed if untouched).
  const keep06 = ["Breakfast and check out", "Ride towards Kochi", "Return motorbike and complete inspection", "Lunch"];
  const keep22 = ["Check in, relax and prepare for the international flight"];

  // [new title, category, place, priority, trip date, description, old seeded title, mark done]
  const tasks = [
    ["Book Happy Panda Hostel", "accommodation", "arambol", "high", "2027-01-06", "Arambol, 6–10 Jan.", "Book Agonda accommodation, 6–11 Jan", true],
    ["Book Namahstay", "accommodation", "arambol", "high", "2027-01-10", "Arambol, 10–14 Jan.", "Book Arambol / Mandrem accommodation, 11–22 Jan", true],
    ["Confirm Kochi to Goa transport", "flights", "kochi", "high", "2027-01-06", "Flight or train. Preferred airport: Manohar International (GOX); alternative Dabolim (GOI). Leave enough time after returning the bike.", "Find a practical Kochi → Goa evening flight for 6 Jan"],
    ["Arrange airport or train station transfer", "flights", "arambol", "medium", "2027-01-06", "To Happy Panda Hostel, Arambol.", "Arrange airport transfers; check Dabolim (GOI) or Mopa (GOX)"],
    ["Arrange scooter hire", "flights", "arambol", "medium", "2027-01-07", "Check licence and helmet requirements."],
    ["Research January events and workshops", "activities", "arambol", "medium", "", "Ecstatic dance, contact improvisation, drum circles, live music, yoga and breathwork. Add finds to the Goa wishlist.", "Research alternative community events in Goa"],
    ["Research alternative communities", "activities", "arambol", "low", "", "Permaculture, intentional communities, Saraya. Earlier list (not confirmed): Shunya Wellness, Rewoga Retreat, Eden of Zen."],
    ["Check Museum of Goa opening hours", "activities", "arambol", "medium", "2027-01-09", "Move the museum day if it's closed."],
    ["Plan Old Goa cultural day", "activities", "arambol", "medium", "2027-01-11", "Opening times, transport, dress code and filming rules."],
    ["Book Mollem accommodation", "accommodation", "mollem", "high", "2027-01-14", "14–16 Jan. Forest lodge, ecological farm or traditional homestay."],
    ["Check Dudhsagar Falls access", "activities", "mollem", "high", "2027-01-15", "Access, jeeps from Kulem, opening times, swimming rules."],
    ["Arrange forest guides if required", "activities", "mollem", "medium", "2027-01-14", "Bhagwan Mahavir Wildlife Sanctuary treks and wildlife observation."],
    ["Book South Goa accommodation", "accommodation", "patnem", "high", "2027-01-16", "16–22 Jan. Patnem preferred; Agonda or Palolem as alternatives."],
    ["Check Netravali trekking access", "activities", "patnem", "medium", "2027-01-18", "Mainapi and Savari waterfalls: guides, permits, timings, transport."],
    ["Confirm onward travel from Goa", "flights", "patnem", "high", "2027-01-22", "Planned departure 22 Jan; home on 23 Jan.", "Book Goa → Kochi flight for 22 Jan"],
    ["Complete documentary closing reflections", "documentary", "patnem", "medium", "2027-01-21", "Optional and unhurried."],
  ];
  const dropTasks = ["Investigate the 7 Jan fallback flight"];

  // [name, location, category, chapter, priority, booking, activity title it's on]
  const wish = [
    ["Arambol Sweet Water Lake", "Arambol", "nature", "c1", "medium", "", "Arambol Sweet Water Lake"],
    ["Mandrem and Ashwem beaches", "Mandrem / Ashwem", "place", "c1", "medium", "", "Mandrem and Ashwem beaches"],
    ["Morjim beach", "Morjim", "place", "c1", "low", "", "Morjim beach"],
    ["Museum of Goa", "Pilerne", "culture", "c1", "high", "Check opening hours and tickets.", "Museum of Goa"],
    ["Saraya ecological living and art project", "Sangolda", "community", "c1", "high", "Check visiting arrangements.", "Saraya"],
    ["Old Goa and Fontainhas", "Old Goa / Panaji", "culture", "c1", "high", "Check opening times and filming rules.", "Basilica of Bom Jesus"],
    ["Ecstatic dance", "North Goa", "workshop", "c1", "medium", "Find January sessions.", "Ecstatic dance"],
    ["Contact improvisation", "North Goa", "workshop", "c1", "medium", "Find a jam or class.", "Contact improvisation"],
    ["Sunset drum circle", "Arambol beach", "event", "c1", "high", "", "Sunset drum circle"],
    ["Live music and handpan", "North Goa", "event", "c1", "medium", "", "Live music or handpan"],
    ["Yoga and breathwork", "North Goa", "wellness", "c1", "medium", "", "Yoga or breathwork"],
    ["Permaculture and intentional communities", "North Goa", "community", "c1", "medium", "Research places that welcome visitors.", "Permaculture"],
    ["Alternative healing and spiritual practices", "North Goa", "wellness", "c1", "low", "", "Alternative healing"],
    ["Community meals and gatherings", "North Goa", "event", "c1", "medium", "", "Community meal"],
    ["Shunya Wellness", "", "wellness", "c1", "low", "From your earlier research list; not confirmed.", ""],
    ["Rewoga Retreat", "", "wellness", "c1", "low", "From your earlier research list; not confirmed.", ""],
    ["Eden of Zen", "", "wellness", "c1", "low", "From your earlier research list; not confirmed.", ""],
    ["Dudhsagar Falls", "Kulem", "nature", "c2", "high", "Requires verification: access, jeeps, permits.", "Dudhsagar Falls"],
    ["Tambdi Surla Mahadev Temple", "Tambdi Surla", "culture", "c2", "high", "Requires verification: access and timings.", "Tambdi Surla Mahadev Temple"],
    ["Tambdi Surla Waterfall", "Tambdi Surla", "nature", "c2", "low", "Requires verification.", "Tambdi Surla Waterfall"],
    ["Bhagwan Mahavir Wildlife Sanctuary", "Mollem", "nature", "c2", "high", "Requires verification: guides and permitted routes.", "Dawn forest walk"],
    ["Guided forest trekking", "Mollem", "experience", "c2", "medium", "Requires verification: guide requirements.", "Short guided forest trek"],
    ["Patnem and Palolem", "Patnem / Palolem", "place", "c3", "medium", "", "Sunset walk to Palolem"],
    ["Kayaking", "Palolem", "experience", "c3", "low", "Hire locally; check sea conditions.", "Kayaking"],
    ["Cola Beach and lagoon", "Cola", "place", "c3", "medium", "Requires verification: road access.", "Cola Beach"],
    ["Agonda", "Agonda", "place", "c3", "low", "", "Agonda"],
    ["Galgibaga", "Galgibaga", "place", "c3", "low", "", "Galgibaga"],
    ["Mainapi Waterfall", "Netravali", "nature", "c3", "medium", "Requires verification: guide and permits.", "Mainapi"],
    ["Savari Waterfall", "Netravali", "nature", "c3", "low", "Alternative to Mainapi. Requires verification.", "Savari"],
    ["Bubbling Lake and Gopinath Temple", "Netravali", "culture", "c3", "low", "", "Bubbling Lake"],
  ];
  return { chapters, places, stays, days, keep06, keep22, tasks, dropTasks, wish };
})();
const WISH_CATS = { place: "Place", nature: "Nature", culture: "Culture & heritage", community: "Community", workshop: "Workshop", wellness: "Wellness & healing", cafe: "Café", event: "Event", experience: "Experience" };
const WISH_STATUS = { idea: "Idea", research: "To research", planned: "On a day", booked: "Booked", done: "Done", skip: "Not this time" };
const WISH_ACT = { place: "nature", nature: "nature", culture: "culture", community: "social", workshop: "wellness", wellness: "wellness", cafe: "food", event: "social", experience: "nature" };
TASK_CATS.flights = "Flights & transfers";
LABEL_TIME.midday = "12:30";

/* ---------- Filming plan for the three chapters (replaces the earlier Agonda-then-Arambol plan) ---------- */
(() => {
  const S = window.FILM_SEED, G = d => "2027-01-" + String(d).padStart(2, "0"), goaDate = d => d >= G(7) && d <= G(21);
  const ch9 = S.hypothesis.find(c => c.n === 9);
  Object.assign(ch9, { title: "Connection & Celebration / North Goa", sub: "Community, music, a birthday, faith", q: "Where do I genuinely belong?" });
  const at = S.hypothesis.indexOf(ch9) + 1;
  S.hypothesis.splice(at, 0, { n: 11, title: "Wilderness & Discovery / Eastern Goa", sub: "Forest, water, ancient stone", q: "What does the wilderness reveal when I slow down?" },
    { n: 12, title: "Rest & Integration / South Goa", sub: "Slowness, sea, closing reflections", q: "What has this journey taught me?" });
  Object.assign(S.chapterByPlace, { arambol: 9, mollem: 11, patnem: 12 });
  S.chapterByDate["2027-01-22"] = 12;

  const guide = (o, reflect, edit) => ({ ...o, reflect, edit });
  S.guides.arambol = guide({ chapter: 9, priority: "High (community chapter)", hours: "Up to 1–2 hrs on community days; none on others", short: "Connection and celebration",
    theme: "Connection, community, celebration, creativity and curiosity.",
    overview: "Eight nights in Arambol: two hostels, a birthday, beaches, music, movement, art, alternative communities and one day in Old Goa.",
    significance: "The film opens out from solo travel into community. The international traveller scene is not the same as Goan life; showing both, and Goa's older faiths, matters.",
    themes: ["Belonging between strangers", "Receiving rather than facilitating", "Movement, music and ritual", "Healing as a marketplace", "Christianity, colonial history and other traditions", "Local Goan vs traveller community"],
    visuals: ["Beach and headland", "Drums and hands at sunset", "Shared meals (with consent)", "Old Goa churches and Fontainhas colour", "Fishing boats and Goan life"],
    sound: ["Drums at sunset (60s)", "Waves under hostel chatter", "Church bells or a quiet nave (where allowed)", "Café ambience"],
    solo: ["Ask organisers first; film consenting people only; wide shots where faces aren't identifiable.", "Plan 2–3 filming days and leave the rest unfilmed.", "On your birthday, film a little and then be in it."],
    encounters: [
      { who: "Facilitator or musician", before: "Take part first without filming; ask afterwards.", during: "Seated in their space; external mic.", after: "Their hands, their instrument, the space empty.",
        qs: ["What drew you to this work?", "What do people come here looking for?", "Can belonging happen between strangers?", "What's the difference between healing and feeling good?"] },
      { who: "Goan local: café owner, fisher, guide in Old Goa", before: "Film their place and work.", during: "On their terms.", after: "Boats, kitchens, streets.",
        qs: ["How has this place changed?", "What do visitors bring, and what do they take?", "What would you want outsiders to understand?"] },
      { who: "Fellow traveller at the hostel", before: "A conversation first.", during: "A walk-and-talk on the beach.", after: "Their daily rhythm.",
        qs: ["Why are you here?", "Where do you feel you belong?", "What are you looking for?"] },
    ] }, { qs: GOA.chapters[0].prompts, ptc: "On your birthday morning: 'Another year. And I'm spending it with people I met yesterday…'", deep: "Do we need nature to heal, or each other?",
    wp: "What happens when I receive rather than facilitate?", challenge: "Am I watching this scene from a professional distance instead of taking part?", now: "Who you meet, how it feels.", later: "Judgements about spiritual tourism: hold them lightly." },
    { open: "Drums under black, then the wide beach.", dev: "Arrival → birthday → workshops → Old Goa → community.", centre: "A moment of real connection, yours or one you witness.", end: "Packing for the forest.", trans: "Coast to forest: the road climbs." });
  S.guides.mollem = guide({ chapter: 11, priority: "Medium (two days)", hours: "1–2 hrs, mostly early", short: "Wilderness and discovery",
    theme: "Adventure, wilderness, discovery, nature connection and spirituality.",
    overview: "Two nights in Goa's forested east, in the Western Ghats: Dudhsagar, the Tambdi Surla temple, Bhagwan Mahavir Wildlife Sanctuary.",
    significance: "After the most social chapter, the quietest. Wilderness and the sacred side by side, in an old temple that survived by being hidden in forest.",
    themes: ["Slowing down to notice", "Sacredness of nature", "Spirituality, place and healing"],
    visuals: ["Forest canopy", "Dudhsagar wide", "Temple in the trees", "Walking sequences", "Water over rock"],
    sound: ["Dawn chorus (60s)", "Waterfall far, middle and near", "Forest at night (3 min)"],
    solo: ["Set the camera down, walk in, walk out.", "Stay with your guide; film at stops only.", "Check camera rules at the sanctuary and temple."],
    encounters: [{ who: "Forest guide or host", before: "Walk first, ask later.", during: "Short, by the trail.", after: "What they point at.", qs: ["What does this forest mean to you?", "What's changed here?", "What should visitors understand?"] }] },
    { qs: GOA.chapters[1].prompts, ptc: "By the water: 'Two days ago I was in a drum circle. Now there's nothing but this…'", deep: "Is nature sacred, or do we make it so?",
      wp: "What does this forest do that my sessions at home try to do?", challenge: "Am I looking for an experience instead of having one?", now: "The senses.", later: "Meaning: wait for the south." },
    { open: "Dawn chorus under black.", dev: "Road → forest → temple → water.", centre: "Stillness at the falls or by the temple.", end: "Night forest.", trans: "Forest to sea." });
  S.guides.patnem = guide({ chapter: 12, priority: "Low (rest)", hours: "Under 1 hr a day; some days none", short: "Rest and integration",
    theme: "Rest, reflection, integration and being.",
    overview: "Six nights on a quiet South Goa beach. Swimming, kayaking, reading, journalling, sunsets, an optional Netravali day, then three unstructured days.",
    significance: "The film breathes and the closing reflections are recorded. Integration matters as much as the experience.",
    themes: ["Integration", "Rest without guilt", "What to bring home and what to leave"],
    visuals: ["Patnem at first light", "Hammock", "Journal pages", "Feet in surf", "Sunsets locked off"],
    sound: ["Ocean (3 min)", "Night sea", "Last room tone"],
    solo: ["Mostly static shots; put the camera down.", "No obligation to film."],
    encounters: [{ who: "Whoever you happen to sit beside", before: "Don't plan it.", during: "If something meaningful comes up, ask whether you can record a short version.", after: "Their place.", qs: ["What brought you here?", "What does rest mean to you?", "What are you taking home?"] }] },
    { qs: GOA.chapters[2].prompts, ptc: "At sunset: 'Forty days ago I asked a question…'", deep: "Do experiences change us while we have them, or afterwards?",
      wp: "Integration is the part clients skip. What am I skipping?", challenge: "Am I resting, or avoiding making sense of it?", now: "How it feels to stop.", later: "Meaning: let it come at home." },
    { open: "Feet in surf: the road ends at the sea.", dev: "Slow, static, few shots.", centre: "Closing reflections.", end: "Waves to black.", trans: "Home." });
  ["arambol", "mollem", "patnem"].forEach(k => { const g = S.guides[k]; S.places[k] = { theme: g.theme, short: g.short, chapter: g.chapter, qs: g.reflect.qs }; });
  const L = (role, look, opening, closing, seqs, people, trans) => ({ role, look, opening, closing, seqs, people, trans });
  S.locations.arambol = L("Connection and belonging, with their contradictions.", "Bodies, colour, flyers, drums, boats; then baroque stone in Old Goa.", "Drums with no picture.", "Packing for the forest.", ["Birthday", "Sunset drums", "Old Goa: faith and empire", "A community meal"], "Facilitators, musicians, fellow travellers, and Goans whose home this is.", "The road climbing inland.");
  S.locations.mollem = L("Wilderness and the sacred.", "Dense green, water, dark stone.", "Dawn chorus under black.", "Night forest.", ["Into the forest", "Water in the forest"], "Guides and hosts.", "Forest to sea.");
  S.locations.patnem = L("Rest and integration: the film breathes.", "Wide sea, soft light, few shots held long.", "Feet stopping in the surf.", "Waves to black.", ["Slow mornings", "Closing reflections"], "Whoever you sit beside.", "Leaving Goa.");
  Object.assign(S.dayStory, { "2027-01-07": { theme: "A birthday among new people: receiving rather than facilitating.", short: "Birthday", chapter: 9, qs: [GOA.chapters[0].prompts[1], GOA.chapters[0].prompts[3]] },
    "2027-01-22": { theme: "Leaving Goa, and what the journey has taught me.", short: "Leaving Goa", chapter: 12, qs: GOA.chapters[2].prompts.slice(0, 2) } });

  const DP = (time, story, q, missing) => ({ time, story, q, missing: missing || [], scenes: [] });
  const [p1, p2, p3] = GOA.chapters.map(c => c.prompts);
  Object.keys(S.dayPlans).filter(goaDate).forEach(d => delete S.dayPlans[d]);
  Object.assign(S.dayPlans, {
    [G(7)]: DP("30 min", "Celebrated by strangers: receiving, not facilitating.", p1[1], ["Birthday piece to camera (optional)", "Drums, 60s"]),
    [G(8)]: DP("30 min", "A quieter Goa.", p1[0]), [G(9)]: DP("30 min", "How artists tell Goa's story.", p1[2]),
    [G(10)]: DP("Review, don't film", "Changing base; catch up on footage.", "What do I want more of, and less of?"),
    [G(11)]: DP("1–2 hrs", "Faith, empire and how spiritual traditions meet.", "How do spiritual traditions here meet, mix or clash?", ["Bom Jesus wide", "Piece to camera at the Mount", "Fontainhas walk"]),
    [G(12)]: DP("1 hr", "Another way to live.", p1[2]), [G(13)]: DP("45 min", "Belonging, and the end of Chapter 1.", p1[0], ["Belonging piece to camera"]),
    [G(14)]: DP("1 hr", "Into the forest.", p2[0], ["Leaving the coast", "Temple wide", "Night forest, 60s"]),
    [G(15)]: DP("1–2 hrs", "Water, forest and the sacred.", p2[1], ["Dawn chorus", "Walking sequence", "Dudhsagar wide"]),
    [G(16)]: DP("30 min", "From forest to sea; Chapter 3 begins.", p2[2]), [G(17)]: DP("45 min", "Slowing down.", p3[0], ["Ocean, 3 min"]),
    [G(18)]: DP("Only if you go", "An optional forest day.", p3[1]), [G(19)]: DP("30 min", "Optional beaches.", p3[2]),
    [G(20)]: DP("None", "Unstructured. No obligation to film.", p3[3]), [G(21)]: DP("Up to 1 hr", "Closing reflections, if it feels right.", p3[4], ["Closing reflections", "Last sunset, locked off"]),
    [G(22)]: DP("15 min", "Leaving Goa.", "What am I taking home?"),
  });
  const D = (must, scene, beats, human, detail, sound, cont, cam, leave) => ({ must, scene, beats, human, detail, sound, cont, cam, leave });
  Object.keys(S.director).filter(goaDate).forEach(d => delete S.director[d]);
  S.director[G(6)].leave = "Rushing the journey to Goa";
  Object.assign(S.director, {
    [G(7)]: D(["Piece to camera: what another", "Hands on drums", "Drum circle"], "Sunset drums", ["Beach before (wide)", "People arriving (wide action, ask)", "Hands on drums (close, ask)", "Sand and feet (detail)", "Your face listening (reaction)", "Sun touching the sea (cutaway)", "Drums, 60s (sound)", "Silhouettes (outro)"], "Someone who makes you feel welcome", "A birthday detail", "Drums at sunset", "It's your birthday: film a little, then be in it.", "Insta360, Osmo for hands", "The birthday dinner"),
    [G(8)]: D(["Mandrem river"], "", [], "A conversation that drifts", "Salt drying on skin", "River mouth meeting waves", "Show a quieter Goa.", "Insta360", "Most of the day"),
    [G(9)]: D(["Museum of Goa"], "", [], "What someone else sees in a work", "A detail you liked", "Gallery room tone", "Check photo rules on arrival.", "iPhone", "The dance: be in it"),
    [G(10)]: D(["Bag on a new"], "", [], "Your new neighbours", "A new key", "The new room at night", "Film leaving and arriving.", "iPhone", "Settling in"),
    [G(11)]: D(["Bom Jesus facade", "Piece to camera at the Mount", "Fontainhas lanes"], "Old Goa: faith and empire", ["Facade (establishing)", "Visitors and pilgrims (wide, faces not identifiable)", "Interior light (if allowed)", "Candles or rosaries (only if appropriate)", "Ruined tower (cutaway)", "Bells or hush (sound)", "Your face at the Mount (reaction)", "Walking into Fontainhas (outro)"], "A pilgrim or guide, only if they start talking", "Peeling paint in Fontainhas", "Bells, or the hush inside", "Dress for churches; note filming rules.", "Insta360, iPhone inside", "Services and prayer"),
    [G(12)]: D(["Saraya: hands", "Community meal"], "", [], "Someone who chose this way of living", "Something handmade", "Work sounds", "Ask before anything.", "Osmo", "Anything staged for you"),
    [G(13)]: D(["Piece to camera: where do I", "Morjim wide"], "", [], "Who you'd miss", "Sand on a drum", "Waves and voices", "Chapter 1 ends: say where you belonged.", "Insta360", "Contact improvisation: be in it"),
    [G(14)]: D(["Leaving the coast", "Tambdi Surla temple", "Forest at night"], "Into the forest", ["Coast behind you (wide)", "Road climbing (transition)", "Temple in trees (establishing)", "Stone carvings (detail)", "You arriving, quiet (reaction)", "Forest at dusk (cutaway)", "Night sounds (sound)"], "Your host", "Carved basalt", "Forest at night", "Show coast changing to forest.", "Insta360", "The long transfer"),
    [G(15)]: D(["Dawn chorus", "Walking sequence", "Dudhsagar from"], "Water in the forest", ["Forest dawn (wide)", "You walking in (action)", "Guide stops (medium, ask)", "Leaves, tracks (detail)", "First sight of the falls (reaction)", "Railway or jeeps (cutaway)", "Falls far, middle, near (sound)", "Walking out (outro)"], "The guide noticing something you missed", "Water over rock", "Dawn chorus", "Include crowds and jeeps if they're there.", "Insta360, Osmo for details", "Swimming"),
    [G(16)]: D(["Forest to sea", "Feet in the surf"], "", [], "Your new hosts", "Sand after forest mud", "Waves at Patnem", "The last arrival of the trip.", "Insta360", "The transfer"),
    [G(17)]: D(["Patnem at first light", "Ocean, 3"], "", [], "Small talk with no purpose", "Pen on paper", "Ocean, 3 minutes", "Slow, static, few shots.", "Insta360", "Most of the day"),
    [G(18)]: D(["Mainapi falls", "Bubbling Lake"], "", [], "Your guide", "Bubbles rising", "Forest stream", "Only if you go. Don't rush.", "Insta360", "The trek itself"),
    [G(19)]: D(["Cola lagoon"], "", [], "Whoever you sit beside", "Footprints washing away", "Lagoon and sea", "Optional day.", "iPhone", "Most of it"),
    [G(20)]: D([], "", [], "Being with people without gathering material", "None needed", "None", "No obligation to film.", "None", "Everything"),
    [G(21)]: D(["Closing reflections", "Last Goa sunset"], "", [], "One goodbye that matters", "Your journal", "The sea one last time", "Back up and verify every card.", "Insta360", "Anything that feels forced"),
  });
  delete S.transitions[G(11)];
  Object.assign(S.transitions, { [G(14)]: ["The coast behind you", "Road climbing", "Forest closing in"], [G(16)]: ["Forest to sea", "First waves"] });

  // [stage, tier, title, frame, move, cam, audio, edit, kit, solo, activity, desc, safety, motif]
  const SH = {
    [G(6)]: [["C", "s", "Window light on the way to Goa", "Close-up", "Static", "iphone", "Engine or rail", "Transition to Goa", "Against the window · 1× · 25fps · 15s", "y", "Travel Kochi", "Works for plane or train.", "", "roads"],
      ["A", "s", "Night arrival in Goa: different sounds", "Sound only", "Static", "iphone", "Night ambience", "Sound bridge into Goa", "60s", "y", "Check in: Happy Panda", "", "", "listening"]],
    [G(7)]: [["A", "e", "Arambol beach: birthday morning wide", "Wide", "Static", "x4", "Waves", "Establish Chapter 1", "Sand, low · single lens · 25fps · 20s", "y", "Beach walk", "", "", "water"],
      ["E", "e", "Piece to camera: what another year means", "Piece to camera", "Static", "x4", "Clean voice", "Birthday reflection; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Birthday breakfast", "Only if you want to.", "", "faces"],
      ["D", "s", "Sweet Water Lake: fresh water beside the sea", "Wide", "Static", "x4", "Water and birds", "Place", "Headland · single lens · 25fps · 15s", "y", "Arambol Sweet Water Lake", "", "", "water"],
      ["D", "e", "Hands on drums at sunset", "Close-up", "Static", "osmo", "Drums", "Belonging", "Drum height · 25fps · 10s", "s", "Sunset drum circle", "Ask the drummer first.", "Ask before filming faces.", "hands"],
      ["A", "e", "Drum circle, 60s of sound", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Sunset drum circle", "", "", "listening"],
      ["D", "c", "Birthday dinner: the table, not the faces", "Medium", "Static", "iphone", "Table chatter", "Being celebrated", "Table height · 1× · 25fps · 15s", "h", "Birthday dinner", "Ask the table first, then put the phone away.", "", "hands"]],
    [G(8)]: [["A", "s", "Mandrem river mouth wide", "Wide", "Static", "x4", "Waves and river", "Place", "Low · single lens · 25fps · 15s", "y", "Mandrem", "", "", "water"],
      ["D", "s", "Live music or handpan (with permission)", "Medium", "Static", "osmo", "Music", "Music and connection", "Seated · 25fps · 30s", "s", "Live music", "Ask the musician first.", "", "listening"]],
    [G(9)]: [["D", "s", "Museum of Goa: you looking at one work", "Medium", "Static", "iphone", "Room tone", "Art telling Goa's story", "Eye level · 1× · 25fps · 15s", "h", "Museum of Goa", "Check the museum's photography rules.", "Don't film artworks where it isn't allowed.", "faces"],
      ["D", "c", "Ecstatic dance: feet only", "Close-up", "Static", "osmo", "Music (if permitted)", "Movement", "Floor · 25fps · 10s", "s", "Ecstatic dance", "Most dances are camera-free. Ask the organiser; if in doubt, film nothing.", "Never film dancers without permission.", "feet"]],
    [G(10)]: [["C", "e", "Bag on a new floor", "Close-up", "Static", "iphone", "Room tone", "Continuity: moving base", "Floor · 1× · 25fps · 8s", "y", "Check in: Namahstay", "", "", "roads"]],
    [G(11)]: [["A", "e", "Bom Jesus facade wide", "Wide", "Static", "x4", "Square ambience", "Establish Old Goa", "Low · single lens · 25fps · 15s", "y", "Basilica of Bom Jesus", "", "", "doorways"],
      ["D", "e", "Light inside the Sé (if allowed)", "Wide", "Static", "iphone", "Interior hush", "Faith and scale", "Seated · 0.5× · 25fps · 15s", "y", "Sé Cathedral", "Check whether filming is allowed inside; never during services.", "", "light"],
      ["D", "s", "St Augustine tower against the sky", "Wide", "Static", "x4", "Wind", "Impermanence", "Ground · single lens · 25fps · 15s", "y", "Ruins of St Augustine", "", "", "solitude"],
      ["E", "e", "Piece to camera at the Mount: faith, power, history", "Piece to camera", "Static", "x4", "Clean voice", "Chapter 1 inquiry; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Chapel of Our Lady of the Mount", "", "", "faces"],
      ["D", "s", "Fontainhas lanes: you walking through colour", "Wide", "Static", "osmo", "Street", "Heritage and tourism", "Lane corner · 25fps · 15s", "s", "Fontainhas", "Set the camera down, walk through.", "Don't film residents or homes without asking.", "paths"],
      ["A", "s", "Church bells or a quiet nave, 60s", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Basilica of Bom Jesus", "Only where recording is allowed.", "", "listening"]],
    [G(12)]: [["D", "s", "Saraya: hands making something (ask)", "Close-up", "Static", "osmo", "Work sound", "Art and ecology", "Hand height · 25fps · 10s", "h", "Saraya", "Ask first.", "", "hands"],
      ["D", "s", "Community meal: food passing between hands", "Close-up", "Static", "iphone", "Chatter", "Belonging", "Table · 1× · 25fps · 10s", "h", "Community meal", "Ask the table first.", "", "food"]],
    [G(13)]: [["A", "s", "Morjim wide", "Wide", "Static", "x4", "Waves", "Place", "Low · single lens · 25fps · 15s", "y", "Morjim", "Keep clear of marked turtle nests.", "", "water"],
      ["E", "s", "Piece to camera: where do I belong?", "Piece to camera", "Static", "x4", "Clean voice", "Chapter 1 close; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Sunset drum circle", "", "", "faces"]],
    [G(14)]: [["F", "e", "Leaving the coast: road into the hills", "Wide", "Static", "x4", "Traffic fading", "Transition to Chapter 2", "Roadside · single lens · 25fps · 15s", "s", "Travel Arambol", "Film only at stops.", "", "roads"],
      ["A", "e", "Tambdi Surla temple in its forest", "Wide", "Static", "x4", "Forest", "Establish Chapter 2", "Low · single lens · 25fps · 20s", "y", "Tambdi Surla Mahadev Temple", "Check the rules; don't film worshippers.", "", "trees"],
      ["D", "s", "Carved basalt (close)", "Close-up", "Static", "iphone", "Birds", "Old stone, sacred place", "Hand height · 2× · 25fps · 10s", "y", "Tambdi Surla Mahadev Temple", "", "", "ritual"],
      ["A", "e", "Forest at night, 60s", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Forest sounds", "", "", "listening"]],
    [G(15)]: [["A", "e", "Dawn chorus, 60s", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Dawn forest walk", "", "", "listening"],
      ["D", "e", "Walking sequence on a forest path", "Wide", "Static", "x4", "Footsteps", "Nature connection", "Path edge · single lens · 25fps · 20s", "s", "Dawn forest walk", "Set down, walk in, walk out.", "Stay with your guide.", "paths"],
      ["A", "e", "Dudhsagar from a permitted viewpoint", "Wide", "Static", "x4", "Waterfall", "The big image of Chapter 2", "Viewpoint · single lens · 25fps · 20s", "y", "Dudhsagar Falls", "", "Follow all access and swimming rules.", "water"],
      ["D", "s", "Water over rock (close)", "Close-up", "Static", "osmo", "Water, near", "Texture", "Low · 25fps · 10s", "y", "Dudhsagar Falls", "", "", "water"],
      ["E", "s", "Piece to camera: what the wilderness reveals", "Piece to camera", "Static", "x4", "Clean voice", "Chapter 2 reflection; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Evening by the forest", "", "", "faces"]],
    [G(16)]: [["F", "e", "Forest to sea: first sight of the south", "Wide", "Static", "x4", "Waves", "Transition to Chapter 3", "Low · single lens · 25fps · 15s", "s", "Sunset walk on Patnem", "", "", "water"],
      ["D", "s", "Feet in the surf at Patnem", "Close-up", "Static", "iphone", "Waves", "The road motif ends at the sea", "Low · 1× · 50fps · 10s", "s", "Sunset walk on Patnem", "", "", "feet"]],
    [G(17)]: [["A", "e", "Patnem at first light", "Wide", "Static", "x4", "Waves", "Establish Chapter 3", "Low · single lens · 25fps · 20s", "y", "Slow morning", "", "", "light"],
      ["D", "s", "Pen on a journal page", "Close-up", "Static", "iphone", "Room tone", "Integration", "Table · 1× · 25fps · 10s", "y", "Reading and journalling", "", "", "hands"],
      ["D", "c", "Kayak paddle in water", "Close-up", "Static", "x4", "Paddle", "Water with no destination", "On the kayak · single lens · 25fps · 10s", "y", "Kayaking", "Leash the camera.", "", "water"],
      ["A", "e", "Ocean, 3 minutes with nobody talking", "Sound only", "Static", "mic", "Clean 3 min", "Sound bed for the ending", "3 min", "y", "Reading and journalling", "", "", "listening"]],
    [G(18)]: [["A", "s", "Mainapi falls wide (if you go)", "Wide", "Static", "x4", "Waterfall", "Nature", "Viewpoint · single lens · 25fps · 15s", "y", "Mainapi", "Check camera rules in the sanctuary.", "Stay with your guide.", "water"],
      ["D", "s", "Bubbling Lake surface", "Close-up", "Static", "iphone", "Temple ambience", "Mystery and worship", "Edge · 2× · 25fps · 15s", "y", "Bubbling Lake", "Ask before filming at the temple.", "", "water"]],
    [G(19)]: [["A", "s", "Cola lagoon meets the sea", "Wide", "Static", "x4", "Waves and lagoon", "Place", "High ground · single lens · 25fps · 15s", "y", "Cola Beach", "", "", "water"],
      ["D", "c", "Footprints washing away", "Close-up", "Static", "iphone", "Waves", "Impermanence", "Low · 1× · 25fps · 10s", "y", "Galgibaga", "Stay clear of nests.", "", "feet"]],
    [G(20)]: [["D", "c", "Hammock, held for a minute", "Medium", "Static", "x4", "Wind and sea", "Rest", "Side on · single lens · 25fps · 60s", "s", "Free time", "Only if you feel like it.", "", "solitude"]],
    [G(21)]: [["E", "e", "Closing reflections: what this journey taught me", "Piece to camera", "Static", "x4", "Clean voice", "The ending; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 3–5 min", "s", "Documentary closing reflections", "Watch your first piece to camera before recording. Only if it feels right.", "", "faces"],
      ["F", "e", "Last Goa sunset, locked off", "Wide", "Static", "x4", "Waves", "Closing image", "Low · single lens · 25fps · 60s", "y", "Documentary closing reflections", "", "", "light"]],
    [G(22)]: [["F", "s", "Last look at the sea", "Wide", "Static", "iphone", "Waves", "Goodbye to Goa", "Eye level · 1× · 25fps · 15s", "s", "Slow last morning", "", "", "water"]],
  };
  const old06 = ["Plane window over the coast", "Night arrival in Goa: different sounds"];
  S.goaOldShots = new Set(S.shots.filter(t => goaDate(t[0]) || (t[0] === G(6) && old06.includes(t[3]))).map(t => t[0] + "|" + t[3]));
  S.shots = [...S.shots.filter(t => !S.goaOldShots.has(t[0] + "|" + t[3])), ...Object.entries(SH).flatMap(([d, l]) => l.map(x => [d, ...x]))];
  S.goaShots = SH;

  // What each stop is about.
  S.stops[G(6)] = [S.stops[G(6)][0],
    ["Travel Kochi", "Crossing from Kerala to Goa.", "Goa was Portuguese until 1961, far longer than the rest of India was British. Catholic and Hindu traditions sit side by side, and outsiders have long come here to reinvent themselves.", "You arrive as one more person looking for something. Notice what you're hoping for."],
    ["Check in: Happy Panda", "Arriving at your first Goa base.", "Hostels are temporary communities: people arrive, bond fast and leave.", "Chapter 1 is about connection. Say yes to the first invitation."]];
  Object.assign(S.stops, {
    [G(7)]: [["", "Your birthday, among new people.", "Many traditions treat a birthday as a threshold: a time to look back and forward, not only a party.", "Let yourself receive rather than facilitate."],
      ["Arambol Sweet Water Lake", "Walking to the freshwater lake.", "A freshwater lake just behind the sea at the north end of Arambol, fed by streams from the wooded hill above. Some visitors coat themselves in its clay.", "Fresh water and salt water a few metres apart."],
      ["Sunset drum circle", "Joining the sunset drumming.", "Travellers and locals have gathered on Arambol beach at sunset for decades. Anyone can join.", "Notice whether you feel inside or outside the circle."]],
    [G(8)]: [["Mandrem and Ashwem", "Beach-walking south.", "Quieter beaches between Arambol and Morjim, with a river mouth and fishing families.", "Space between the social days."]],
    [G(9)]: [["Museum of Goa", "A day with contemporary art.", "A contemporary art museum in Pilerne founded by Goan artist Subodh Kerkar, whose work often deals with the sea, history and colonialism.", "How do artists tell Goa's story, compared with how tourism tells it?"]],
    [G(10)]: [["Check in: Namahstay", "Changing base within Arambol.", "A second chapter of the same place.", "What do you want more of, and less of, for the next four days?"]],
    [G(11)]: [["", "A day about faith and history.", "From 1560 the Goa Inquisition persecuted Hindus, Muslims, Jews and new converts. Many temples were destroyed and their deities moved to areas outside Portuguese control, such as Ponda.", "How do spiritual traditions meet here: by mixing, coexisting or overpowering?"],
      ["Basilica of Bom Jesus", "Visiting the basilica.", "Part of the Churches and Convents of Goa World Heritage Site. It holds the remains of St Francis Xavier, the Jesuit missionary who died in 1552; pilgrims come from across India.", "Faith, mission and power in one building."],
      ["Sé Cathedral", "Visiting the cathedral.", "One of the largest churches in Asia, built by the Portuguese in the 16th and 17th centuries and dedicated to St Catherine.", "Look at who built it, and for whom."],
      ["Ruins of St Augustine", "Walking round the ruins.", "Only part of the tall bell tower of a once-huge Augustinian church still stands.", "Ruins make faith and empire feel temporary."],
      ["Chapel of Our Lady of the Mount", "Sitting above Old Goa.", "A small hilltop chapel with wide views over the river and the old city.", "A quiet place to sit with what you've seen."],
      ["Fontainhas", "Wandering Panaji's old quarter.", "Panaji's old Latin Quarter: narrow lanes and colourful Portuguese-style houses, now full of galleries and cafés.", "How colonial history becomes heritage, and a tourist aesthetic."]],
    [G(12)]: [["Saraya", "Visiting an art and ecological living space.", "An art and ecological living project in Sangolda, inland from the coast.", "What does a community built around art and ecology look like up close?"],
      ["Permaculture", "Looking at land-based communities.", "Permaculture and intentional communities try to live closer to the land and to each other, with very different results.", "Compare them with the farming communities you met in Kerala."]],
    [G(13)]: [["Contact improvisation", "Moving with strangers.", "A dance form that began in the US in the 1970s, built on shared weight, touch and attention.", "What does your body know about trust?"],
      ["Morjim", "Beach time further south.", "Morjim is a nesting beach for olive ridley turtles; parts are protected.", "Being a guest on someone else's beach."]],
    [G(14)]: [["Travel Arambol", "Leaving the coast for the forest.", "Eastern Goa rises into the Western Ghats, one of the world's biodiversity hotspots.", "From the most social chapter to the quietest."],
      ["Tambdi Surla Mahadev Temple", "Visiting Goa's oldest surviving temple.", "A small basalt temple to Shiva from around the 12th–13th century, from the Kadamba era. Its remote forest setting is thought to have saved it from destruction.", "A sacred building that survived by being hidden in nature."]],
    [G(15)]: [["Dawn forest walk", "Walking early in the sanctuary.", "Bhagwan Mahavir Wildlife Sanctuary is Goa's largest protected area, with Mollem National Park inside it.", "What does the forest show you when you slow down?"],
      ["Dudhsagar Falls", "Visiting the 'sea of milk'.", "A four-tiered waterfall on the Mandovi river at the Goa–Karnataka border, with a railway line crossing in front of it. Access is regulated.", "Notice the crowds as well as the water."]],
    [G(16)]: [["Travel Mollem", "From forest to sea.", "The last move of the journey before going home.", "Arrive slowly."]],
    [G(17)]: [["Kayaking", "Paddling the bay.", "Palolem's sheltered crescent bay is one of Goa's best-known beaches; Patnem next door is quieter.", "Water again, with no destination."]],
    [G(18)]: [["Mainapi", "A guided trek to a forest waterfall.", "Netravali Wildlife Sanctuary protects part of the Western Ghats in south-east Goa.", "Only go if it adds rather than tires."],
      ["Bubbling Lake", "Visiting the Bubbling Lake.", "A temple tank at the Gopinath Temple where bubbles rise from the bottom; people say they come faster when you clap.", "A natural mystery and worship side by side."]],
    [G(19)]: [["Cola Beach", "A small beach with a lagoon.", "A freshwater lagoon sits just behind the sea.", "Choose one place and stay."],
      ["Galgibaga", "A protected turtle beach.", "Olive ridley turtles nest here in winter; nests are protected and marked.", "Being a guest in someone else's nesting ground."]],
    [G(20)]: [["", "Nothing planned.", "Integration: the part of any intense experience that usually gets skipped.", "No obligation to film. Notice what comes back on its own."]],
    [G(21)]: [["", "Rest, and maybe closing reflections.", "In rites of passage, the return is where change becomes real.", "What do I want to bring home, and what am I ready to leave behind?"]],
    [G(22)]: [["", "Leaving Goa.", "The end of the third chapter.", "Say goodbye to the sea on purpose."]],
  });
})();

/* ---------- One-time upgrade of saved data ---------- */
function goaEnsure(s) {
  s.meta = s.meta || {};
  s.goa = s.goa || { wish: [], reflect: {} };
  if ((s.meta.goa || 0) >= GOA_V) return s;
  const old = (window.SEED || {}).days || {}, G = GOA, inGoa = d => d >= "2027-01-06" && d <= "2027-01-22";
  // Places
  Object.entries(G.places).forEach(([id, p]) => {
    const cur = s.places.find(x => x.id === id);
    if (cur) Object.assign(cur, { name: p.name, color: p.color, notes: cur.notes && !/Places to research/.test(cur.notes) ? cur.notes : p.notes });
    else s.places.push({ id, ...p });
  });
  // Route: Kochi → Arambol → Mollem → Patnem → Kochi
  const i = s.route.findIndex(r => ["agonda", "arambol", "mollem", "patnem"].includes(r.place));
  if (i >= 0) s.route = [...s.route.slice(0, i), { place: "arambol", mode: "flight" }, { place: "mollem", mode: "road" }, { place: "patnem", mode: "road" },
    ...s.route.slice(i).filter(r => !["agonda", "arambol", "mollem", "patnem"].includes(r.place))];
  // Stays: drop the untouched provisional ones, add or update the four Goa stays.
  const oldStays = ["Agonda accommodation", "Arambol / Mandrem accommodation"];
  s.stays = s.stays.filter(x => !(oldStays.includes(x.name) && !x.ref));
  G.stays.forEach(({ key, ...n }) => {
    const cur = s.stays.find(x => key.test(x.name));
    if (cur) Object.assign(cur, { place: n.place, checkIn: n.checkIn, checkOut: n.checkOut, status: n.status === "booked" ? "booked" : cur.status, notes: cur.notes || n.notes });
    else s.stays.push({ id: uid(), ref: "", ...n });
  });
  // Days and activities
  const goaTitles = new Set(Object.values(G.days).flatMap(d => d.acts.map(a => a[2])));
  Object.entries(G.days).forEach(([date, n]) => {
    const o = old[date] || {}, d = s.days[date] || (s.days[date] = { place: n.place, title: "", summary: "", travel: "", weather: "", notes: "", permit: "", film: { ideas: "", interviews: "", themes: "" }, journal: {} });
    const was = (k, v) => !d[k] || d[k] === (o[k] || "") || (k === "title" && d[k] === "Open day") || (k === "summary" && /^Loose rhythm/.test(d[k]));
    d.place = n.place;
    ["title", "summary", "travel", "permit"].forEach(k => { if (was(k)) d[k] = n[k] || ""; });
    d.film = d.film || { ideas: "", interviews: "", themes: "" };
    ["ideas", "interviews", "themes"].forEach(k => { if (d.film[k] && d.film[k] === ((o.film || {})[k] || "")) d.film[k] = ""; });
    if (date === "2027-01-12" && /alternative communities\?/.test(d.film.themes)) d.film.themes = "";
    const keep = date === "2027-01-06" ? G.keep06 : date === "2027-01-22" ? G.keep22 : [];
    const oldTitles = new Set((o.acts || []).map(a => a[2]).filter(t => !keep.includes(t)));
    s.activities = s.activities.filter(a => !(a.date === date && oldTitles.has(a.title) && !a.done && !a.notes));
    n.acts.forEach(([time, end, title, cat, x], k) => {
      if (s.activities.some(a => a.date === date && a.title === title)) return;
      s.activities.push({ id: uid(), date, time, end, label: (x && x.label) || "", title, cat, status: (x && x.status) || "planned", desc: (x && x.desc) || "", loc: (x && x.loc) || "", notes: "", done: false, ord: 5e5 + k, cost: "" });
    });
  });
  // To-dos
  const norm = t => t.toLowerCase().replace(/[^a-z]/g, "");
  s.tasks = s.tasks.filter(t => !(G.dropTasks.includes(t.title) && t.status !== "done" && !t.notes && !t.ref));
  G.tasks.forEach(([title, category, place, priority, tripDate, description, oldTitle, done]) => {
    let t = oldTitle && s.tasks.find(x => x.title === oldTitle);
    if (t) Object.assign(t, { title, place, tripDate, priority: t.priority === "high" ? "high" : priority, description: t.description && !/Book after the Goa flight|Near alternative community|Leave enough time for bike|Check January programmes/.test(t.description) ? t.description : description });
    else if (!(t = s.tasks.find(x => norm(x.title) === norm(title)))) s.tasks.push(t = { id: uid(), title, category, place, priority, tripDate, description, due: "", status: "todo", ref: "", link: "", notes: "" });
    if (done) t.status = "done";
  });
  // Wishlist
  if (!s.goa.wish.length) G.wish.forEach(([name, loc, cat, chapter, priority, booking, act]) => {
    const a = act && s.activities.find(x => inGoa(x.date) && x.title.startsWith(act));
    s.goa.wish.push({ id: uid(), name, loc, cat, chapter, priority, booking, notes: "", link: "", cost: "", status: a ? "planned" : booking && /research|not confirmed/i.test(booking) ? "research" : "idea", date: a ? a.date : "", actId: a ? a.id : "", created: Date.now() });
  });
  // Filming: replace untouched planned Goa shots from the earlier plan; keep anything captured, noted or added by hand.
  const f = s.film, S = FS();
  if (f) {
    const fresh = new Set(Object.entries(S.goaShots).flatMap(([d, l]) => l.map(x => d + "|" + x[2])));
    f.shots = f.shots.filter(x => !((S.goaOldShots.has(x.date + "|" + x.title) || fresh.has(x.date + "|" + x.title)) && x.status === "planned" && !x.notes && (x.ord || 0) < 1e6));
    const have = new Set(f.shots.map(x => x.date + "|" + x.title));
    Object.entries(S.goaShots).forEach(([date, l]) => l.forEach(([stage, tier, title, frame, move, cam, audio, edit, kit, solo, link, desc, safety, motif], k) => {
      if (have.has(date + "|" + title)) return;
      const a = link && s.activities.find(x => x.date === date && x.title.toLowerCase().includes(link.toLowerCase()));
      f.shots.push({ id: uid(), date, title, desc: desc || "", loc: a ? a.loc || "" : "", when: "", cam, cat: catFor(frame, move, stage), purpose: edit, pri: { e: "e", s: "n", c: "o" }[tier],
        status: "planned", notes: "", actId: a ? a.id : "", chapter: S.chapterByDate[date] || S.chapterByPlace[(s.days[date] || {}).place] || "", ord: 9e5 + k, tip: "", stage, frame, move, audio, kit, solo, safety, motif: motif || "" });
    }));
    ["arambol", "mollem", "patnem"].forEach(k => { f.placeStory[k] = JSON.parse(JSON.stringify(S.places[k])); });
    ["2027-01-07", "2027-01-22"].forEach(d => { f.dayStory[d] = JSON.parse(JSON.stringify(S.dayStory[d])); });
    const c9 = f.chapters.find(c => c.n === 9), h = n => S.hypothesis.find(c => c.n === n);
    if (c9 && /Searching for Another Way/.test(c9.title)) Object.assign(c9, { title: h(9).title, sub: h(9).sub, q: h(9).q, question: c9.question === "What are people here looking for, and am I different?" ? h(9).q : c9.question });
    [11, 12].forEach(n => { if (!f.chapters.some(c => c.n === n)) { const at = f.chapters.findIndex(c => c.n === 10); f.chapters.splice(at < 0 ? f.chapters.length : at, 0, { ...h(n), question: h(n).q }); } });
  }
  s.meta.goa = GOA_V;
  return s;
}
const goaBaseEnsure = filmEnsure;
filmEnsure = function (s) { return goaEnsure(goaBaseEnsure(s)); };

/* ---------- Helpers ---------- */
const goaCh = date => GOA.chapters.find(c => date >= c.from && date <= c.last) || null;
const goaChById = id => GOA.chapters.find(c => c.id === id);
const goaDates = c => { const out = []; for (let d = c.from; d <= c.last; d = addDays(d, 1)) out.push(d); return out; };
const goaStaysFor = c => state.stays.filter(x => x.checkIn <= c.last && x.checkOut > c.from).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
const goaNum = v => { const n = parseFloat(String(v || "").replace(/[^0-9.]/g, "")); return n > 0 ? n : 0; };
const goaFree = a => a.cat === "rest" && /free time|unstructured/i.test(a.title);
const goaTag = c => `<span class="goa-tag" style="--c:${c.color}">Ch ${c.n} · ${esc(c.name)}</span>`;
const goaActChip = a => goaFree(a) ? `<span class="chip st-free">Free time</span>` : a.status === "proposed" && (a.cat === "travel" || a.cat === "flight") ? `<span class="chip st-enquiry">Transport TBC</span>` : a.status !== "planned" ? `<span class="chip st-${a.status}">${ACT_STATUS[a.status]}</span>` : "";
function goaInOut(date) {
  const ins = state.stays.filter(x => x.checkIn === date), outs = state.stays.filter(x => x.checkOut === date);
  return [...outs.map(x => `↗ Check-out: ${esc(x.name)}`), ...ins.map(x => `↘ Check-in: ${esc(x.name)} ${statusChip(x.status)}`)];
}
function goaCosts(c) {
  const dates = new Set(goaDates(c)), r = +state.trip.inrPerGbp || 100;
  const stays = goaStaysFor(c).reduce((a, x) => a + goaNum(x.cost) * Math.max(0, diffDays(x.checkIn < c.from ? c.from : x.checkIn, x.checkOut > addDays(c.last, 1) ? addDays(c.last, 1) : x.checkOut)) / Math.max(1, diffDays(x.checkIn, x.checkOut)), 0);
  const acts = state.activities.filter(a => dates.has(a.date)).reduce((a, x) => a + goaNum(x.cost), 0);
  const wish = state.goa.wish.filter(w => w.chapter === c.id && !w.actId && w.status !== "skip" && w.status !== "done").reduce((a, x) => a + goaNum(x.cost), 0);
  const spent = dailyExpenses().filter(e => dates.has(e.date)).reduce((a, e) => a + (+e.gbp || 0), 0);
  const est = stays + acts + wish;
  return { est, estGbp: est / r, spent };
}

/* ---------- Views ---------- */
const H = t => `<h2 style="font-family:var(--display);font-size:19px">${t}</h2>`;
const goaList = (title, l) => l && l.length ? `<div><div class="eyebrow">${esc(title)}</div><ul style="margin:4px 0 0;padding-left:18px">${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
function goaFilmHtml(c) {
  const f = c.film;
  return `<div class="small" style="display:flex;flex-direction:column;gap:10px"><div><strong>Narrative role.</strong> ${esc(f.role)}</div>
    <div class="legend">${f.focus.map(x => `<span class="goa-tag" style="--c:${c.color}">${esc(x)}</span>`).join("")}</div>
    ${goaList("Wide", f.wide)}${goaList("Medium", f.medium)}${goaList("Close", f.close)}${goaList("Natural audio", f.audio)}${goaList("B-roll", f.broll)}${goaList("Optional pieces to camera", f.ptc)}
    <div class="note-box">${esc(f.consent)} Filming is an invitation, not a task list.</div></div>`;
}
function goaReflectHtml(c) {
  const a = state.goa.reflect[c.id] || [];
  return `<div style="display:flex;flex-direction:column;gap:12px"><div class="hint">Optional. Come back to these whenever you like; they save as you type and are included in "Export all reflections".</div>
    ${c.prompts.map((q, i) => `<div class="field"><label for="gq-${c.id}-${i}">${esc(q)}</label><textarea id="gq-${c.id}-${i}" data-goaq="${c.id}:${i}" rows="2">${esc(a[i] || "")}</textarea></div>`).join("")}</div>`;
}
function goaDayRows(c) {
  return goaDates(c).map(date => {
    const d = dayRec(date), acts = actsFor(date), io = goaInOut(date);
    return `<button class="goa-day" data-act="openDay" data-date="${date}">
      <div class="row" style="justify-content:space-between"><strong>${fmtDay(date)} · ${esc(d.title || "")}</strong><span class="small muted">Day ${dayNum(date)}</span></div>
      ${io.length ? `<div class="goa-io">${io.join("<br>")}</div>` : ""}
      ${d.travel ? `<div class="small" style="color:var(--sunset)">${icon("bike")} ${esc(d.travel)}</div>` : ""}
      ${acts.length ? acts.map(a => `<div class="goa-act ${a.done ? "muted" : ""}"><span class="t">${esc(a.time || a.label || "Any time")}</span><span>${esc(a.title)} ${goaActChip(a)}</span></div>`).join("") : `<div class="small muted">Nothing planned.</div>`}
    </button>`;
  }).join("");
}
function wishRow(w) {
  const c = goaChById(w.chapter);
  return `<button class="stay" data-act="goaWish" data-id="${w.id}"><span style="min-width:0"><strong>${esc(w.name)}</strong>
    <div class="small muted">${[WISH_CATS[w.cat], w.loc, w.date ? `On ${fmtShort(w.date)}` : "", goaNum(w.cost) ? inr(goaNum(w.cost)) : "", w.priority === "high" ? "High priority" : ""].filter(Boolean).map(esc).join(" · ")}</div>
    ${w.booking ? `<div class="small">${esc(w.booking)}</div>` : ""}${c ? `<div style="margin-top:4px">${goaTag(c)}</div>` : ""}</span>
    <span class="chip ${w.status === "booked" || w.status === "done" ? "st-booked" : w.status === "planned" ? "st-tobook" : "st-proposed"}">${esc(WISH_STATUS[w.status] || w.status)}</span></button>`;
}
function viewGoa() {
  ui.goa = ui.goa || (goaCh(todayISO()) || {}).id || "c1";
  const nav = `<div class="goa-nav" role="group" aria-label="Goa chapters">${GOA.chapters.map(c => `<button data-act="goaTab" data-tab="${c.id}" style="--c:${c.color}" aria-pressed="${ui.goa === c.id}"><span class="small muted">${c.n}</span><br>${esc(c.name.split(" & ")[0])}</button>`).join("")}<button data-act="goaTab" data-tab="wish" style="--c:var(--forest-2)" aria-pressed="${ui.goa === "wish"}"><span class="small muted">★</span><br>Wishlist</button></div>
    <div class="small muted" style="text-align:center">Connection → Discovery → Integration · 6–22 Jan · times in IST</div>`;
  if (ui.goa === "wish") return nav + goaWishView();
  const c = goaChById(ui.goa), stays = goaStaysFor(c), cost = goaCosts(c);
  const nights = stays.reduce((a, x) => a + diffDays(x.checkIn, x.checkOut), 0), booked = stays.filter(x => x.status === "booked").reduce((a, x) => a + diffDays(x.checkIn, x.checkOut), 0);
  const tasks = state.tasks.filter(t => c.tasks.test(t.title) || (t.tripDate && t.tripDate >= c.from && t.tripDate <= c.last)).sort((a, b) => (a.status === "done") - (b.status === "done"));
  const wish = state.goa.wish.filter(w => w.chapter === c.id);
  return nav + `<section class="card goa-head" style="--c:${c.color}">
      <div class="eyebrow">Chapter ${c.n} · ${fmtShort(c.from)} – ${fmtShort(c.id === "c3" ? c.last : addDays(c.last, 1))} · ${plural(c.nights, "night")}</div>
      <h2 style="font-family:var(--display);font-size:26px">${esc(c.name)}</h2><div class="muted">${esc(c.area)}</div>
      <div><strong>Intention:</strong> ${esc(c.intention)}</div>
      <div class="legend">${c.experiences.map(x => `<span class="goa-tag" style="--c:${c.color}">${esc(x)}</span>`).join("")}</div></section>
    <section class="card">${H("Accommodation")}<div class="small muted">${booked} of ${nights} nights booked</div>
      <div>${stays.map(x => `<button class="stay" data-act="editStay" data-id="${x.id}"><span><strong>${esc(x.name)}</strong>
        <div class="small">Check-in <strong>${fmtDay(x.checkIn)}</strong> · Check-out <strong>${fmtDay(x.checkOut)}</strong> · ${plural(diffDays(x.checkIn, x.checkOut), "night")}</div>
        <div class="small muted">${[x.ref ? "Ref " + x.ref : "", goaNum(x.cost) ? "Est. " + inr(goaNum(x.cost)) : "", x.notes].filter(Boolean).map(esc).join(" · ")}</div></span>${statusChip(x.status)}</button>`).join("") || `<div class="empty">No stays yet.</div>`}</div>
      <button class="btn sec" data-act="addStay" data-date="${c.from}">Add a stay</button></section>
    <section class="card">${H("Day by day")}
      <div class="legend"><span class="chip st-booked">Booked</span><span class="chip st-optional">Optional</span><span class="chip st-proposed">To confirm</span><span class="chip st-enquiry">Transport TBC</span><span class="chip st-free">Free time</span></div>
      <div class="hint">Plain items are planned. Tap a day to edit; open any activity and change its day to move it. Bookings don't move with it.</div>
      <div>${goaDayRows(c)}</div></section>
    <section class="card"><div class="card-h">${H("To-dos")}<button class="link-btn" data-act="addTask">+ Task</button></div><div>${tasks.map(taskRow).join("") || `<div class="empty">Nothing here.</div>`}</div></section>
    <section class="card"><div class="card-h">${H("Wishlist")}<button class="link-btn" data-act="goaAddWish" data-ch="${c.id}">+ Add</button></div><div>${wish.map(wishRow).join("") || `<div class="empty">Nothing yet.</div>`}</div></section>
    <section class="card"><div class="card-h">${H("Costs")}<button class="link-btn" data-act="goaExpense" data-ch="${c.id}">+ Expense</button></div>
      <dl class="kv"><dt>Estimated</dt><dd>${cost.est ? `${inr(cost.est)} ≈ ${gbp0(cost.estGbp)}` : `<span class="muted">Add estimates to stays, activities or wishlist items</span>`}</dd><dt>Spent so far</dt><dd>${gbp(cost.spent)}</dd></dl>
      <div class="hint">Estimates are your own figures, not quotes. Spending comes from the budget tracker.</div></section>
    <section class="card"><details class="fold"><summary>🎬 Filming</summary><div style="margin-top:10px">${goaFilmHtml(c)}</div></details></section>
    <section class="card"><details class="fold" ${(state.goa.reflect[c.id] || []).some(Boolean) ? "open" : ""}><summary>Reflection prompts</summary><div style="margin-top:10px">${goaReflectHtml(c)}</div></details></section>`;
}
function goaWishView() {
  ui.wishF = ui.wishF || "all";
  const l = state.goa.wish.filter(w => ui.wishF === "all" || w.chapter === ui.wishF);
  const order = { planned: 0, booked: 1, idea: 2, research: 3, done: 4, skip: 5 }, pri = { high: 0, medium: 1, low: 2 };
  l.sort((a, b) => (order[a.status] - order[b.status]) || (pri[a.priority] - pri[b.priority]) || a.name.localeCompare(b.name));
  return `<section class="card"><div class="card-h"><div><div class="eyebrow">Goa wishlist</div><div style="font-family:var(--display);font-size:22px">${plural(state.goa.wish.length, "idea")}</div></div><button class="btn" data-act="goaAddWish" data-ch="${ui.wishF === "all" ? "" : ui.wishF}" style="min-height:44px;padding:10px 14px">+ Add</button></div>
    <div class="hint">Places, communities, workshops, cafés, events and experiences. Add one to a day and it appears in the itinerary as optional.</div></section>
    <div class="filters" role="group" aria-label="Filter wishlist">${[["all", "All"], ...GOA.chapters.map(c => [c.id, c.name.split(" & ")[0]])].map(([k, n]) => `<button data-act="wishF" data-f="${k}" aria-pressed="${ui.wishF === k}">${esc(n)}</button>`).join("")}</div>
    <section class="card"><div>${l.map(wishRow).join("") || `<div class="empty">Nothing here yet.</div>`}</div></section>`;
}
function wishForm(w, ch) {
  const isNew = !w;
  w = w || { name: "", loc: "", cat: "experience", chapter: ch || (goaCh(ui.date) || {}).id || "c1", priority: "medium", status: "idea", cost: "", booking: "", link: "", notes: "", date: "", actId: "" };
  const dOpts = `<option value="">Not on a day yet</option>` + GOA.chapters.flatMap(goaDates).map(d => `<option value="${d}" ${w.date === d ? "selected" : ""}>${fmtDay(d)} · Ch ${goaCh(d).n}</option>`).join("");
  form({ title: isNew ? "Add to Goa wishlist" : "Edit wishlist item", fields: [
    { k: "name", label: "Name", value: w.name, required: true }, { k: "loc", label: "Location", value: w.loc },
    { k: "cat", label: "Category", type: "select", options: opts(WISH_CATS, w.cat), half: true }, { k: "chapter", label: "Chapter", type: "select", options: GOA.chapters.map(c => `<option value="${c.id}" ${w.chapter === c.id ? "selected" : ""}>${c.n}. ${esc(c.name)}</option>`).join(""), half: true },
    { k: "priority", label: "Priority", type: "select", options: opts(PRIORITY, w.priority), half: true }, { k: "status", label: "Status", type: "select", options: opts(WISH_STATUS, w.status), half: true },
    { k: "date", label: "Add to a day", type: "select", options: dOpts, hint: "Creates an optional activity on that day. Change the day to move it." },
    { k: "cost", label: "Estimated cost (₹)", type: "number", value: w.cost, half: true }, { k: "link", label: "Website or Instagram", type: "url", value: w.link, half: true, placeholder: "https://" },
    { k: "booking", label: "Booking requirements", value: w.booking, placeholder: "e.g. Book ahead, guide needed, check hours" },
    { k: "notes", label: "Notes", type: "textarea", value: w.notes, rows: 2 },
  ], onSave: v => {
    if (v.link && !/^https?:\/\//i.test(v.link)) v.link = "https://" + v.link;
    if (isNew) { w = { id: uid(), created: Date.now(), actId: "", ...v }; state.goa.wish.push(w); } else Object.assign(w, v);
    let a = w.actId && state.activities.find(x => x.id === w.actId);
    if (w.date) {
      if (a) a.date = w.date;
      else { a = { id: uid(), date: w.date, time: "", end: "", label: "", title: w.name, cat: WISH_ACT[w.cat] || "nature", status: w.status === "booked" ? "planned" : "optional", desc: w.booking, loc: w.loc, notes: w.notes, done: false, ord: Date.now(), cost: w.cost, wishId: w.id }; state.activities.push(a); w.actId = a.id; }
      if (w.status === "idea" || w.status === "research") w.status = "planned";
    } else if (a) {
      if (a.wishId === w.id && !a.done) state.activities = state.activities.filter(x => x !== a);
      w.actId = ""; if (w.status === "planned") w.status = "idea";
    }
    toast(isNew ? "Added to the wishlist" : "Saved");
  }, onDelete: isNew ? null : () => { state.goa.wish = state.goa.wish.filter(x => x !== w); } });
  if (!isNew) $("f").querySelector(".btns").insertAdjacentHTML("beforebegin", `${w.link ? `<a href="${esc(w.link)}" target="_blank" rel="noopener" class="small">Open link ↗</a>` : ""}<button type="button" class="btn sec" data-act="goaWishExp" data-id="${w.id}">Log a payment for this</button>`);
}
function goaExpense(date, note, amount) {
  closeSheet(); expenseForm();
  const set = (id, v) => { const el = document.querySelector(id); if (el && v != null) { el.value = v; el.dispatchEvent(new Event("change")); el.dispatchEvent(new Event("input")); } };
  set("#x-date", date); set("#x-cat", "activities"); set("#x-note", note); if (amount) set("#x-amt", amount);
}
function goaCostCard() {
  const rows = GOA.chapters.map(c => ({ c, ...goaCosts(c) }));
  return `<section class="card">${H("Goa: planned vs spent")}<div class="hint">Estimates you've entered on stays, activities and wishlist items (₹), against what you've logged.</div>
    <dl class="kv">${rows.map(r => `<dt><span class="goa-tag" style="--c:${r.c.color}">Ch ${r.c.n}</span></dt><dd>${r.est ? `Est. ${inr(r.est)} ≈ ${gbp0(r.estGbp)}` : `<span class="muted">No estimates</span>`} · Spent ${gbp(r.spent)}</dd>`).join("")}</dl>
    <button class="btn sec" data-act="goaOpen" data-ch="c1">Open Goa chapters</button></section>`;
}
function goaBanner(date) {
  const c = goaCh(date), io = goaInOut(date);
  if (!c && !io.length) return "";
  return `<div class="goa-banner" style="--c:${c ? c.color : "var(--line)"}">${c ? `<button class="link-btn" style="padding:0;float:right" data-act="goaOpen" data-ch="${c.id}">Chapter view</button>
    <div class="eyebrow">Chapter ${c.n} · day ${diffDays(c.from, date) + 1} of ${goaDates(c).length}</div><strong>${esc(c.name)}</strong><div class="small muted">${esc(c.intention)}</div>` : ""}
    ${io.length ? `<div class="goa-io" style="margin-top:4px">${io.join("<br>")}</div>` : ""}</div>`;
}

/* ---------- Hooks into the existing views ---------- */
viewItinerary = function () {
  const seg = `<div class="seg" role="group" aria-label="Itinerary view">${[["day", "Day"], ["week", "Week"], ["cal", "Month"], ["trip", "Trip"], ["goa", "Goa"], ["map", "Map"]].map(([k, l]) =>
    `<button data-act="itin" data-mode="${k}" aria-pressed="${ui.itin === k}">${l}</button>`).join("")}</div>`;
  return seg + ({ day: itinDay, week: itinWeek, cal: itinCal, trip: itinTrip, goa: viewGoa, map: viewMap }[ui.itin] || itinDay)();
};
const goaBaseDay = itinDay;
itinDay = function () { return goaBaseDay().replace('<section class="card day-head"', goaBanner(ui.date) + '<section class="card day-head"'); };
const goaBaseWeek = itinWeek;
itinWeek = function () {
  return goaBaseWeek().replace(/data-act="openDay" data-date="(\d{4}-\d\d-\d\d)">([\s\S]*?)<\/button>/g, (m, d, inner) => {
    const c = goaCh(d), io = goaInOut(d);
    return `data-act="openDay" data-date="${d}">${inner}${io.length ? `<div class="s goa-io">${io.join("<br>")}</div>` : ""}${c ? `<div class="s">${goaTag(c)}</div>` : ""}</button>`;
  });
};
const goaBaseCal = itinCal;
itinCal = function () {
  return goaBaseCal() + `<section class="card">${H("Goa chapters")}<div style="display:flex;flex-direction:column;gap:8px">${GOA.chapters.map(c => `<button class="over-row" data-act="goaOpen" data-ch="${c.id}" style="--c:${c.color}"><div class="dates">${fmtShort(c.from)}<br>– ${fmtShort(c.last)}</div><div class="seg-card"><strong>${esc(c.name)}</strong> <span class="small muted">${plural(c.nights, "night")}</span><div class="small">${esc(c.intention)}</div></div></button>`).join("")}</div></section>`;
};
const goaBaseTrip = itinTrip;
itinTrip = function () {
  const legs = state.activities.filter(a => a.date >= "2027-01-06" && (a.cat === "travel" || a.cat === "flight") && /travel|transfer|move|depart|fly|return to/i.test(a.title)).sort((a, b) => a.date.localeCompare(b.date) || actSortKey(a).localeCompare(actSortKey(b)));
  const stays = state.stays.filter(x => x.checkOut > "2027-01-06").sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  const ev = [...legs.map(a => ({ d: a.date, k: actSortKey(a), h: `${icon(a.cat === "flight" ? "plane" : "bike")} ${esc(a.title)} ${a.status === "proposed" ? `<span class="chip st-enquiry">To confirm</span>` : a.status === "optional" ? `<span class="chip st-optional">Optional</span>` : ""}` })),
    ...stays.flatMap(x => [{ d: x.checkIn, k: "15:00", h: `↘ Check-in: ${esc(x.name)} ${statusChip(x.status)}` }, { d: x.checkOut, k: "10:00", h: `↗ Check-out: ${esc(x.name)}` }])].sort((a, b) => a.d.localeCompare(b.d) || a.k.localeCompare(b.k));
  return goaBaseTrip() + `<section class="card">${H("Travel timeline: Goa and home")}<div class="hint">Transport marked "To confirm" isn't booked yet.</div>
    <div>${ev.map((e, i) => `<div class="goa-act" style="padding:4px 0;${i && ev[i - 1].d !== e.d ? "border-top:1px solid var(--line);padding-top:8px" : ""}"><span class="t">${i && ev[i - 1].d === e.d ? "" : fmtShort(e.d)}</span><span>${e.h}</span></div>`).join("")}</div></section>`;
};
const goaBaseVsPlan = budgetVsPlan;
budgetVsPlan = function (b) { return goaBaseVsPlan(b) + goaCostCard(); };
const goaBaseToday = viewToday;
viewToday = function () {
  const h = goaBaseToday(), t = todayISO();
  if (!goaCh(t) || phase() !== "during") return h;
  const i = h.indexOf("</section>") + 10;
  return h.slice(0, i) + goaBanner(t) + h.slice(i);
};
const goaBaseGuide = filmGuide;
filmGuide = function () {
  const h = goaBaseGuide(), i = h.indexOf("</section>") + 10;
  return h.slice(0, i) + `<section class="card">${H("Goa: three chapters")}<div class="hint">Connection → Discovery → Integration. Each chapter has its own job in the film.</div>
    ${GOA.chapters.map(c => `<details class="fold"><summary style="font-size:17px"><span><span class="goa-tag" style="--c:${c.color}">Ch ${c.n}</span> ${esc(c.name)}</span></summary><div style="margin-top:8px">${goaFilmHtml(c)}</div></details>`).join("")}</section>` + h.slice(i);
};
const goaBaseRefl = reflectionsHtml;
reflectionsHtml = async function () {
  const r = await goaBaseRefl(), nl = t => esc(t).replace(/\n/g, "<br>");
  const body = GOA.chapters.map(c => { const a = state.goa.reflect[c.id] || []; const qa = c.prompts.map((q, i) => a[i] ? `<h4>${esc(q)}</h4><p>${nl(a[i])}</p>` : "").join(""); return qa ? `<h3>Chapter ${c.n}: ${esc(c.name)}</h3>${qa}` : ""; }).join("");
  if (!body) return r;
  return { ...r, count: r.count + 1, html: r.html.replace(/(<\/body>|$)/, `<section><h2>Goa: chapter reflections</h2>${body}</section>$1`) };
};

Object.assign(actions, {
  goaTab: el => { ui.goa = el.dataset.tab; render(); window.scrollTo(0, 0); },
  goaOpen: el => { closeSheet(); go("itinerary", { itin: "goa", goa: el.dataset.ch }); },
  goaWish: el => wishForm(state.goa.wish.find(x => x.id === el.dataset.id)),
  goaAddWish: el => { closeSheet(); wishForm(null, el.dataset.ch); },
  wishF: el => { ui.wishF = el.dataset.f; render(); },
  goaExpense: el => { const c = goaChById(el.dataset.ch); const t = todayISO(); goaExpense(t >= c.from && t <= c.last ? t : c.from, ""); },
  goaWishExp: el => { const w = state.goa.wish.find(x => x.id === el.dataset.id); goaExpense(w.date || goaChById(w.chapter).from, w.name, goaNum(w.cost) || ""); },
});
document.addEventListener("input", ev => {
  const k = ev.target.dataset && ev.target.dataset.goaq; if (!k) return;
  const [c, i] = k.split(":"); (state.goa.reflect[c] = state.goa.reflect[c] || [])[+i] = ev.target.value; save();
});
document.head.insertAdjacentHTML("beforeend", `<style>
.goa-nav { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.goa-nav button { border: 1px solid var(--line); border-top: 4px solid var(--c); background: var(--card); border-radius: 12px; padding: 8px 4px; font-weight: 700; font-size: 13px; line-height: 1.25; color: var(--ink); }
.goa-nav button[aria-pressed="true"] { background: color-mix(in srgb, var(--c) 18%, var(--card)); border-color: var(--c); }
.goa-head { border-left: 6px solid var(--c); }
.goa-day { display: flex; flex-direction: column; gap: 3px; width: 100%; text-align: left; background: none; border: 0; border-top: 1px solid var(--line); padding: 10px 0; color: inherit; font: inherit; }
.goa-day:first-child { border-top: 0; }
.goa-act { font-size: 13.5px; display: grid; grid-template-columns: 76px 1fr; gap: 8px; align-items: baseline; }
.goa-act .t { color: var(--muted); font-size: 12.5px; }
.goa-act .chip { padding: 1px 8px; font-size: 11.5px; }
.st-free { background: color-mix(in srgb, #7b6fa6 15%, transparent); color: #5d5488; }
.goa-io { font-size: 12.5px; font-weight: 700; color: var(--forest-2); }
.goa-tag { display: inline-block; font-size: 11.5px; font-weight: 700; padding: 2px 8px; border-radius: 99px; background: color-mix(in srgb, var(--c) 18%, transparent); color: var(--ink); }
.goa-banner { border-left: 6px solid var(--c); background: color-mix(in srgb, var(--c) 10%, var(--card)); border-radius: 12px; padding: 10px 12px; font-size: 14px; }
</style>`);
