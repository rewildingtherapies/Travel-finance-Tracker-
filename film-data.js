// Documentary field production guide for "A Wilderness Psychotherapist Goes to India".
// Seeded into the app's saved data (and used to upgrade the earlier, simpler plan); after that, shots and questions are editable.
window.FILM_SEED = (() => {
  const film = {
    title: "A Wilderness Psychotherapist Goes to India",
    question: "What can India teach a wilderness psychotherapist about nature, community and healing?",
    promise: "We are not collecting travel footage. We are making a documentary.",
  };

  const chapters = [
    { n: 1, title: "The Question", sub: "Why am I travelling to India?" },
    { n: 2, title: "The Journey Begins", sub: "Kochi, the motorbike and entering the landscape" },
    { n: 3, title: "Into Nature", sub: "Mountains, forests, wilderness and attention" },
    { n: 4, title: "People and Place", sub: "Traditional knowledge, community and local relationships" },
    { n: 5, title: "The Search for Connection", sub: "Water, spirituality and alternative communities" },
    { n: 6, title: "What I Bring Home", sub: "Reflection, uncertainty and what has changed" },
  ];

  /* ---------- Destination guides ----------
     Each follows the production structure: overview and significance, themes, activities (from the itinerary),
     solo setup, sound, encounters, reflection, editing and the daily checklist (in dayPlans below). */
  const guides = {
    kochi: {
      chapter: 2, priority: "High", hours: "2–3 hrs a day on 15–16 Dec; 1 hr on 22–23 Jan",
      short: "Arrival and first impressions",
      theme: "Arrival, first impressions and the beginning of a journey into unfamiliar perspectives.",
      overview: "A port city layered with trade, faith and history: Chinese fishing nets, colonial streets, spice warehouses, ferries and container ships. It's where the film arrives, where the bike is collected, and where the journey ends.",
      significance: "Kochi is the threshold. The viewer meets India through your unfamiliarity: noise, heat, colour, being slightly lost. It also gives the film its bookends: the same waterfront on 15 Dec and 22 Jan can show what has changed in you, not the place.",
      themes: ["Arrival and disorientation", "Traditional and contemporary life side by side", "Being an outsider", "Preparing for the unknown (the bike)"],
      visuals: ["Fishing nets: the counterweight swing", "Waterfront with ferries and container ships on the same horizon", "Spice warehouses and sacks in Mattancherry", "Street food hands", "Autos, bicycles and colonial facades", "Collecting the bike: keys, tyres, first ignition"],
      sound: ["Waterfront ambience: waves, crows, net crews calling (60s)", "Street: horns, autos, vendors (60s)", "Spice market: scoops, chatter, scales (60s)", "Bike: key, ignition, idle, pull-away (clean takes)", "Guesthouse room tone at night (30s)"],
      solo: ["Set the Insta360 on the sea wall for the waterfront wide, then walk through frame for a 'me in place' version.", "Use the Insta360 on a stick at head height for walk-and-reveal along the nets; reframe later.", "For the bike pick-up, prop the phone on the seat or a step for the key and ignition close-ups.", "Test ride: set the Insta360 on a wall off the road, ride past 2–3 times at normal speed, collect it."],
      encounters: [
        { who: "Fishing-net crew", before: "Watch a full lift first; buy chai nearby; ask with gestures. A tip is often expected for close filming.", during: "Medium shots from the platform edge, never in the way of the ropes. Keep the crew's calls as audio.", after: "Hands on ropes, the counterweight stones, the catch.",
          qs: ["How long have you worked the nets?", "How has fishing here changed?", "What does the sea give you, and what does it take?", "Who taught you?", "What do visitors not understand about this work?"] },
        { who: "Motorbike rental owner", before: "Film the bike walk-around (also your condition record).", during: "Keep it light: route advice, roads to avoid, what they love about riding in Kerala.", after: "Keys, paperwork, a handshake.",
          qs: ["Where would you ride if you had a free week?", "What should I be careful of?", "What changes when you ride up into the hills?"] },
      ],
      reflect: {
        qs: ["What am I hoping to discover here, and what assumptions am I bringing?", "What did my body do when I first stepped into the street?", "What feels familiar, and what feels completely foreign?", "What am I afraid of on this trip?"],
        ptc: "Day one, on the waterfront: 'I'm here. Here's what I can see, hear and smell, and here's the question I've brought with me.'",
        deep: "Can you meet a place without already interpreting it?",
        wp: "In wilderness therapy, arrival is a threshold. What threshold am I crossing here, and what am I leaving behind?",
        challenge: "Am I here to learn, or to confirm what I already believe about nature and healing?",
        now: "Describe senses and events. Name what surprised you.", later: "Anything about 'what India is like': save it for Goa or home.",
      },
      edit: { open: "Black screen, street sound first (J-cut), then the taxi window POV.", dev: "Waterfront wide → nets in action → hands, food, streets: the senses arriving one at a time.", centre: "The fishing nets: a full lift, held. Old rhythms beside container ships.", end: "Sunset silhouette of the nets, or you on the sea wall at dusk.", trans: "Night kit flat-lay → morning ignition: the bike carries us out of the city." },
    },
    athirappilly: {
      chapter: 3, priority: "High", hours: "1.5–2 hrs (17–18 Dec, mostly the riding and the falls)",
      short: "The power of water",
      theme: "Encountering the power of the natural world.",
      overview: "Kerala's largest waterfall, framed by evergreen forest along the Chalakudy River, reached by the first proper ride out of Kochi via Kalady and Ezhattumugham.",
      significance: "The first encounter with overwhelming nature. It's where the film turns from city to wild, and where 'attention' becomes a subject: what happens to the mind in front of something this big?",
      themes: ["Awe and attention", "Leaving the city behind", "Water as a living force", "The first ride: fear and freedom"],
      visuals: ["The falls, full wide, with a tiny human figure for scale", "Water texture in slow motion", "Mist on leaves", "Periyar River at Kalady", "Bike on the forest road, palms thinning to forest"],
      sound: ["Falls at three distances: close roar, mid, far (60s each)", "River at Ezhattumugham (60s)", "Evening forest: insects and birds (60s)", "Bike pass-by on the forest road"],
      solo: ["Viewpoint wide first, then walk into frame at the barrier for scale.", "Lock the Insta360 on a rail and record your face watching for 60 seconds, not talking.", "For riding shots, set the Insta360 at a bend and ride through; collect it on foot."],
      encounters: [
        { who: "Chai-stall owner or local on the river", before: "Film the stall, the road, the steam.", during: "Short and casual: two or three questions while the tea brews.", after: "Hands pouring, cups, the road beyond.",
          qs: ["What's this river like in the monsoon?", "Do people here still go to the forest?", "What does the waterfall mean to people who live near it?"] },
      ],
      reflect: {
        qs: ["What happens to my attention when I meet a landscape this powerful?", "Where did I feel it in my body?", "How did the first proper ride feel: fear, freedom, both?"],
        ptc: "After the falls: 'I didn't expect to feel… ' Keep it under a minute.",
        deep: "Is awe a feeling, or a way of seeing?",
        wp: "Clients often describe nature as 'putting things in perspective'. What actually happened in me in front of the falls?",
        challenge: "Was I really present, or mostly looking for the shot?",
        now: "Body sensations, first ride impressions.", later: "What awe has to do with healing.",
      },
      edit: { open: "Sound bridge: the roar starts under the last riding shot before we see the falls.", dev: "Wide → human for scale → texture → your face watching.", centre: "Sixty seconds of your face, then silence and just water.", end: "Pull back to the widest frame and let it hold.", trans: "Water motif: falls → river at Neriamangalam → up into the hills." },
    },
    munnar: {
      chapter: 3, priority: "High", hours: "1–2 hrs on most days; up to 4 hrs on trek and ride days; 0 on Christmas if you want",
      short: "Mountains and attention",
      theme: "Mountains, attention, solitude, belonging and relationships with place.",
      overview: "High tea country: endless clipped green ridges, mist, cold mornings, grasslands and shola forest above. Your base at Monkey Tribe and Freedom House over Christmas and New Year, with Chokramudi Peak and the Lockhart Gap ride.",
      significance: "The heart of the 'Into Nature' chapter and the longest stay. Two contrasts carry it: cultivated landscape (tea) against wild (grassland and shola), and solitude (sit spot, summit) against the temporary community of the hostels.",
      themes: ["Cultivated vs wild land", "Slowing down and noticing", "Solitude vs loneliness", "Temporary community (Christmas and New Year)", "The labour behind the landscape"],
      visuals: ["Tea rows in morning light and mist", "Tea pluckers at a respectful distance", "Bike emerging from mist on a hairpin", "Chokramudi summit with grassland ridges", "Sit spot: one locked-off frame for 10 minutes", "Fire and faces on New Year's Eve"],
      sound: ["Dawn in the tea hills: birds, distant voices (60s)", "Wind at Lockhart Gap and the summit (wind muff!)", "Sit-spot ambience, 3–5 min uninterrupted", "Hostel kitchen and conversations (with consent)", "New Year's Eve: the party, then the quiet after"],
      solo: ["Trek: ask the guide if they mind you walking ahead for one 'walking away' shot; otherwise Insta360 on a stick behind them.", "Mist ride: Insta360 well off the road at a bend; ride through once or twice, carefully.", "Sit spot: tripod/rock, wide, you in frame, record the whole sit (time compression later).", "Hostel scenes: ask the group once, then leave the Insta360 (single lens) propped in a corner and forget it."],
      encounters: [
        { who: "Chokramudi trek guide", before: "Film the meeting point, the guide's kit, the route on their phone or by hand.", during: "Walk-and-talk on an easy section; a seated conversation at the top. Eye line slightly off-camera to you.", after: "Their hands pointing, their boots, the view they love.",
          qs: ["What's your relationship with these hills?", "What do you notice that visitors miss?", "How have the grasslands changed in your lifetime?", "What do the tea estates mean to people here?", "Where do you go when you need to think?", "What would you want someone from England to understand about this place?"] },
        { who: "Tea worker or estate resident (only if welcomed)", before: "Never film workers as scenery. Talk first; buy tea; ask.", during: "Brief and on their terms. If it's a no, film the landscape, not them.", after: "Leaves, baskets, hands, only with permission.",
          qs: ["What's a working day like?", "What do you think when visitors photograph the hills?", "What does this land mean to your family?"] },
        { who: "Fellow travellers at the hostels", before: "Ask the whole group once; note who doesn't want to be filmed.", during: "Informal, around food or fire; let conversations happen.", after: "Cooking, games, the in-between.",
          qs: ["What brought you here?", "Why travel alone?", "Do you feel more at home here or at home?", "What does community mean on the road?"] },
      ],
      reflect: {
        qs: ["What does slowing down allow me to notice?", "When do I feel most connected to the landscape?", "What is the difference between solitude and loneliness?", "How does a temporary group of travellers become a community?", "Christmas away from home: what do I miss, and what don't I?"],
        ptc: "At the summit or the sit spot: 'Ten minutes of not moving, and this is what I noticed…'",
        deep: "Is a tea estate nature? What makes a landscape 'wild'?",
        wp: "Sit-spot practice is central to my work. What happens when I do it here, a long way from my usual woods?",
        challenge: "Am I romanticising a landscape that was cleared for profit and is worked hard by people I'm not filming?",
        now: "What you notice; how the community at the hostel feels.", later: "Big claims about stillness, belonging or Christmas.",
      },
      edit: { open: "Mist clearing over tea rows (timelapse), bike sound rising underneath.", dev: "Climbing roads → tea → hostel → trek → sit spot: outer movement slowing to inner stillness.", centre: "The sit spot or summit: stillness held long enough to be uncomfortable.", end: "New Year's Eve fire, then the quiet morning after.", trans: "Return ride matched to the outbound ride (26 vs 30 Dec), then on to Thekkady." },
    },
    marayoor: {
      chapter: 4, priority: "Medium", hours: "1.5 hrs",
      short: "Knowing a landscape",
      theme: "Ecological knowledge, local livelihoods, conservation and the relationship between people and place.",
      overview: "In the rain-shadow east of Munnar: drier hills, protected natural sandalwood forest, sugarcane and jaggery, ancient dolmens. A homestay with local hosts.",
      significance: "The landscape changes colour and the film changes register: from scenery to people who live from and look after the land. The first night as a guest in someone's home.",
      themes: ["Value and protection (sandalwood)", "Being a guest", "Rain-shadow: the land changes"],
      visuals: ["Green-to-dry landscape change from the bike", "Lakkam Waterfalls", "Fenced, guarded sandalwood trees", "Homestay hosts and food (with consent)", "Jaggery making if you come across it (ask)"],
      sound: ["Lakkam falls (60s)", "Dry forest wind and birds (60s)", "Village evening (60s)"],
      solo: ["GoPro on the bike through the descent: one 3-minute clip where the landscape visibly changes.", "Homestay: film arrival and food; put the camera down for most of dinner."],
      encounters: [
        { who: "Homestay hosts", before: "Arrive, settle, ask casually tomorrow whether they'd be happy to be filmed.", during: "In the kitchen or garden, doing something they normally do.", after: "Hands cooking, the house, the view from the door.",
          qs: ["How long has your family lived here?", "What does the forest mean to people in this valley?", "How has life here changed?", "What do you grow, and how has the weather changed it?", "What do guests usually misunderstand?"] },
      ],
      reflect: {
        qs: ["What does it mean to know a landscape intimately?", "How does it feel to be a guest in someone's home and land?", "What changed when the land turned dry?"],
        ptc: "Evening at the homestay, quietly: 'Tonight I'm a guest…'",
        deep: "Who does a forest belong to?",
        wp: "What's the difference between visiting nature and belonging to it?",
        challenge: "Is my idea of 'connection to nature' a luxury of people who don't depend on it?",
        now: "Hospitality, the changing land.", later: "Conclusions about local people's relationship to nature.",
      },
      edit: { open: "Match cut: green Munnar hairpin → dry Marayoor road.", dev: "Falls → sandalwood → village → home.", centre: "The hosts' hands and voices.", end: "Night ambience over the homestay exterior.", trans: "Morning: bike locked, walking into Chinnar." },
    },
    chinnar: {
      chapter: 4, priority: "High (if the programme is confirmed)", hours: "2–3 hrs spread across the overnight; the camera mostly away at night",
      short: "Who looks after this forest?",
      theme: "Traditional ecological knowledge, community-guided conservation and the experience of a living ecosystem.",
      overview: "A dry deciduous and thorn-scrub wildlife sanctuary in the rain-shadow, guided by local community members. Planned as an overnight forest programme (to confirm).",
      significance: "Potentially the film's richest encounter with traditional ecological knowledge. Leaving the bike and walking in on someone else's terms. Night in the forest is a classic wilderness-therapy threshold.",
      themes: ["Traditional ecological knowledge", "Being led", "Night and fear", "Conservation and livelihoods"],
      visuals: ["Leaving the bike at the edge", "Walking in single file behind guides", "Guide reading signs: tracks, scat, broken twigs", "Thorn scrub, rock, river", "Firelight and faces at camp", "Dawn mist and first light"],
      sound: ["Forest at midday: heat, insects (60s)", "Night at camp: 3–5 minutes, nobody talking", "Dawn chorus (60s)", "Footsteps on dry leaves"],
      solo: ["Ask at the briefing whether filming is allowed and what's off-limits; keep to it.", "Use the Insta360 on a stick behind the line so you're in frame without stopping anyone.", "At camp, prop the iPhone on a rock for the fire wide; switch it off when people start talking privately."],
      encounters: [
        { who: "Community guide (only if they offer)", before: "Film them in their element: walking, pointing, reading signs. Ask at the end of a break, not at the start.", during: "Seated, forest behind, quiet. Use the external mic. Let silences sit.", after: "Their hands with a leaf, a track, a tool; the path ahead.",
          qs: ["What does this forest mean to you and your community?", "Who taught you to read the forest?", "What do you see here that I can't?", "How has conservation changed life for your family?", "What do you think when outsiders come to 'experience nature'?", "Is there anything about this forest that shouldn't be filmed or shared?"] },
      ],
      reflect: {
        qs: ["What does it mean to know a landscape intimately?", "How is ecological knowledge passed between generations?", "What is the relationship between conservation and local livelihoods?", "How did the night feel?"],
        ptc: "Whispered by the fire: 'I've been walking behind someone who knows this forest the way I know my own street…'",
        deep: "Can knowledge of a place be learned, or only lived?",
        wp: "In my practice I lead people into the wild. What did it feel like to be led?",
        challenge: "Am I treating local knowledge as material for my film? What does the guide get from this?",
        now: "What the guide showed you, how the night felt.", later: "Anything about 'indigenous wisdom' in general: avoid it entirely unless people speak for themselves.",
      },
      edit: { open: "Bike engine off, silence, forest sound rises.", dev: "Briefing → walking in → signs and knowledge → camp.", centre: "The guide showing you something you'd have walked past; your face realising.", end: "Firelight, then black with night sound.", trans: "Dawn chorus → walking out → reunited with the bike." },
    },
    kanthalloor: {
      chapter: 4, priority: "Medium", hours: "1.5–2 hrs",
      short: "Land, food and community",
      theme: "Agriculture, local skills, food and everyday village life.",
      overview: "A cool, terraced farming village of orchards and vegetable plots near Marayoor, with Responsible Tourism experiences run by local people.",
      significance: "Shows people who live directly from the land: nature as livelihood, not retreat. A gentler, practical counterpoint to the forest.",
      themes: ["Nature as livelihood", "Community and land", "Food as connection"],
      visuals: ["Terraces and orchards with mountains behind", "Hands picking or sorting produce", "A local lunch on a banana leaf", "Craft or food production (if visited)", "Hosts in the evening"],
      sound: ["Farm and village ambience (60s)", "Cooking: frying, chopping (Foley)", "Evening insects"],
      solo: ["Ask the guide to let you film one task from start to finish rather than lots of fragments.", "Prop the iPhone for lunch: one top-down shot, then eat."],
      encounters: [
        { who: "Farmer, host or Responsible Tourism guide", before: "Film their work before talking.", during: "In the field or kitchen, doing the work while talking.", after: "Tools, harvest, the view they wake up to.",
          qs: ["What do you grow, and why here?", "How has the climate or the season changed?", "What does community mean in a village like this?", "Has tourism changed things, for better or worse?", "What do you want your children to keep from this way of life?"] },
      ],
      reflect: {
        qs: ["What does it look like when people live directly from the land?", "Where did I feel welcome, and where did I feel like a tourist?", "What did food teach me today?"],
        ptc: "In the orchard: 'Here, nature isn't somewhere you go. It's work.'",
        deep: "Is connection to nature different when your survival depends on it?",
        wp: "Would anything I teach about nature connection make sense here?",
        challenge: "Am I seeing a real community or a curated experience, and does it matter?",
        now: "Work, food, people's own words.", later: "Comparisons with UK rural life.",
      },
      edit: { open: "Dawn on the terraces.", dev: "Walk → work → food → conversation.", centre: "One task filmed start to finish.", end: "Evening with hosts.", trans: "Goodbye; the bike retraces the road to Munnar (match cut)." },
    },
    thekkady: {
      chapter: 3, priority: "High", hours: "2–3 hrs on the trek and rafting day; 1 hr on the ride day",
      short: "Wildness and letting go of control",
      theme: "Wildness, wildlife, conservation and the limits of human control.",
      overview: "Periyar Tiger Reserve around a reservoir lake of drowned tree stumps, with spice country around Kumily. A guided forest trek and bamboo rafting (to confirm).",
      significance: "The 'wildest' place on the route, yet tightly managed. You can't control what you see. Good for the theme of surrender and for the reserve's community-guide story.",
      themes: ["Not getting the shot", "Managed wilderness", "Communities and conservation", "Patience"],
      visuals: ["Leech socks and pre-dawn kit (a good comic detail)", "Gate, guards, briefing", "Group in single file in the forest", "Bamboo raft on the lake among dead trees", "Wildlife at a distance (or its absence)", "Spice shops in Kumily"],
      sound: ["Dawn chorus in the reserve (60s)", "Paddles on the lake (60s)", "Forest silence with distant calls", "Kumily evening street (60s)"],
      solo: ["Follow the guide's rules on filming exactly; keep the camera on a wrist strap.", "On the raft, stay seated; one Insta360 clip, reframed for the lake and your face, then put it away.", "If you see nothing, film that: empty water, waiting, your face. It's honest."],
      encounters: [
        { who: "Periyar guide (many are from local communities via the reserve's eco-development programmes; ask, don't assume)", before: "Film the briefing and the guide leading.", during: "Short, by the lake, after the trek.", after: "Their hands, binoculars, the trail.",
          qs: ["How did you come to work in the reserve?", "What does the forest mean to you now?", "What do visitors want to see, and what do they miss?", "What does it take to live alongside elephants and tigers?", "What has conservation changed for your community?"] },
      ],
      reflect: {
        qs: ["What can wild places teach us when we stop trying to control the experience?", "How did it feel not to know what we'd see?", "What did I want from today, and what did I get?"],
        ptc: "On the bank afterwards: 'We didn't see a tiger. Here's what I did see…'",
        deep: "Is any wilderness still wild once we manage it?",
        wp: "Surrender is central to wilderness work. Where did I resist today?",
        challenge: "Did I want 'wildness' as an experience to consume?",
        now: "What happened, what you didn't see.", later: "Arguments about conservation policy.",
      },
      edit: { open: "Pre-dawn kit close-ups, leech socks, the gate.", dev: "Trail → guide → lake → waiting.", centre: "Stillness on the raft; the absence of the animal.", end: "Raft returning; ripples settling.", trans: "Ghat road down to the lowlands: mountains become water." },
    },
    kumarakom: {
      chapter: 5, priority: "High", hours: "2 hrs on canoe day; 1 hr arrival day",
      short: "Life shaped by water",
      theme: "Water, rhythm, livelihoods, interdependence and belonging to a landscape.",
      overview: "Backwater villages on Vembanad Lake: narrow canals, paddy below water level, fishing nets, birds and houseboats. A traditional canoe trip at dawn.",
      significance: "The last Kerala chapter: stillness after the mountains, people whose lives are shaped by water, and the end of the motorbike journey.",
      themes: ["Stillness and movement", "Livelihood and water", "Community along the canal", "Endings"],
      visuals: ["Dawn mist on still water", "Paddle entering the water in slow motion", "Guide's back with the canal ahead", "Kingfishers, egrets, fishing nets", "Daily life on the banks (with consent)", "Sunset silhouettes of palms"],
      sound: ["Paddle strokes and drips (close)", "Birds at dawn (60s)", "Village bank: washing, radio, voices (60s)", "Evening frogs and insects"],
      solo: ["Canoe: the guide paddles, you film; ask whether they mind appearing.", "Insta360 on a short stick, leashed, low over the water from your seat.", "Sunset: Insta360 on a jetty for a static, then walk into frame."],
      encounters: [
        { who: "Boatman / canoe guide", before: "Film them preparing the canoe at first light.", during: "On the water or the bank, unhurried; their pole or paddle in hand.", after: "Hands, rope, water, their house or boat if they offer.",
          qs: ["How long have you worked on the water?", "What does the backwater give you?", "How has the water changed (tourism, pollution, floods)?", "What's the hardest season?", "What do you think when you see houseboats full of visitors?", "Where do you feel most at home?"] },
      ],
      reflect: {
        qs: ["How does living alongside water shape people's relationship with nature and community?", "What does stillness feel like after weeks of moving?", "What is Kerala leaving me with?"],
        ptc: "On the bank after the canoe: 'For three weeks I've been moving. This morning we barely moved at all…'",
        deep: "Is stillness the opposite of movement, or part of it?",
        wp: "Water features in a lot of therapeutic language: flow, being held, depth. What did the water actually do today?",
        challenge: "Am I seeing a 'peaceful' way of life that is actually precarious and hard?",
        now: "The morning on the water, the boatman's words.", later: "Kerala as a whole: wait until Goa.",
      },
      edit: { open: "Black, paddle sound, then mist on water.", dev: "Canoe → birds → daily life → conversation.", centre: "One long, still shot on the water, no music.", end: "Sunset silhouette.", trans: "Last ride and the keys handed back: the motorbike chapter closes." },
    },
    agonda: {
      chapter: 5, priority: "Low (rest)", hours: "Under 1 hr a day; 8 Jan no filming",
      short: "Letting it settle",
      theme: "Rest, integration and allowing experiences to settle.",
      overview: "A quiet, wide South Goa beach after the end of the bike journey. Rest days, yoga, reading.",
      significance: "The film breathes. Integration matters in wilderness therapy as much as the experience itself, and Agonda is where it starts.",
      themes: ["Integration", "Rest without guilt", "Contrast with Kerala"],
      visuals: ["Empty morning beach", "Feet in surf", "Waves, palms, light", "You walking at sunset (silhouette)"],
      sound: ["Waves (60s)", "Beach at night", "Café ambience"],
      solo: ["Mostly static shots; put the camera down.", "One sunset walk filmed from a fixed point as you walk away."],
      encounters: [
        { who: "A traveller or local you happen to meet", before: "Don't plan it.", during: "If something meaningful comes up, ask whether you can record a short version.", after: "Their hands, their place.",
          qs: ["What brought you here?", "What does rest mean to you?", "What are you taking away from India?"] },
      ],
      reflect: {
        qs: ["What have I learned so far, and what needs time to settle?", "What did I miss about Kerala today?", "What does rest feel like in my body?"],
        ptc: "At sunset: 'The bike's gone. For the first time in three weeks there's nowhere to be…'",
        deep: "Do experiences change us while we have them, or afterwards?",
        wp: "Integration is the part clients skip. What am I skipping?",
        challenge: "Am I resting, or just avoiding the work of making sense of it?",
        now: "How it feels to stop.", later: "Meaning: wait for Arambol or home.",
      },
      edit: { open: "Feet in surf: the road motif ends at the sea.", dev: "Slow, static, few shots.", centre: "Sunset reflection.", end: "Waves to black.", trans: "Road north: from quiet to the community at Arambol." },
    },
    arambol: {
      chapter: 5, priority: "High (community chapter)", hours: "1–2 hrs on community days; none on others",
      short: "Community, movement and music",
      theme: "Alternative communities, belonging, movement, music, spirituality and intentional ways of living.",
      overview: "North Goa's traveller and alternative scene: beach, cliffs, workshops, drumming, movement, music, plus the Goan fishing village that was there first. Eleven loose days.",
      significance: "Answers the question from the other side: belonging between strangers, healing as a marketplace, and what authentic community looks like. The international scene is not the same as local Goan life; showing both is essential.",
      themes: ["Belonging between strangers", "Authentic vs performative", "Movement, music and ritual", "Healing as a commodity", "Local Goan vs traveller community"],
      visuals: ["Beach and cliffs establishing", "Movement or yoga group (consenting only)", "Feet in sand, hands on drums", "Sunset gathering and drums", "Local fishing boats and Goan life", "Goodbyes"],
      sound: ["Beach and drums at sunset (60s)", "Workshop music (with permission)", "Fishing boats in the morning (60s)", "Quiet room tone at your base"],
      solo: ["Ask facilitators first; film consenting people only; wide shots where faces aren't identifiable.", "Use the Insta360 at a distance for a gathering; reframe later.", "Plan 2–3 'filming days' and leave the rest unfilmed."],
      encounters: [
        { who: "Movement or workshop facilitator", before: "Attend first without filming; ask afterwards.", during: "Seated in their space; external mic.", after: "Their practice, their hands, the space empty.",
          qs: ["What drew you to this work?", "What do people come here looking for?", "Can belonging happen between strangers?", "What's the difference between healing and feeling good?", "Is anything here performative, and does it matter?"] },
        { who: "Goan local: fisherman, café or guesthouse owner", before: "Film their work and place.", during: "On their terms, in their language if possible.", after: "Boats, nets, kitchens.",
          qs: ["How has Arambol changed?", "What do the visitors bring, and what do they take?", "What community do you belong to here?", "What would you want outsiders to understand?"] },
        { who: "Long-term traveller", before: "A conversation first.", during: "Casual, a walk-and-talk on the beach.", after: "Their daily rhythm.",
          qs: ["Why have you stayed?", "What does home mean to you now?", "What are you looking for?"] },
      ],
      reflect: {
        qs: ["What makes a gathering feel like a community?", "Can belonging emerge between strangers?", "What is the relationship between movement, music and connection?", "What feels authentic here, and what feels performative?", "What am I taking home from this journey?"],
        ptc: "On the cliffs: 'I came to India to learn about nature and healing, and I've ended up in a drum circle…'",
        deep: "Do we need nature to heal, or each other?",
        wp: "How does this kind of gathering compare with the groups I facilitate at home?",
        challenge: "Am I judging this scene from a professional distance instead of taking part?",
        now: "What happens, how it feels, who you meet.", later: "Judgements about 'spiritual tourism': hold them lightly until home.",
      },
      edit: { open: "Drums under black; then wide beach.", dev: "Arrival → workshops → conversations → local life.", centre: "A moment of genuine connection, whether it's yours or something you witness.", end: "Goodbyes; last sunset.", trans: "Flight south: back to where it began." },
    },
  };

  // Days whose story differs from their destination's.
  const dayStory = {
    "2026-12-14": { theme: "The question I'm carrying: why go, and what am I hoping to find?", short: "The question", chapter: 1, qs: ["What am I hoping to discover, and what assumptions am I bringing with me?", "What am I afraid of finding, or not finding?", "Why make a film, rather than just go?"] },
    "2027-01-06": { theme: "Leaving the bike and Kerala behind; the shift from movement to rest.", short: "Leaving Kerala", chapter: 5, qs: ["What is Kerala leaving me with?", "What did the bike give me?"] },
    "2027-01-22": { theme: "Returning to where it began, and what has changed.", short: "Back where it began", chapter: 6, qs: ["What has changed since I last stood here?", "What am I taking home from this journey?"] },
    "2027-01-23": { theme: "Going home with more questions than answers.", short: "Going home", chapter: 6, qs: ["What has changed in how I understand healing, belonging and nature?", "What will I do differently at home?"] },
  };

  /* ---------- Daily production plans ----------
     time: reasonable dedicated filming time. story: the day's narrative purpose. q: the day's reflection.
     missing: coverage to check before leaving. scenes: editing plan for the day's major sequences. */
  const sc = (name, link, open, dev, centre, end, trans) => ({ name, link, open, dev, centre, end, trans });
  const dayPlans = {
    "2026-12-14": { time: "30 min", story: "Set up the film's question before India appears on screen.", q: "Why am I really going?", missing: ["First piece to camera recorded (not redoable later)", "A hands/packing shot for the opening"],
      scenes: [sc("Leaving home", "Travel to India", "Doorway with bag, room tone.", "Packing hands → passport → airport walk.", "The first piece to camera: the question.", "Plane window, clouds.", "Sound of Kochi traffic arrives under black (J-cut).")] },
    "2026-12-15": { time: "2–3 hrs", story: "Arrival: the senses come first, meaning later.", q: "What surprised my body today?", missing: ["Waterfront wide (10s+)", "Full net lift", "60s waterfront ambience", "First impressions PTC"],
      scenes: [sc("Arrival", "Breakfast and settle in", "Black, street sound, taxi window POV.", "First steps outside, guesthouse, first chai.", "Being slightly lost: your face, the street.", "Walking into the waterfront.", "Cut on movement to the nets."),
        sc("Waterfront and fishing nets", "fishing nets", "Waterfront wide with ships on the horizon.", "Nets in action → hands → crew → you watching.", "One full lift, held without cutting.", "Nets silhouetted at sunset.", "Dusk PTC, then the street at night.")] },
    "2026-12-16": { time: "2–3 hrs", story: "Preparing for the unknown: the market's abundance and the bike's promise.", q: "What am I nervous about, and what am I excited about?", missing: ["Bike walk-around (also your condition record)", "Clean engine start", "Static pass-by shot", "Kit flat-lay"],
      scenes: [sc("Spice market", "Mattancherry", "Street wide with warehouses.", "Sacks → scoops → trader → colours.", "A trader's hands and voice.", "Walking out of the lane.", "Hard cut to keys in hand."),
        sc("Meeting the bike", "Collect and inspect", "Bike parked, static wide.", "Walk-around → keys → checks → mounting the camera.", "First ignition.", "Static pass-by on the test ride.", "Kit flat-lay at night → tomorrow's departure.")] },
    "2026-12-17": { time: "1.5–2 hrs", story: "The first ride: leaving the city for rivers, temples and forest.", q: "How did the first proper ride feel?", missing: ["Leaving Kochi shot", "One POV clip where city turns to palms", "River ambience", "Arrival: helmet off"],
      scenes: [sc("Leaving the city", "Breakfast and depart", "Strapping luggage, close Foley.", "Ignition → static exit → POV as the city thins.", "First open road.", "Periyar at Kalady.", "River sound bridges to Ezhattumugham."),
        sc("Arrival in the forest", "Ride and check in", "Forest road static pass-by.", "Engine cut → silence → forest sound.", "Helmet off, first breath.", "Evening forest.", "Night sound → morning roar of the falls.")] },
    "2026-12-18": { time: "2–3 hrs", story: "Water to mountains: awe at the falls, then the long climb into the hills.", q: "What happened to my attention at the falls?", missing: ["Falls wide with you for scale", "Your face watching (60s)", "Falls sound at 3 distances", "First tea hills from a stop", "Arrival at Monkey Tribe"],
      scenes: [sc("The falls", "Athirappilly Waterfalls", "Roar under black, then the widest frame.", "You for scale → texture → mist.", "Sixty seconds of your face.", "Widest frame held.", "Water motif to the river and the climb."),
        sc("Climbing into the hills", "Ride to Munnar", "Bridge static pass-by.", "Hairpins POV → spice stop → first tea.", "Stopping to look at the first tea hills.", "Arrival at Monkey Tribe.", "Night at the hostel.")] },
    "2026-12-19": { time: "1 hr", story: "Settling in: the honest middle of travelling (laptops, backups, tea, new people).", q: "What does cultivated land feel like compared with wild land?", missing: ["Tea hills in morning light", "Backup routine shot", "Hostel atmosphere with consent"], scenes: [] },
    "2026-12-20": { time: "1 hr (mostly the sit spot)", story: "Stillness: what does this landscape feel like when I stop moving?", q: "What did ten minutes of stillness show me?", missing: ["Sit spot locked-off wide", "3–5 min uninterrupted ambience"],
      scenes: [sc("Sit spot", "Sit spot", "Walking into frame, sitting down.", "Locked-off wide, time compressed.", "Nothing happening, held.", "Standing up and leaving frame.", "Ambience carries over to the next day.")] },
    "2026-12-21": { time: "45 min", story: "Moving on: goodbyes to the first temporary community.", q: "Who did I connect with at Monkey Tribe?", missing: ["Arrival at Freedom House"], scenes: [] },
    "2026-12-22": { time: "2–3 hrs", story: "The summit: effort, a guide's knowledge, and the view.", q: "What does slowing down allow me to notice?", missing: ["Trailhead wide", "Walking-away shot", "Guide pointing + what they point at", "Summit 360", "Summit wind/silence", "PTC at the top"],
      scenes: [sc("Chokramudi trek", "Chokramudi", "Boots laced; trailhead wide.", "Meeting the guide → walking → details → climbing.", "The summit and the guide's view of their hills.", "Walking out, boots off.", "Rest → next day's quieter forest.")] },
    "2026-12-23": { time: "1–1.5 hrs", story: "Forest and water, close up: the textures of attention.", q: "What did my hands notice today?", missing: ["Hands on bark/moss/water", "Stream slow motion", "Stream ambience", "PTC by the water"], scenes: [] },
    "2026-12-24": { time: "2 hrs", story: "The ride: mist, hairpins and the Gap, the bike as freedom.", q: "When did the ride feel most alive?", missing: ["Bike emerging from mist (static)", "POV switchbacks", "Lockhart Gap viewpoint wide", "Wind ambience"],
      scenes: [sc("Lockhart Gap ride", "Lockhart Gap", "Morning mist from the guesthouse.", "Ignition → mist static → POV → viewpoint.", "The bike emerging from white.", "Last light on the return.", "Christmas morning stillness.")] },
    "2026-12-25": { time: "0–30 min (your choice)", story: "Christmas away from home: loneliness or belonging?", q: "What do I miss, and what don't I?", missing: [], scenes: [] },
    "2026-12-26": { time: "1.5 hrs", story: "Down into the rain-shadow: the land changes and you become a guest.", q: "How did it feel to arrive in someone's home?", missing: ["POV where green turns dry", "Sandalwood wide", "Homestay arrival"],
      scenes: [sc("Into the rain-shadow", "Ride towards Lakkam", "Green hairpin (match to 24 Dec).", "Descent → dry landscape → falls → sandalwood.", "The land changing colour.", "Arriving at the homestay.", "Village night → bike locked at Chinnar.")] },
    "2026-12-27": { time: "2–3 hrs, then the camera away at night", story: "Being led: a guide's knowledge of a dry forest, and a night outside.", q: "What did it feel like to be led instead of leading?", missing: ["Bike left at the edge", "Single-file walking", "Guide reading signs", "Night ambience 3–5 min", "Fire wide"],
      scenes: [sc("Chinnar forest", "Guided forest trek", "Engine off, silence, forest rises.", "Briefing → walking → signs → river.", "The guide showing you what you'd missed.", "Camp and fire.", "Night sound → dawn chorus.")] },
    "2026-12-28": { time: "1 hr", story: "Walking out: what stays with you after a night in the forest.", q: "What stayed with me from the forest?", missing: ["Dawn at camp", "Dawn chorus", "Walking out"], scenes: [] },
    "2026-12-29": { time: "1.5–2 hrs", story: "Nature as livelihood: people who live directly from the land.", q: "Where did I feel welcome, and where like a tourist?", missing: ["Village wide", "One task start to finish", "Lunch top-down", "Host conversation (if welcomed)"],
      scenes: [sc("Kanthalloor village", "Guided village", "Terraces at dawn.", "Walk → work → food.", "One task, start to finish.", "Evening with hosts.", "Goodbye; road back.")] },
    "2026-12-30": { time: "45 min", story: "The return: the same road, seen differently.", q: "What looks different on the way back?", missing: ["Matched framing to 26 Dec"], scenes: [] },
    "2026-12-31": { time: "45 min", story: "A temporary community celebrates.", q: "What makes a group of strangers feel like a community?", missing: ["Fire/gathering wide", "Party ambience and the quiet after"], scenes: [] },
    "2027-01-01": { time: "30 min", story: "Halfway: looking back at the first piece to camera.", q: "What has changed since 14 December?", missing: ["Halfway PTC", "All cards backed up and verified"], scenes: [] },
    "2027-01-02": { time: "1 hr", story: "Mountains to spice country: changing ecology from the saddle.", q: "What did I notice changing along the road?", missing: ["POV descent", "Viewpoint tea break"], scenes: [] },
    "2027-01-03": { time: "2–3 hrs", story: "Wildness you can't control: patience, absence, surrender.", q: "What can wild places teach us when we stop trying to control the experience?", missing: ["Pre-dawn kit", "Entering the reserve", "Raft on the lake", "Lake ambience", "PTC afterwards"],
      scenes: [sc("Periyar trek and raft", "Guided forest trek", "Pre-dawn kit, leech socks.", "Gate → trail → guide → lake.", "Waiting on the raft; the animal that doesn't appear.", "Raft returning; ripples.", "Ghat road down to the lowlands.")] },
    "2027-01-04": { time: "1–1.5 hrs", story: "Mountains become water: the long descent to the backwaters.", q: "How does my body feel coming down from the mountains?", missing: ["3 static landscape frames on the way", "First sight of water", "Sunset wide", "Evening ambience"],
      scenes: [sc("Down to the backwaters", "Ride towards the lowlands", "Last hairpin POV.", "Rubber → paddy → canal: three static frames.", "First sight of water.", "Sunset silhouette.", "Night frogs → dawn paddle.")] },
    "2027-01-05": { time: "2 hrs (most of it at dawn)", story: "Stillness on water and lives shaped by it.", q: "What does stillness feel like after weeks of moving?", missing: ["Dawn mist", "Paddle slow motion", "Over-shoulder of the guide", "Boatman conversation (if willing)", "Paddles and birds ambience"],
      scenes: [sc("Dawn canoe", "canoe", "Black, paddle sound, mist.", "Boarding → canals → birds → bank life.", "One long, still shot, no music.", "Landing; the boatman's hands.", "Afternoon rest → sunset walk.")] },
    "2027-01-06": { time: "1 hr", story: "The motorbike chapter ends: the last ride and handing back the keys.", q: "What is Kerala leaving me with?", missing: ["Last-ride POV", "Keys handed back (mirror of 16 Dec)", "Walking away from the bike", "Kerala PTC"],
      scenes: [sc("The last ride", "Return motorbike", "Packing the bike for the last time.", "Last POV → arrival → inspection.", "Keys leaving your hand.", "Walking away from the bike.", "Plane window; Goa sound under black.")] },
    "2027-01-07": { time: "45 min", story: "Stopping: the road ends at the sea.", q: "What does rest feel like in my body?", missing: ["Feet in surf", "Waves 60s", "Sunset PTC"], scenes: [] },
    "2027-01-08": { time: "None (or one frame)", story: "A day to experience, not document.", q: "What did I notice without a camera?", missing: [], scenes: [] },
    "2027-01-09": { time: "30 min", story: "Open to the unexpected.", q: "Who did I meet today?", missing: [], scenes: [] },
    "2027-01-10": { time: "Review, don't film", story: "Catch up: log footage, find gaps, rest.", q: "What's missing from the film so far?", missing: ["Footage log up to date", "Gaps noted for Arambol"], scenes: [] },
    "2027-01-11": { time: "30 min", story: "From quiet to community.", q: "What am I hoping for from the community days?", missing: ["Arrival wide"], scenes: [] },
    "2027-01-12": { time: "1 hr", story: "First impressions of the alternative community.", q: "What draws people here?", missing: ["Beach and cliffs establishing", "Beach & drums ambience"], scenes: [] },
    "2027-01-13": { time: "1 hr if a workshop is on", story: "Movement and the body.", q: "What did my body learn today?", missing: [], scenes: [] },
    "2027-01-14": { time: "1 hr if it's offered", story: "A facilitator's view.", q: "What's the difference between healing and feeling good?", missing: [], scenes: [] },
    "2027-01-15": { time: "1 hr", story: "Ritual and music at sunset.", q: "When did I feel part of it, and when an observer?", missing: ["Sunset gathering sound", "Consenting wide"],
      scenes: [sc("Sunset gathering", "", "Drums under black.", "Arrivals → circle → details → faces (consenting).", "A moment of genuine connection.", "Sun down, crowd thinning.", "Quiet walk home.")] },
    "2027-01-16": { time: "None", story: "An unfilmed day.", q: "What was it like not filming?", missing: [], scenes: [] },
    "2027-01-17": { time: "30 min", story: "Nature in Goa: away from the scene.", q: "Where's the wild here?", missing: [], scenes: [] },
    "2027-01-18": { time: "45 min", story: "Fellow travellers: why are they here?", q: "What are other people looking for?", missing: [], scenes: [] },
    "2027-01-19": { time: "1 hr", story: "Local Goan life alongside the traveller scene.", q: "Whose community is this?", missing: ["A local perspective (if welcomed)"], scenes: [] },
    "2027-01-20": { time: "30 min", story: "Belonging between strangers.", q: "Can belonging emerge between strangers?", missing: ["Community reflection PTC"], scenes: [] },
    "2027-01-21": { time: "1 hr", story: "Goodbyes and the last sunset in Goa.", q: "What am I taking home from Goa?", missing: ["Goodbyes (with consent)", "Last sunset", "Final Goa PTC", "All cards backed up"], scenes: [] },
    "2027-01-22": { time: "1 hr", story: "Back where it began: the same waterfront, a different person.", q: "What has changed since I last stood here?", missing: ["Same waterfront frame as 15 Dec", "PTC: back where it began"],
      scenes: [sc("Return to Kochi", "", "Same framing as the first waterfront wide (match cut).", "Nets, streets, you walking.", "The PTC: what's changed.", "Sunset on the nets.", "Night; the airport.")] },
    "2027-01-23": { time: "45 min", story: "Going home with more questions than answers.", q: "What has changed in how I understand healing, belonging and nature?", missing: ["Final PTC", "Airport walk (mirror of 14 Dec)", "Final backups"], scenes: [] },
  };

  /* ---------- Shots ----------
     Per day: [stage, tier, title, framing, movement, camera, audio, edit purpose, kit, solo, link, description, safety, motif]
     stage A–F (see STAGES in film.js). tier e = Essential, s = Supporting, c = Creative.
     camera: x4 | iphone | mic (iPhone + external mic) | either. solo: y = alone, s = set up and walk into frame, h = needs a helper.
     kit: position · lens · frame rate · clip length. link: matches an activity title on that day. */
  const days = {
    "2026-12-14": [
      ["A", "s", "Doorway: the bag waiting by the door", "Wide", "Static", "x4", "Room tone", "Opening image; threshold motif", "Floor level · single lens · 25fps · 10s", "y", "Travel to India", "Quiet, early, before anything happens.", "", "roads"],
      ["B", "e", "Hands packing cameras, mic, cards and helmet", "Close-up", "Static (overhead)", "iphone", "Foley: zips, clips, cases", "Build anticipation; introduces the kit", "Overhead on a chair · 1× · 25fps · 20s", "y", "Travel to India", "Pack slowly for the camera once, then pack properly.", "", "hands"],
      ["C", "s", "Airport: walking away down the concourse", "Medium", "Static", "x4", "Terminal ambience", "Departure; leaving the familiar", "Bag-height on a bench · single lens · 25fps · 15s", "s", "Travel to India", "", "Don't film at security, passport control or of staff.", "roads"],
      ["E", "e", "Piece to camera: why I'm going", "Piece to camera", "Static", "x4", "Clean voice (external mic)", "The film's opening question; possible voiceover; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 2–3 min", "s", "Record first reflections", "Unscripted: the question you're carrying, what you expect, what you're afraid of. Record before you land: it can't be redone later.", "", "faces"],
      ["E", "s", "Voice note in transit: half-asleep thoughts", "Sound only", "Static", "iphone", "Voice, plane hum", "Raw voiceover material", "Phone in hand · 1–2 min", "y", "Record first reflections", "", "", ""],
      ["D", "c", "Plane window: ground falling away, clouds", "Close-up", "Static", "iphone", "Engine drone", "Transition into a new world", "Lens against the window · 1× · 25fps · 20s (or timelapse)", "y", "Travel to India", "Hold the phone against the glass to kill reflections.", "", "roads"],
    ],
    "2026-12-15": [
      ["A", "e", "Taxi window: first streets of Kochi", "POV", "Handheld", "osmo", "Horns, autos, open-window street sound", "Cold open; first sensory hit", "Window, steadied on the door · Osmo gimbal · 25fps · 30–60s", "y", "Breakfast and settle in", "Roll for longer than you think: you'll want the moment something unexpected passes.", "", "roads"],
      ["C", "s", "First steps outside: feet on the street", "Close-up", "Static", "osmo", "Footsteps, street", "Arrival; feet motif begins", "Ground level · Osmo gimbal · 25fps · 10s", "s", "Breakfast and settle in", "", "", "feet"],
      ["A", "e", "Waterfront wide: people, nets, ships on the horizon", "Wide", "Static", "x4", "Waterfront ambience", "Establish place: old and new on one horizon", "Sea wall, chest height · single lens · 25fps · 15s", "y", "Fort Kochi waterfront", "Hold 10+ seconds. Then a second version with you walking through.", "", ""],
      ["A", "s", "Ferries and container ships (old and new)", "Wide", "Static", "iphone", "Ship horns", "Contrast: traditional and contemporary", "Sea wall · 2× · 25fps · 10s", "y", "Fort Kochi waterfront", "", "", "water"],
      ["D", "e", "Fishing nets: one full counterweight lift", "Medium", "Static", "x4", "Ropes creaking, crew calling", "Centrepiece action; held without cuts", "Waterfront, chest height · single lens · 25fps · 45–60s", "y", "fishing nets", "Let a whole lift play out. Ask the crew first.", "Stay clear of ropes and the counterweight; a tip is often expected for close filming.", "hands"],
      ["D", "e", "Hands on the ropes and stones", "Extreme close-up", "Handheld", "osmo", "Rope strain, voices", "Hands motif; texture of labour", "Arm's length · Osmo gimbal · 50fps · 10s", "y", "fishing nets", "Only with the crew's OK.", "", "hands"],
      ["D", "s", "Walk-and-reveal along the nets", "Medium", "Tracking", "x4", "Footsteps, waves", "You in the place, third person", "Selfie stick at head height · 360 · 25fps · 30s", "y", "fishing nets", "Walk past the nets slowly; reframe in Studio.", "", "feet"],
      ["D", "e", "Street food: hands preparing", "Close-up", "Static", "osmo", "Sizzle, voices", "Senses; human scale", "Counter height · Osmo gimbal · 50fps · 15s", "y", "Lunch", "Ask, buy, then film.", "", "hands"],
      ["A", "s", "Streets: bicycles, autos, colonial facades", "Wide", "Static", "x4", "Street ambience", "Sense of place", "Doorway · single lens · 25fps · 10s each, 3–4 frames", "y", "streets", "", "", ""],
      ["D", "s", "You, slightly lost, checking a map", "Medium", "Static", "x4", "Street", "Honest outsider moment", "Wall or bin · single lens · 25fps · 20s", "s", "streets", "Don't fake it; just film the real moment you check directions.", "", "faces"],
      ["D", "c", "Nets silhouetted against the sunset", "Silhouette", "Static", "iphone", "Waves, crows", "Closing image of the day; possible bookend", "Low on the sea wall · 2× · 25fps · 20s", "y", "Sunset", "Expose for the sky.", "", "water"],
      ["A", "e", "Waterfront ambience (60s, no talking)", "Sound only", "Static", "mic", "Clean 60s ambience", "Sound bed and transitions", "Mic away from wind · 60s", "y", "Fort Kochi waterfront", "", "", "listening"],
      ["A", "s", "Street and café ambience (60s)", "Sound only", "Static", "mic", "Clean 60s ambience", "Sound bed", "60s", "y", "cafés", "", "", "listening"],
      ["E", "e", "First impressions piece to camera at dusk", "Piece to camera", "Static", "x4", "Clean voice", "Arrival reflection; iPhone + mic for sound, one clap to sync", "Sea-wall bench, eye level · single lens · 25fps · 1–2 min", "s", "Sunset", "Observations only: what you can see, hear and smell. Save conclusions.", "", "faces"],
      ["F", "s", "Walking away into the evening street", "Wide", "Static", "x4", "Street at night", "Natural exit from the day", "Bench height · single lens · 25fps · 15s", "s", "Dinner", "", "", "roads"],
    ],
    "2026-12-16": [
      ["A", "e", "Mattancherry street wide: warehouses and carts", "Wide", "Static", "x4", "Market ambience", "Establish the market", "Step or doorway · single lens · 25fps · 15s", "y", "Mattancherry", "", "", ""],
      ["D", "e", "Spice sacks: hands scooping", "Extreme close-up", "Static", "iphone", "Scoops, rustle, scales", "Texture, colour, hands motif", "Sack height · 2× · 50fps · 10s", "y", "Mattancherry", "Ask the trader first.", "", "hands"],
      ["D", "s", "Trader at work, observed", "Medium", "Handheld", "osmo", "Bargaining, voices", "Human scale", "Chest height · Osmo gimbal · 25fps · 30s", "y", "Mattancherry", "Watch before filming. Let actions finish.", "", "faces"],
      ["D", "c", "Colour montage: six 3-second details", "Close-up", "Handheld", "osmo", "Wild sound", "Montage material", "Close · Osmo gimbal · 25fps · 3s each", "y", "Mattancherry", "", "", ""],
      ["A", "e", "Spice market ambience (60s)", "Sound only", "Static", "mic", "Clean 60s ambience", "Sound bed", "60s", "y", "Mattancherry", "", "", "listening"],
      ["B", "e", "Meeting the bike: slow walk-around", "Medium", "Handheld", "x4", "Ambient, owner's voice", "Introduce the second main character", "Chest height · single lens · 25fps · 30s", "y", "Collect and inspect", "Doubles as your rental condition record: film scratches, tyres, odometer.", "", ""],
      ["B", "e", "Keys in hand", "Extreme close-up", "Static", "iphone", "Key jingle", "Motif: will be mirrored when you hand them back on 6 Jan", "Hand height · 2× · 25fps · 8s", "s", "Collect and inspect", "", "", "hands"],
      ["B", "s", "Checking tyres, chain and lights", "Close-up", "Handheld", "osmo", "Foley", "Preparation", "Low · Osmo gimbal · 25fps · 5s each", "y", "Collect and inspect", "", "", "hands"],
      ["B", "s", "Fitting and testing the GoPro bike mount", "Close-up", "Static", "iphone", "Clicks, straps", "Behind the scenes; shows the craft", "Seat height · 1× · 25fps · 15s", "y", "Test ride", "", "Check every mount twice; use a tether.", ""],
      ["C", "e", "First ignition: console and exhaust", "Close-up", "Static", "iphone", "Clean engine start", "Ignition motif: departure", "Bike-seat level · 1× · 25fps · 10s", "s", "Test ride", "Two takes: console, then exhaust.", "", "roads"],
      ["D", "e", "Test ride: static camera, you ride through frame", "Wide", "Static", "x4", "Pass-by engine sound", "Shows you riding without an operator", "Wall off the road, knee height · single lens · 25fps · ride past 2–3 times", "s", "Test ride", "Ride at normal speed; collect the camera on foot.", "Quiet street only; camera off the carriageway.", "roads"],
      ["D", "s", "Bike-mount POV test clip (2 min)", "POV", "Mounted", "gopro", "Wind check", "Tests the mount; usable city footage", "Bike mount, set while stopped · wide · 25fps · 2 min", "y", "Test ride", "", "Start recording before you set off. Never adjust while moving.", "roads"],
      ["B", "s", "Offline maps and supplies", "Close-up", "Static", "iphone", "Shop ambience", "Preparation", "Table · 1× · 25fps · 10s", "y", "offline maps", "", "", ""],
      ["F", "e", "Kit flat-lay for tomorrow", "Close-up", "Static (overhead)", "iphone", "Room tone", "Transition into the riding chapter", "Overhead · 0.5× · 25fps · 10s", "y", "Dinner and pack", "", "", "hands"],
      ["E", "s", "Night piece to camera: nerves about riding", "Piece to camera", "Static", "mic", "Clean voice", "Tension before the first ride", "Bed/desk, eye level · 1× · 25fps · 1 min", "s", "Dinner and pack", "Honest about fear and excitement.", "", "faces"],
    ],
    "2026-12-17": [
      ["B", "e", "Strapping luggage to the bike", "Close-up", "Static", "iphone", "Straps, buckles", "Motorbike sequence: preparation", "Seat level · 1× · 25fps · 15s", "s", "Breakfast and depart", "", "", "hands"],
      ["B", "s", "Helmet on, visor down", "Close-up", "Static", "iphone", "Helmet click", "Ritual before riding", "Mirror or seat level · 1× · 25fps · 8s", "s", "Breakfast and depart", "", "", "faces"],
      ["C", "e", "Leaving Kochi: bike rides out of frame", "Wide", "Static", "x4", "Engine fading", "Exit-frame for a clean cut", "Off-road ledge, knee height · single lens · 25fps · 15s", "s", "Breakfast and depart", "Ride out, stop safely, walk back for the camera.", "Set the camera where nobody will trip over or take it.", "roads"],
      ["D", "e", "POV: the city thins into palms", "POV", "Mounted", "gopro", "Engine and wind", "Geographical progression", "Bike mount, set while stopped · wide · 25fps · 3–5 min", "y", "Breakfast and depart", "Record at landscape changes only, not the whole ride.", "Start before setting off; never touch it while moving.", "roads"],
      ["D", "s", "Periyar River at Kalady", "Wide", "Static", "x4", "River", "Water motif; spirituality on the river", "Bank · single lens · 25fps · 15s", "y", "Kalady", "", "", "water"],
      ["D", "s", "Temple exterior and ghats, only where allowed", "Medium", "Static", "iphone", "Bells, chanting at a distance", "Spiritual landscape", "Respectful distance · 1–2× · 25fps · 15s", "y", "Kalady", "", "Ask before filming in temple grounds; never film rituals or worshippers without permission.", "listening"],
      ["D", "c", "Roadside chai: tea pouring", "Extreme close-up", "Static", "iphone", "Pour, chatter", "Roadside stop texture", "Counter · 2× · 50fps · 8s", "y", "Lunch", "", "", "hands"],
      ["D", "s", "Ezhattumugham: river and forest edge", "Wide", "Static", "x4", "River", "Entering forest country", "Riverbank · single lens · 25fps · 15s", "s", "Ezhattumugham", "", "Stay away from the water's edge with kit.", "water"],
      ["D", "e", "River ambience (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bridge to the falls", "60s", "y", "Ezhattumugham", "", "", "listening"],
      ["F", "e", "Arrival: engine off, helmet off", "Medium", "Static", "x4", "Engine cut to silence", "Scene ending; relief", "Seat level · single lens · 25fps · 20s", "s", "Ride and check in", "", "", "faces"],
      ["E", "s", "Helmet-off reflection (30s)", "Piece to camera", "Static", "x4", "Clean voice", "First-ride reflection; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 30s", "s", "Ride and check in", "", "", "faces"],
      ["A", "s", "Evening forest ambience (60s)", "Sound only", "Static", "mic", "Insects, birds", "Night bed", "60s", "y", "Relax and explore", "", "", "listening"],
    ],
    "2026-12-18": [
      ["A", "e", "Athirappilly Falls: full wide, held", "Wide", "Static", "x4", "Roar", "Scale and awe", "Viewpoint rail · single lens · 25fps · 20s", "y", "Athirappilly Waterfalls", "", "Stay behind the barriers.", "water"],
      ["A", "e", "You tiny against the falls", "Wide", "Static", "x4", "Roar", "Scale with a human figure", "Viewpoint · single lens · 25fps · 20s", "s", "Athirappilly Waterfalls", "Set the iPhone, walk to the rail, stand still.", "Stay behind the barriers.", "solitude"],
      ["D", "e", "Water texture in slow motion", "Close-up", "Static", "iphone", "Water", "Water motif", "Rail · 2× · 50fps · 10s", "y", "Athirappilly Waterfalls", "", "", "water"],
      ["D", "s", "Mist on forest leaves", "Close-up", "Handheld", "osmo", "Spray", "Texture", "Close · Osmo gimbal · 25fps · 8s", "y", "Athirappilly Waterfalls", "", "", "trees"],
      ["D", "e", "Your face watching, not talking (60s)", "Medium", "Static", "x4", "Roar", "Attention as the subject: awe", "Rail at eye level · single lens · 25fps · 60s", "s", "Athirappilly Waterfalls", "", "", "stillness"],
      ["A", "e", "Falls sound at three distances (60s each)", "Sound only", "Static", "mic", "Close, mid, far", "Sound bridge and design", "3 × 60s", "y", "Athirappilly Waterfalls", "", "", "listening"],
      ["E", "s", "Piece to camera: what this did to my attention", "Piece to camera", "Static", "x4", "Clean voice (away from roar)", "Optional reflection; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1 min", "s", "Athirappilly Waterfalls", "Or skip: sometimes silence is the reflection.", "", "faces"],
      ["D", "e", "Neriamangalam Bridge: bike crosses (static)", "Wide", "Static", "x4", "Pass-by", "Crossing a threshold", "From the bank · single lens · 25fps · 20s", "s", "Neriamangalam Bridge", "", "Film from the bank or a safe pull-in. Never stop on the bridge.", "roads"],
      ["D", "s", "Hairpins climbing: POV segment", "POV", "Mounted", "gopro", "Engine labouring", "The climb", "Bike mount, set while stopped · wide · 25fps · 3 min", "y", "Ride towards Neriamangalam", "", "Never adjust while riding.", "roads"],
      ["D", "c", "Roadside waterfall: bike in foreground", "Wide", "Static", "x4", "Falls", "Postcard frame with story", "Pull-in · single lens · 25fps · 10s", "y", "Cheeyappara", "", "Park well off the road.", "water"],
      ["D", "s", "Spice plantation: cardamom and pepper in hand", "Close-up", "Handheld", "osmo", "Guide's voice", "Senses, livelihood", "Close · Osmo gimbal · 25fps · 10s", "y", "Spice plantation", "", "", "hands"],
      ["D", "e", "First tea hills: stop, look out", "Wide", "Static", "x4", "Wind", "Landscape change: lowland to highland", "Roadside ledge · single lens · 25fps · 20s", "s", "Ride to Munnar", "Walk into frame and just look.", "Pull completely off the road.", "solitude"],
      ["F", "e", "Arrival at Monkey Tribe", "Medium", "Static", "x4", "Engine cut, voices", "New chapter: the hills", "Seat level · single lens · 25fps · 15s", "s", "Ride to Munnar", "", "", ""],
    ],
    "2026-12-19": [
      ["B", "s", "Backup routine: cards, laptop, drive", "Close-up", "Static (overhead)", "iphone", "Clicks, typing", "Honest behind-the-scenes; modern life", "Overhead · 1× · 25fps · 15s", "y", "Editing", "", "", "hands"],
      ["A", "e", "Tea hills in morning light (timelapse)", "Wide", "Timelapse", "x4", "Dawn birds (record separately)", "Establish the hills; time passing", "Wall or tripod · single lens · timelapse 10 min", "y", "Tea landscapes", "", "", "trees"],
      ["D", "e", "Tea pluckers at work, from a respectful distance", "Wide", "Static", "iphone", "Distant voices", "The labour behind the landscape", "Roadside · 2× · 25fps · 20s", "y", "Tea landscapes", "Ask before any closer shots.", "Tea work is labour, not scenery. Don't film people who say no or look away.", "hands"],
      ["D", "s", "Feet on red earth between the rows", "Close-up", "Tracking", "x4", "Footsteps", "Feet motif", "Low on a stick · 360 · 25fps · 15s", "y", "Tea landscapes", "", "", "feet"],
      ["D", "s", "Hostel common area (with consent)", "Medium", "Static", "x4", "Conversations", "Temporary community", "Shelf or corner · single lens · 25fps · 2–3 min", "y", "Relax and socialise", "Ask the group once; then forget the camera.", "", "faces"],
      ["E", "c", "One line on cultivated vs wild land", "Piece to camera", "Static", "x4", "Clean voice", "Theme seed; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 30s", "s", "Relax and socialise", "", "", ""],
    ],
    "2026-12-20": [
      ["A", "s", "Hike or village: establishing wide", "Wide", "Static", "x4", "Ambience", "Establish the day", "Trailhead · single lens · 25fps · 10s", "y", "Hike", "", "", ""],
      ["C", "s", "Walking away up the path", "Wide", "Static", "x4", "Footsteps fading", "Entering the landscape", "Rock, knee height · single lens · 25fps · 20s", "s", "Hike", "", "", "feet"],
      ["D", "e", "Sit spot: locked-off wide, you in frame (10 min)", "Wide", "Static", "x4", "Ambient", "Stillness; time compression later", "Rock or tripod · single lens · 25fps · whole sit", "s", "Sit spot", "Walk in, sit, and don't think about the camera.", "", "stillness"],
      ["A", "e", "Sit-spot sound: 3–5 min uninterrupted", "Sound only", "Static", "mic", "Clean ambience", "Atmosphere for the most contemplative scene", "3–5 min", "y", "Sit spot", "", "", "listening"],
      ["D", "c", "Macro: insects, lichen, light", "Extreme close-up", "Static", "iphone", "Ambient", "What stillness reveals", "Close · 2× · 50fps · 8s each", "y", "Sit spot", "", "", "trees"],
      ["E", "e", "Voice note straight after the sit spot", "Sound only", "Static", "iphone", "Voice", "Voiceover material", "1–2 min", "y", "Sit spot", "What did ten minutes of stillness show you?", "", "listening"],
    ],
    "2026-12-21": [
      ["B", "s", "Goodbyes at Monkey Tribe (with consent)", "Medium", "Handheld", "x4", "Voices", "End of the first temporary community", "Chest height · single lens · 25fps · 20s", "y", "Pack and check out", "", "", "faces"],
      ["D", "s", "Short ride framed by tea", "Wide", "Static", "x4", "Pass-by", "Movement in landscape", "Roadside ledge · single lens · 25fps · 15s", "s", "Ride to Freedom House", "", "Camera well off the road.", "roads"],
      ["C", "s", "Arrival at Freedom House", "Medium", "Static", "x4", "Ambience", "New base", "Seat level · single lens · 25fps · 15s", "s", "check in", "", "", ""],
      ["D", "c", "Plantation paths: walking POV", "POV", "Tracking", "x4", "Footsteps, birds", "Texture", "Stick at head height · 360 · 25fps · 30s", "y", "Plantation paths", "", "", "feet"],
    ],
    "2026-12-22": [
      ["B", "e", "Boots laced, water, pack", "Close-up", "Static", "iphone", "Laces, zips", "Preparation", "Floor level · 1× · 25fps · 10s each", "y", "Breakfast and prepare", "", "", "feet"],
      ["C", "e", "Meeting the guide: route explained", "Medium", "Handheld", "x4", "Voices", "Introduce the guide", "Chest height · single lens · 25fps · 30s", "y", "meeting point", "Ask before filming; note consent.", "", "faces"],
      ["A", "e", "Trailhead: grassland with the peak", "Wide", "Static", "x4", "Wind, birds", "Establish the climb", "Rock · single lens · 25fps · 15s", "y", "Chokramudi", "", "", ""],
      ["C", "s", "Walking away up the trail", "Wide", "Static", "x4", "Footsteps fading", "Entering the experience", "Rock, knee height · single lens · 25fps · 20s", "s", "Chokramudi", "Ask the guide if they mind waiting 30 seconds.", "", "feet"],
      ["D", "e", "Following the guide", "Medium", "Tracking", "x4", "Footsteps, breath", "Journey; being led", "Stick behind at head height · 360 · 25fps · 30s", "y", "Chokramudi", "", "Keep a hand free on steep sections.", "feet"],
      ["D", "e", "Guide points something out, then what they point at", "Medium", "Handheld", "x4", "Guide's voice", "Shot/reverse: their knowledge, your attention", "Chest height · single lens · 25fps · 10s each", "y", "Chokramudi", "", "", "listening"],
      ["D", "s", "Feet on rock and grass", "Close-up", "Tracking", "x4", "Footsteps", "Feet motif; effort", "Low on a stick · 360 · 25fps · 10s", "y", "Chokramudi", "", "", "feet"],
      ["D", "e", "Summit: 360 with you in frame", "Wide", "Static", "x4", "Wind", "The payoff; scale", "Stick planted · 360 · 25fps · 30s", "s", "Chokramudi", "", "No filming near exposed edges.", "solitude"],
      ["D", "c", "Clouds over the ridges (timelapse)", "Wide", "Timelapse", "x4", "—", "Time, weather", "Rock · single lens · timelapse 5 min", "y", "Chokramudi", "", "", ""],
      ["A", "e", "Summit wind and silence (60s)", "Sound only", "Static", "mic", "Clean 60s (wind muff on)", "Sound bed for the summit", "60s", "y", "Chokramudi", "", "", "listening"],
      ["E", "e", "Piece to camera at the top", "Piece to camera", "Static", "x4", "Clean voice", "What slowing down allows me to notice; iPhone + mic for sound, one clap to sync", "Eye level, back to the view · single lens · 25fps · 1–2 min", "s", "Chokramudi", "", "", "faces"],
      ["D", "e", "Guide conversation on the descent (if they agree)", "Interview", "Handheld", "mic", "Clean dialogue", "Another voice; local relationship with the hills", "Walk-and-talk · 0.5× · 25fps · as long as it flows", "y", "Chokramudi", "", "Only on easy ground.", "listening"],
      ["F", "s", "Walking out; boots off", "Close-up", "Static", "iphone", "Laces, sighs", "Closing the scene", "Floor level · 1× · 25fps · 10s", "y", "Return and lunch", "", "", "feet"],
    ],
    "2026-12-23": [
      ["A", "s", "Light through the canopy (slow tilt)", "Wide", "Tilt", "osmo", "Forest", "Establish the forest", "Handheld, slow · Osmo gimbal · 25fps · 10s", "y", "forest walk", "", "", "trees"],
      ["D", "e", "Hands on bark, moss and water", "Extreme close-up", "Static", "iphone", "Touch Foley", "Hands motif", "Close · 2× · 50fps · 8s each", "s", "forest walk", "", "", "hands"],
      ["D", "e", "Stream: water over stones, slow motion", "Close-up", "Static", "osmo", "Water", "Water motif", "Rock · Osmo gimbal · 50fps · 10s", "y", "Stream", "", "Keep kit away from the edge.", "water"],
      ["D", "c", "Half-submerged stream shot", "Close-up", "Static", "x4", "Underwater burble", "Creative texture", "At the waterline · 360 · 25fps · 20s", "y", "Stream", "Only if your camera's waterproof rating allows.", "Only in calm, shallow water.", "water"],
      ["D", "s", "Journaling by the water (over-shoulder)", "Over-shoulder", "Static", "x4", "Pen, water", "Reflection made visible", "Behind you, shoulder height · single lens · 25fps · 30s", "s", "Reading and journaling", "", "", "stillness"],
      ["A", "e", "Stream: 60s close, 60s wider", "Sound only", "Static", "mic", "Clean ambience", "Sound bed", "2 × 60s", "y", "Stream", "", "", "listening"],
      ["E", "e", "Piece to camera by the water", "Piece to camera", "Static", "x4", "Clean voice (away from the water)", "Wilderness psychotherapy thread; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Stream", "Try the wilderness psychotherapy question for Munnar.", "", "faces"],
    ],
    "2026-12-24": [
      ["B", "s", "Morning mist from the guesthouse: riding weather?", "Wide", "Static", "x4", "Dawn", "Anticipation", "Window/balcony · single lens · 25fps · 15s", "y", "Breakfast", "", "", ""],
      ["C", "e", "Engine start in the cold", "Close-up", "Static", "iphone", "Ignition", "Departure", "Seat level · 1× · 25fps · 10s", "s", "Lockhart Gap", "", "", "roads"],
      ["D", "e", "Bike emerging from the mist (static)", "Wide", "Static", "x4", "Engine approaching", "Signature image", "Well off the road at a bend · single lens · 25fps · 30s", "s", "Lockhart Gap", "", "Mist cuts visibility: wear hi-vis, set the camera well off the road, don't do repeat passes in heavy mist.", "roads"],
      ["D", "e", "POV: switchbacks through tea (3 × 2 min)", "POV", "Mounted", "gopro", "Engine, wind", "Immersion", "Bike mount, set while stopped · wide · 25fps · 3 × 2 min", "y", "Lockhart Gap", "", "Start before riding; never adjust while moving.", "roads"],
      ["D", "e", "Lockhart Gap viewpoint: you walk to the edge", "Wide", "Static", "x4", "Wind", "The view; you in it", "Bike parked in foreground · 360 · 25fps · 20s", "s", "Viewpoints", "", "Stay well back from the drop.", "solitude"],
      ["D", "c", "Hyperlapse along the Gap road (from a pull-in)", "Wide", "Hyperlapse", "x4", "—", "Time compression", "Handheld walk · 360 · hyperlapse 2 min", "y", "Viewpoints", "", "Walk only on the verge, facing traffic.", "roads"],
      ["D", "s", "Village café: chai and conversation", "Medium", "Static", "x4", "Café", "Human pause", "Table · single lens · 25fps · 30s", "y", "Villages and cafés", "", "", "faces"],
      ["A", "s", "Wind at the Gap (60s)", "Sound only", "Static", "mic", "Wind (muff)", "Sound bed", "60s", "y", "Viewpoints", "", "", "listening"],
      ["F", "s", "Return: last light on the bike", "Wide", "Static", "x4", "Engine cooling", "Day ending", "Low · single lens · 25fps · 15s", "y", "Return", "", "", "roads"],
    ],
    "2026-12-25": [
      ["D", "c", "Christmas morning: coffee steam, slow start", "Close-up", "Static", "osmo", "Room tone", "Quiet texture", "Table · Osmo gimbal · 50fps · 10s", "y", "", "", "", "stillness"],
      ["D", "s", "Shared meal at the hostel (with consent)", "Medium", "Static", "x4", "Voices, cutlery", "Temporary community", "Shelf · single lens · 25fps · 2 min", "y", "", "", "", "fire"],
      ["E", "s", "Christmas away from home: loneliness or belonging?", "Piece to camera", "Static", "x4", "Clean voice", "Honest emotional beat; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1 min", "s", "", "Only if it feels natural.", "", "solitude"],
    ],
    "2026-12-26": [
      ["B", "s", "Checking out of Freedom House", "Medium", "Static", "x4", "Voices", "Leaving", "Seat level · single lens · 25fps · 15s", "y", "check out", "", "", ""],
      ["D", "e", "POV: green hills turning dry", "POV", "Mounted", "gopro", "Engine", "Geographical progression into the rain-shadow", "Bike mount, set while stopped · wide · 25fps · 3 min", "y", "Ride towards Lakkam", "Start the clip where the descent begins.", "Never adjust while riding.", "roads"],
      ["C", "c", "Matched framing: a hairpin like 24 Dec", "Wide", "Static", "x4", "Pass-by", "Match cut between green and dry", "Same height and lens as 24 Dec · 25fps · 15s", "s", "Ride towards Lakkam", "", "Well off the road.", "roads"],
      ["D", "s", "Lakkam Waterfalls", "Wide", "Static", "x4", "Falls", "Water motif", "Viewpoint · single lens · 25fps · 15s", "y", "Lakkam Waterfalls", "", "", "water"],
      ["A", "e", "Sandalwood forest: protected trees", "Wide", "Static", "x4", "Dry wind", "Value and protection", "Viewing area · single lens · 25fps · 15s", "y", "Sandalwood", "Sandalwood is protected and guarded.", "Follow the signs; don't touch the trees; no drones.", "trees"],
      ["C", "e", "Arriving at the homestay (with consent)", "Medium", "Static", "x4", "Greeting", "Becoming a guest", "Seat level · single lens · 25fps · 20s", "y", "homestay", "", "", "faces"],
      ["D", "e", "Dinner with hosts: hands and food", "Close-up", "Static", "osmo", "Conversation, cooking", "Hospitality", "Table · Osmo gimbal · 25fps · 15s", "y", "Dinner with hosts", "Ask first; then put the camera down for most of the meal.", "", "hands"],
      ["A", "s", "Village evening (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Village exploration", "", "", "listening"],
      ["E", "s", "Quiet reflection: being a guest", "Piece to camera", "Static", "x4", "Whispered voice", "Theme of belonging; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1 min", "s", "Dinner with hosts", "", "", "faces"],
    ],
    "2026-12-27": [
      ["B", "e", "Bike parked and locked: leaving it behind", "Close-up", "Static", "iphone", "Lock click, engine ticking", "Threshold: leaving the machine", "Seat level · 1× · 25fps · 10s", "y", "Ride to meeting point", "", "", "roads"],
      ["C", "e", "Briefing with the guides (ask first)", "Medium", "Static", "x4", "Voices", "Being led", "Chest height · single lens · 25fps · 30s", "y", "Meet guides", "Ask what can and can't be filmed inside the sanctuary.", "Filming depends on permission; camera fees may apply.", "listening"],
      ["A", "e", "Dry forest wide: scrub, rock, river", "Wide", "Static", "x4", "Heat, insects", "Establish Chinnar", "Rock · single lens · 25fps · 15s", "y", "Guided forest trek", "", "", "trees"],
      ["D", "e", "Walking in single file behind the guides", "Wide", "Tracking", "x4", "Footsteps on dry leaves", "Being led; journey", "Stick at head height · 360 · 25fps · 30s", "y", "Guided forest trek", "", "", "feet"],
      ["D", "e", "Guide reading signs: tracks, scat, broken twigs", "Close-up", "Handheld", "osmo", "Guide's voice", "Traditional ecological knowledge, made visible", "Low · Osmo gimbal · 25fps · 15s", "y", "Guided forest trek", "", "", "listening"],
      ["D", "c", "Wildlife at a distance", "Medium", "Static", "iphone", "Ambient", "Wildness", "Tele · 2–3× · 25fps · as long as it stays", "y", "Continue forest experience", "", "Never approach, follow or bait wildlife.", ""],
      ["D", "e", "Camp: firelight and faces", "Medium", "Static", "iphone", "Fire, voices", "Fire and gathering motif", "Rock at seated height · 1× · 25fps · 2 min", "s", "Settle into camp", "Rest the phone on a rock; low light needs stillness.", "", "fire"],
      ["D", "e", "Community guide conversation (only if offered)", "Interview", "Static", "mic", "Clean dialogue", "The chapter's key voice", "Seated, forest behind · 1× · 25fps · 10–20 min", "h", "Continue forest experience", "Ask at the end of a break.", "Respect anything they don't want recorded.", "listening"],
      ["A", "e", "Night forest at camp: 3–5 min, no talking", "Sound only", "Static", "mic", "Clean ambience", "Night scene; fear and wonder", "3–5 min", "y", "Settle into camp", "", "", "listening"],
      ["E", "e", "Whispered piece to camera by the fire", "Piece to camera", "Static", "mic", "Whispered voice", "Who looks after this forest?", "Eye level · 1× · 25fps · 1 min", "s", "Dinner and rest", "", "", "fire"],
    ],
    "2026-12-28": [
      ["A", "e", "Dawn at camp: first light and mist", "Wide", "Timelapse", "iphone", "—", "A night passed", "Rock · 0.5× · timelapse 10 min", "y", "Complete forest experience", "", "", "trees"],
      ["A", "e", "Dawn chorus (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bridge", "60s", "y", "Complete forest experience", "", "", "listening"],
      ["F", "e", "Walking out of the forest", "Wide", "Static", "x4", "Footsteps", "Leaving", "Path, knee height · single lens · 25fps · 20s", "s", "Complete forest experience", "", "", "feet"],
      ["C", "s", "Reunited with the bike: helmet on again", "Close-up", "Static", "iphone", "Helmet, ignition", "Back to the road", "Seat level · 1× · 25fps · 10s", "s", "Collect motorbike", "", "", "roads"],
      ["D", "s", "Short ride into orchards and terraces", "POV", "Mounted", "gopro", "Engine", "New landscape", "Bike mount, set while stopped · wide · 25fps · 2 min", "y", "Ride to Kanthalloor", "", "Never adjust while riding.", "roads"],
      ["E", "s", "What stayed with me from the forest", "Piece to camera", "Static", "x4", "Clean voice", "Reflection while it's fresh; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Rest and explore", "", "", "faces"],
    ],
    "2026-12-29": [
      ["A", "e", "Village wide: terraces, orchards, mountains", "Wide", "Static", "x4", "Village", "Establish Kanthalloor", "Ledge · single lens · 25fps · 15s", "y", "Guided village", "", "", ""],
      ["D", "e", "Hands picking or sorting produce (with consent)", "Close-up", "Handheld", "osmo", "Picking, rustle", "Nature as livelihood", "Close · Osmo gimbal · 50fps · 10s", "y", "Guided village", "", "", "hands"],
      ["D", "e", "One farm task, start to finish", "Medium", "Static", "x4", "Work sounds, voices", "A complete observational scene", "Chest height · single lens · 25fps · full task", "y", "Guided village", "Better than lots of fragments.", "", "hands"],
      ["D", "s", "Craft or food production", "Close-up", "Handheld", "osmo", "Process Foley", "Local skill", "Close · Osmo gimbal · 25fps · 10s each", "y", "craft or food-production", "", "", "hands"],
      ["D", "e", "Local lunch on a banana leaf (top-down)", "Close-up", "Static (overhead)", "iphone", "Eating, voices", "Food as connection", "Overhead · 0.5× · 25fps · 15s", "y", "Local lunch", "One shot, then eat.", "", "hands"],
      ["D", "e", "Host or farmer conversation (if welcomed)", "Interview", "Static", "mic", "Clean dialogue", "People's relationship with land", "Seated in their space · 1× · 25fps · 10 min", "y", "Conversation with hosts", "", "", "listening"],
      ["A", "s", "Farm and village ambience (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Guided village", "", "", "listening"],
      ["E", "s", "Reflection: nature as work", "Piece to camera", "Static", "x4", "Clean voice", "Theme; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1 min", "s", "Reading, nature walk", "", "", "faces"],
    ],
    "2026-12-30": [
      ["B", "s", "Goodbye to the hosts (with consent)", "Medium", "Static", "x4", "Voices", "Closing the chapter", "Chest height · single lens · 25fps · 15s", "y", "Pack and check out", "", "", "faces"],
      ["D", "e", "Return ride: dry turning green (POV)", "POV", "Mounted", "gopro", "Engine", "Reverse progression", "Bike mount, set while stopped · wide · 25fps · 3 min", "y", "Scenic ride", "", "Never adjust while riding.", "roads"],
      ["D", "c", "Match cut: the same frame as 26 Dec", "Wide", "Static", "x4", "Pass-by", "Same place, different you", "Same spot, height and lens as 26 Dec · 25fps · 15s", "s", "Scenic ride", "", "Well off the road.", "roads"],
      ["F", "s", "Back at Freedom House: familiar faces", "Medium", "Static", "x4", "Greetings", "Belonging", "Seat level · single lens · 25fps · 15s", "y", "Return to Freedom House", "", "", "faces"],
    ],
    "2026-12-31": [
      ["A", "s", "Preparation: lights, fire, food", "Medium", "Handheld", "osmo", "Preparation", "Anticipation", "Chest height · Osmo gimbal · 25fps · 10s each", "y", "New Year's Eve", "", "", "fire"],
      ["D", "e", "Gathering: fire and music (with consent)", "Medium", "Static", "iphone", "Music, voices", "Temporary community", "Shelf or rock · 0.5× · 25fps · 2 min", "y", "New Year's Eve", "Ask the group first.", "", "fire"],
      ["D", "c", "Countdown in one continuous take", "Medium", "Handheld", "osmo", "Crowd", "Shared moment", "Chest height · Osmo gimbal · 25fps · 60s", "y", "New Year's Eve", "", "", "faces"],
      ["A", "s", "Party ambience, then the quiet after", "Sound only", "Static", "mic", "2 × 60s", "Contrast", "2 × 60s", "y", "New Year's Eve", "", "", "listening"],
    ],
    "2027-01-01": [
      ["B", "s", "Backup ritual: cards, drives, laptop", "Close-up", "Static (overhead)", "iphone", "Clicks", "Behind the scenes", "Overhead · 1× · 25fps · 10s", "y", "Back up footage", "", "", "hands"],
      ["E", "e", "Halfway piece to camera", "Piece to camera", "Static", "x4", "Clean voice", "Midpoint of the film; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 2 min", "s", "Rest, read and journal", "Watch your 14 Dec piece to camera first, then record.", "", "faces"],
      ["D", "c", "Slow morning: tea, book, view", "Close-up", "Static", "osmo", "Room tone", "Rest", "Table · Osmo gimbal · 25fps · 10s", "y", "Rest, read and journal", "", "", "stillness"],
    ],
    "2027-01-02": [
      ["B", "s", "Packing the bike in Munnar for the last time", "Close-up", "Static", "iphone", "Straps", "Leaving the hills", "Seat level · 1× · 25fps · 10s", "s", "check out", "", "", "hands"],
      ["D", "e", "POV: descending into spice country", "POV", "Mounted", "gopro", "Engine", "Changing ecology", "Bike mount, set while stopped · wide · 25fps · 3 min", "y", "Scenic motorbike ride", "", "Never adjust while riding.", "roads"],
      ["D", "e", "Viewpoint tea break: steam with the valley behind", "Close-up", "Static", "osmo", "Wind, pour", "Pause in the journey", "Ledge · Osmo gimbal · 50fps · 10s", "y", "Viewpoint and tea break", "", "Park well off the road.", "hands"],
      ["D", "s", "Cardamom estates and spice shops", "Close-up", "Handheld", "osmo", "Shop", "Senses", "Close · Osmo gimbal · 25fps · 8s", "y", "Continue to Kumily", "", "", ""],
      ["A", "s", "Kumily evening street (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Explore town", "", "", "listening"],
    ],
    "2027-01-03": [
      ["B", "e", "Pre-dawn kit: leech socks and boots", "Close-up", "Static", "iphone", "Foley", "Preparation, with humour", "Floor level · 1× · 25fps · 10s", "y", "Breakfast and travel", "", "", "feet"],
      ["C", "e", "Entering the reserve: gate, guards, guides", "Medium", "Static", "x4", "Voices", "Threshold into managed wilderness", "Chest height · single lens · 25fps · 15s", "y", "Guided forest trek", "Ask first.", "Confirm camera permission; stay with the group.", "roads"],
      ["A", "e", "Forest trail: group in single file", "Wide", "Static", "x4", "Footsteps", "Establish", "Ahead on the trail (ask the guide) · 360 · 25fps · 15s", "y", "Guided forest trek", "", "", "feet"],
      ["D", "e", "Guide explaining tracks or calls", "Medium", "Handheld", "x4", "Guide's voice", "Knowledge", "Chest height · single lens · 25fps · 20s", "y", "Guided forest trek", "", "", "listening"],
      ["D", "e", "Boarding the bamboo raft", "Close-up", "Handheld", "osmo", "Water, bamboo", "Entering the water", "Close · Osmo gimbal · 25fps · 10s", "y", "Bamboo rafting", "", "The Osmo is not waterproof: wrist strap on, dry bag ready, skip it if there is spray.", "water"],
      ["D", "e", "The lake from the raft: drowned trees and mist", "POV", "Static", "x4", "Paddles", "Signature image", "Stick, seated · 360 · 25fps · 2 min", "y", "Bamboo rafting", "", "Stay seated; tether the camera.", "water"],
      ["D", "s", "Waiting: your face, the empty water", "Medium", "Static", "x4", "Silence", "Not getting the shot, and that's the story", "Raft level · single lens · 25fps · 30s", "y", "Bamboo rafting", "", "", "stillness"],
      ["D", "c", "Wildlife at a distance (if it appears)", "Medium", "Static", "iphone", "Ambient", "Wildness", "Tele · 2–3× · 25fps", "y", "Bamboo rafting", "", "Never ask the guide to get closer for a shot.", ""],
      ["A", "e", "Dawn chorus and paddles (60s each)", "Sound only", "Static", "mic", "Clean ambience", "Sound bed", "2 × 60s", "y", "Guided forest trek", "", "", "listening"],
      ["D", "s", "Periyar guide conversation (if offered)", "Interview", "Static", "mic", "Clean dialogue", "Community and conservation", "Seated by the lake · 1× · 25fps · 10 min", "y", "Bamboo rafting", "", "", "listening"],
      ["E", "e", "Piece to camera: what I didn't see", "Piece to camera", "Static", "x4", "Clean voice", "Letting go of control; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Dinner and rest", "", "", "faces"],
    ],
    "2027-01-04": [
      ["D", "e", "POV: down the ghat road", "POV", "Mounted", "gopro", "Engine braking", "Mountains to lowlands", "Bike mount, set while stopped · wide · 25fps · 3 min", "y", "Ride towards the lowlands", "", "Never adjust while riding.", "roads"],
      ["D", "e", "Three landscapes on the way: rubber, paddy, canal", "Wide", "Static", "x4", "Ambience each", "Geographical progression montage", "Roadside stops · single lens · 25fps · 10s each", "s", "Continue to Kumarakom", "One stop per landscape, bike in frame.", "Pull completely off the road.", "roads"],
      ["D", "c", "Heat: drinking water, sweat", "Close-up", "Static", "iphone", "Breath", "Body on the road", "Seat level · 1× · 25fps · 8s", "s", "Lunch", "", "", "faces"],
      ["C", "e", "First sight of water: canal and boats", "Wide", "Static", "x4", "Water", "Arrival in the backwaters", "Bank · single lens · 25fps · 15s", "s", "Continue to Kumarakom", "", "", "water"],
      ["A", "e", "Backwater sunset: palms and a canoe in silhouette", "Silhouette", "Static", "iphone", "Evening", "Establish Kumarakom", "Jetty · 2× · 25fps · 20s", "y", "Sunset by the water", "", "", "water"],
      ["A", "e", "Evening backwater ambience (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Sunset by the water", "", "", "listening"],
    ],
    "2027-01-05": [
      ["B", "e", "Pre-dawn: the guide readies the canoe", "Close-up", "Handheld", "osmo", "Water, rope", "Preparation", "Close · Osmo gimbal · 25fps · 15s", "y", "canoe", "", "", "hands"],
      ["A", "e", "Canal at dawn: mist on still water", "Wide", "Static", "x4", "Birds", "Establish", "Seated, low · single lens · 25fps · 20s", "y", "canoe", "", "Wrist strap on, and wipe the lens before each take.", "water"],
      ["D", "e", "Paddle entering the water, slow motion", "Close-up", "Static", "osmo", "Paddle Foley", "Rhythm; water motif", "Gunwale · Osmo gimbal · 50fps · 10s", "y", "canoe", "", "The Osmo is not waterproof: wrist strap on, dry bag ready, skip it if there is spray.", "water"],
      ["D", "e", "Insta360 low over the water, gliding", "POV", "Tracking", "x4", "Water", "Immersion", "Short stick from your seat · 360 · 25fps · 2 min", "y", "canoe", "", "Tether the camera; stay seated; don't lean out.", "water"],
      ["D", "e", "Over-shoulder: the guide and the canal ahead", "Over-shoulder", "Static", "x4", "Paddles", "Being carried", "Seated · single lens · 25fps · 30s", "y", "canoe", "", "", "listening"],
      ["D", "s", "Kingfishers, egrets, fishing nets", "Medium", "Static", "iphone", "Birds", "Life on the water", "Tele · 2–3× · 25fps · 10s each", "y", "canoe", "", "", ""],
      ["D", "s", "Daily life on the banks (with consent)", "Medium", "Static", "iphone", "Village", "People and water", "Respectful distance · 2× · 25fps · 15s", "y", "Village exploration", "", "Ask before filming people or homes.", "faces"],
      ["D", "e", "One long, still shot on the water (no music)", "Wide", "Static", "x4", "Ambience", "Emotional centre", "Seated · single lens · 25fps · 60s+", "y", "canoe", "", "", "stillness"],
      ["D", "e", "Boatman conversation (if willing)", "Interview", "Static", "mic", "Clean dialogue", "Life shaped by water", "On the bank · 1× · 25fps · 10 min", "y", "Village exploration", "", "", "listening"],
      ["A", "e", "Paddles and birds (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "canoe", "", "", "listening"],
      ["E", "e", "Piece to camera: stillness and movement", "Piece to camera", "Static", "x4", "Clean voice", "Reflection; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Reading, editing", "", "", "faces"],
      ["F", "s", "Sunset walk: last light on the water", "Wide", "Static", "x4", "Evening", "Day ending", "Bank · single lens · 25fps · 15s", "s", "Sunset walk", "", "", "water"],
    ],
    "2027-01-06": [
      ["B", "e", "Packing the bike for the last time", "Close-up", "Static", "iphone", "Straps", "Ending begins", "Seat level · 1× · 25fps · 10s", "s", "Breakfast and check out", "", "", "hands"],
      ["D", "e", "Last-ride POV", "POV", "Mounted", "gopro", "Engine", "Final ride", "Bike mount, set while stopped · wide · 25fps · 3 min", "y", "Ride towards Kochi", "", "Never adjust while riding.", "roads"],
      ["F", "e", "Handing back the keys", "Extreme close-up", "Static", "iphone", "Key jingle", "Mirror of 16 Dec", "Hand height · 2× · 25fps · 8s", "h", "Return motorbike", "Ask the owner to hold the phone, or prop it on the counter.", "", "hands"],
      ["F", "e", "Walking away from the bike", "Wide", "Static", "x4", "Street", "End of the motorbike chapter", "Knee height · single lens · 25fps · 20s", "s", "Return motorbike", "", "", "roads"],
      ["E", "e", "Piece to camera: what Kerala is leaving me with", "Piece to camera", "Static", "x4", "Clean voice", "Chapter close; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Return motorbike", "", "", "faces"],
      ["C", "s", "Plane window over the coast", "Close-up", "Static", "iphone", "Engine drone", "Transition to Goa", "Against the window · 1× · 25fps · 15s", "y", "Fly Kochi", "", "", "roads"],
      ["A", "s", "Night arrival in Goa: different sounds", "Sound only", "Static", "iphone", "Night ambience", "Sound bridge into Goa", "60s", "y", "Transfer to Agonda", "", "", "listening"],
    ],
    "2027-01-07": [
      ["A", "e", "Agonda beach: empty morning wide", "Wide", "Static", "x4", "Waves", "Establish Goa", "Sand, low · single lens · 25fps · 20s", "y", "beach walk", "", "", "water"],
      ["D", "e", "Feet in the surf", "Close-up", "Static", "iphone", "Waves", "The road motif ends at the sea", "Low · 1× · 50fps · 10s", "s", "beach walk", "", "", "feet"],
      ["A", "e", "Waves (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "Relax, swim", "", "", "listening"],
      ["E", "e", "Sunset piece to camera: after Kerala", "Piece to camera", "Static", "x4", "Clean voice (wind!)", "Integration begins; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1–2 min", "s", "Beach and quiet reflection", "", "", "faces"],
      ["D", "c", "Silhouette walking at sunset", "Silhouette", "Static", "x4", "Waves", "Closing image", "Sand · single lens · 25fps · 30s", "s", "Beach and quiet reflection", "", "", "solitude"],
    ],
    "2027-01-08": [
      ["D", "c", "One frame only: mat, sea, morning", "Wide", "Static", "x4", "Waves", "A day experienced, not documented", "Sand · single lens · 25fps · 15s", "y", "yoga", "Then put the camera away.", "", "stillness"],
    ],
    "2027-01-09": [
      ["D", "s", "Coastal walk: a nearby beach or village", "Wide", "Static", "x4", "Ambience", "Exploring", "Path · single lens · 25fps · 15s", "y", "Coastal walk", "", "", "feet"],
      ["D", "s", "Market details", "Close-up", "Handheld", "osmo", "Market", "Texture", "Close · Osmo gimbal · 25fps · 5s each", "y", "market", "", "", "hands"],
      ["D", "c", "Keep a camera ready for the unexpected conversation", "Medium", "Handheld", "iphone", "Dialogue", "Unplanned moments", "Whatever's in your hand", "y", "", "Log it as a story moment straight after.", "", "faces"],
    ],
    "2027-01-10": [
      ["B", "c", "Footage review: 30s behind the scenes", "Close-up", "Static", "osmo", "Room tone", "Honest process", "Desk · Osmo gimbal · 25fps · 30s", "y", "", "Review and log footage instead of filming.", "", "hands"],
    ],
    "2027-01-11": [
      ["D", "s", "Window POV: South to North Goa", "POV", "Handheld", "osmo", "Road", "Transition", "Window · Osmo gimbal · 25fps · 30s", "y", "transfer north", "", "", "roads"],
      ["C", "s", "Arrival: first walk to the beach", "Wide", "Static", "x4", "Beach", "New base", "Path · 360 · 25fps · 15s", "s", "Settle into the new base", "", "", "feet"],
    ],
    "2027-01-12": [
      ["A", "e", "Arambol beach and cliffs", "Wide", "Static", "x4", "Beach", "Establish the community chapter", "Cliff path · single lens · 25fps · 20s", "y", "", "", "", ""],
      ["A", "e", "Beach and distant drums (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed", "60s", "y", "", "", "", "listening"],
      ["E", "s", "First impressions of the scene", "Piece to camera", "Static", "x4", "Clean voice", "Expectations; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 1 min", "s", "", "Observations only.", "", "faces"],
    ],
    "2027-01-13": [
      ["D", "s", "Movement workshop: wide of consenting participants", "Wide", "Static", "x4", "Music (with permission)", "Movement and the body", "Edge of the space · 360 · 25fps · 2 min", "y", "", "Ask the facilitator and the group first.", "Film consenting people only.", "faces"],
      ["D", "c", "Feet in sand during movement", "Close-up", "Static", "osmo", "Feet, music", "Feet motif", "Low · Osmo gimbal · 50fps · 10s", "y", "", "", "", "feet"],
    ],
    "2027-01-14": [
      ["D", "e", "Facilitator conversation (if offered)", "Interview", "Static", "mic", "Clean dialogue", "A healer's perspective", "In their space · 1× · 25fps · 15 min", "y", "", "", "", "listening"],
    ],
    "2027-01-15": [
      ["A", "e", "Sunset gathering: drums and crowd (60s)", "Sound only", "Static", "mic", "Clean 60s", "Sound bed for the community scene", "60s", "y", "", "", "", "listening"],
      ["D", "s", "Sunset gathering: wide (consenting or unidentifiable)", "Wide", "Static", "x4", "Drums", "Ritual and music", "Edge, head height · 360 · 25fps · 2 min", "y", "", "", "No close-ups of people who haven't agreed.", "fire"],
      ["D", "c", "Hands on drums", "Close-up", "Handheld", "osmo", "Drums", "Rhythm", "Close · Osmo gimbal · 50fps · 10s", "y", "", "Ask the drummer.", "", "hands"],
    ],
    "2027-01-17": [
      ["D", "c", "Away from the scene: a quieter nature spot", "Wide", "Static", "x4", "Ambience", "Nature in Goa", "Path · single lens · 25fps · 15s", "y", "", "", "", "trees"],
    ],
    "2027-01-18": [
      ["D", "s", "Fellow traveller: why are you here?", "Interview", "Tracking", "mic", "Clean dialogue", "Other seekers", "Walk-and-talk on the beach · 0.5× · 25fps · 10 min", "y", "", "", "", "listening"],
    ],
    "2027-01-19": [
      ["D", "e", "A local Goan perspective (if welcomed)", "Interview", "Static", "mic", "Clean dialogue", "The community that was here first", "Their place · 1× · 25fps · 10 min", "y", "", "", "", "listening"],
      ["D", "s", "Fishing boats in the morning", "Wide", "Static", "x4", "Boats, voices", "Local life", "Beach · single lens · 25fps · 20s", "y", "", "", "", "water"],
    ],
    "2027-01-20": [
      ["E", "e", "Piece to camera: belonging between strangers", "Piece to camera", "Static", "x4", "Clean voice", "Community chapter reflection; iPhone + mic for sound, one clap to sync", "Cliffs, eye level · single lens · 25fps · 2 min", "s", "", "", "", "faces"],
    ],
    "2027-01-21": [
      ["F", "s", "Goodbyes (with consent)", "Medium", "Handheld", "x4", "Voices", "Ending", "Chest height · single lens · 25fps · 15s", "y", "goodbyes", "", "", "faces"],
      ["F", "e", "Last sunset in Goa", "Wide", "Static", "x4", "Waves", "Closing image", "Sand · single lens · 25fps · 30s", "y", "Beach", "", "", "water"],
      ["E", "e", "Final Goa piece to camera", "Piece to camera", "Static", "x4", "Clean voice", "What I'm taking from Goa; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 2 min", "s", "Beach", "", "", "faces"],
    ],
    "2027-01-22": [
      ["A", "e", "Kochi waterfront: the same frame as 15 Dec", "Wide", "Static", "x4", "Waterfront", "Match cut: return", "Same spot, height and lens as 15 Dec · 25fps · 15s", "s", "", "Find your 15 Dec clip and match it.", "", ""],
      ["E", "e", "Piece to camera: back where it began", "Piece to camera", "Static", "x4", "Clean voice", "The film's resolution (or lack of one); iPhone + mic for sound, one clap to sync", "Sea wall · single lens · 25fps · 2–3 min", "s", "", "", "", "faces"],
      ["F", "c", "Nets at sunset, one last time", "Silhouette", "Static", "iphone", "Waves", "Bookend", "Sea wall · 2× · 25fps · 20s", "y", "", "", "", "water"],
    ],
    "2027-01-23": [
      ["E", "e", "Final piece to camera: what am I taking home?", "Piece to camera", "Static", "x4", "Clean voice", "Ending; iPhone + mic for sound, one clap to sync", "Eye level · single lens · 25fps · 2–3 min", "s", "fly home", "Watch your first piece to camera before recording this.", "", "faces"],
      ["F", "e", "Airport: walking away (mirror of 14 Dec)", "Medium", "Static", "x4", "Terminal", "Bookend", "Bag height · single lens · 25fps · 15s", "s", "fly home", "", "Not at security or passport control.", "roads"],
      ["F", "s", "Plane window home", "Close-up", "Static", "iphone", "Engine drone", "Final image", "Against the window · 1× · 25fps · 20s", "y", "fly home", "", "", "roads"],
    ],
  };
  const shots = [];
  Object.entries(days).forEach(([date, list]) => list.forEach(x => shots.push([date, ...x])));

  /* ---------- Motorbike sequences (section 7) ---------- */
  const bike = [
    { name: "Preparing the bike", how: "Tyres, chain, lights, mirrors. Close-ups from seat height, 5s each. Doubles as your safety check." },
    { name: "Packing and checking kit", how: "Overhead flat-lay, then strapping on. Foley: buckles, zips." },
    { name: "Starting the engine", how: "Two takes: console and exhaust. Osmo or iPhone, close. A ritual you can repeat on key days." },
    { name: "Leaving a town or village", how: "Static wide, ride out of frame, stop safely, walk back. Or GoPro on the bike through the last streets." },
    { name: "Mountain roads", how: "Static camera at a bend well off the road; ride through once. Plus a 2–3 min GoPro POV from the bike, not the whole ride." },
    { name: "Changing landscapes", how: "Same framing at each landscape change (bike in foreground, 10s). Edit as a progression montage." },
    { name: "Roadside stalls", how: "Chai pouring close-up, the stall wide, the bike parked. Ask before filming people." },
    { name: "Refuelling", how: "Nozzle and gauge close-up, attendant only with consent. A quick, honest beat." },
    { name: "Navigating", how: "Phone map close-up, you asking directions (observed, with consent), wrong turns kept in." },
    { name: "Rain, mist or weather", how: "Drops on the visor or tank, mist from a static, you pulling on waterproofs. Don't film in heavy rain on the move." },
    { name: "Arriving", how: "Static as you ride in; engine off to silence; helmet off; first look around." },
    { name: "Helmet off: reflection", how: "30 seconds while it's fresh. Not every day." },
  ];
  // What each camera is for.
  const cameras = [
    ["Insta360 X4 Air", "Your main camera: wides, walking, following, riding past, yourself in frame and pieces to camera. Single-lens mode for composed shots; 360 only when you'll reframe. In 360 mode it records everyone around you, so use single lens wherever someone hasn't agreed."],
    ["DJI Osmo Pocket 1", "Close details, hands, food, markets and quiet observation. The Insta360 is too wide for these. Not waterproof, and never on the bike."],
    ["iPhone", "Interviews, anything that needs zoom (wildlife, distant people), timelapses at first light, and dark scenes by fire."],
    ["GoPro", "Lives on the motorbike: short road transitions, towns, weather, mountain and forest roads. Not a handheld camera."],
    ["iPhone + external mic", "Interviews, clean ambience, and sound for pieces to camera: record it alongside the Insta360 and clap once so the two line up."],
  ];
  const cameraNote = "Wipe both Insta360 lenses before every take and carry a spare battery. It is weak after dark. Match cuts need the same camera, lens and height both times. Use 25 fps everywhere, 50 fps for slow motion, and a natural colour setting.";
  const bikeRules = ["Never operate, adjust or look at a camera while riding. Stop fully and safely.", "Set static cameras well off the carriageway, never on bends where traffic can't see you.", "Don't do repeat passes in traffic or mist. One pass is enough.", "Tether every mount; check it every stop.", "Only the GoPro goes on the bike: engine vibration can damage a phone camera or the Osmo's gimbal.", "Set the GoPro's angle before you leave and leave it alone until you stop.", "Travel shots are short: you're showing progression, not the whole road. Record at landscape changes only."];

  /* ---------- Solo filmmaking (section 6) ---------- */
  const solo = [
    ["Static camera, walk into frame", "Set the wide, press record, walk in, do the thing, walk out. Leave 5 seconds empty either side."],
    ["Two angles of one action", "Do it once filmed wide, then repeat it filmed close (lacing boots, pouring tea). Cuts together as if two cameras."],
    ["Wide before close", "Always get the wide first: you can't go back for it once you're in the scene."],
    ["POV", "GoPro on the bike, Insta360 walking at chest height. Shows what you see, not you."],
    ["Self-filming preparation", "Phone propped on a bag or seat for hands, kit and rituals."],
    ["Reflections and silhouettes", "Puddles, windows, mirrors, shadows: you in the shot without facing the lens."],
    ["Foreground framing", "Put leaves, a fence or the bike's mirror in the front of a static shot. Adds depth for free."],
    ["Movement from a static camera", "Things move through a fixed frame: you, traffic, clouds, water. Or a timelapse/hyperlapse."],
    ["Transitions alone", "Walk past the lens to black, exit frame left and enter the next scene frame right, or cover the lens with a hand."],
    ["When you need help", "Two-person conversations shot both ways, handing over keys, anything moving with you in it. Ask a guide or traveller for 30 seconds of help."],
  ];

  /* ---------- Recurring motifs (section 12) ---------- */
  const motifs = {
    hands: { name: "Hands touching natural materials", note: "Nets, spices, bark, water, food, keys. Your hands and other people's hands: a way to show contact without faces." },
    feet: { name: "Feet across landscapes", note: "Kochi street, red tea soil, dry forest leaves, canal bank, sand. The edit can trace the journey in feet alone." },
    water: { name: "Water through different environments", note: "Sea, waterfall, river, stream, lake, backwater, surf: the film's spine from beginning to end." },
    fire: { name: "Fire and communal gathering", note: "Chinnar camp, New Year's Eve, Goa gatherings." },
    roads: { name: "Roads, paths and thresholds", note: "Doorways, bridges, gates, trailheads, airport. Ignition and keys bookend the bike chapter." },
    faces: { name: "Faces and human connection", note: "Pieces to camera and the people you meet. Let faces listen as well as talk." },
    trees: { name: "Trees, roots and canopies", note: "Tea, shola, sandalwood, dry forest, palms." },
    solitude: { name: "Solitude and community", note: "You small in a landscape, against you among people." },
    stillness: { name: "Movement and stillness", note: "The bike against the sit spot; the raft waiting; the canoe drifting." },
    listening: { name: "Listening and observing", note: "Guides pointing, you listening, held ambience. The film's method made visible." },
  };
  const motifNote = "Use motifs as quiet echoes, not symbols. Two or three appearances per chapter is plenty; vary framing so they feel discovered rather than repeated.";

  /* ---------- Capture the unexpected (section 13) ---------- */
  const unexpected = ["A surprising conversation", "An uncomfortable realisation", "A change of plans", "An encounter that challenges my assumptions", "A moment of loneliness",
    "A spontaneous invitation", "An unexpected act of kindness", "A moment of genuine joy or connection", "Something that contradicts my expectations"];
  const unexpectedHow = ["Keep the phone accessible with the camera one swipe away; the mic in a pocket.", "If it's happening, film first and ask straight after; delete if they say no.", "If filming would change the moment, don't. Record a voice note afterwards instead.", "Log it as a story moment the same day, even without footage."];

  /* ---------- Editing toolkit (section 11) ---------- */
  const editTools = [
    ["Match cut", "Same framing, different place or day: 15 Dec ↔ 22 Jan waterfront, 26 ↔ 30 Dec road, keys 16 Dec ↔ 6 Jan."],
    ["Movement transition", "Exit frame in one scene, enter in the next, in the same direction."],
    ["Sound bridge", "The next scene's sound starts under the current picture (falls roar under the ride)."],
    ["J-cut / L-cut", "Hear a voice before you see them, or let a voice carry over the next image."],
    ["Natural wipe", "A passing auto, tree trunk or person fills the frame and reveals the next shot."],
    ["Foreground reveal", "Start on leaves or a wall, move to reveal the place."],
    ["Visual contrast", "Green against dry, crowded against empty, noise against silence."],
    ["Time compression", "Sit spot, summit, timelapse: hours in seconds."],
    ["Atmospheric montage", "Six 3-second details and ambience, no voice."],
    ["Quiet observation", "One long shot, no music. Often the strongest choice."],
  ];
  const editNote = "Don't force elaborate transitions where a simple cut is stronger.";
  // The final editing style is deliberately open until the reference is provided (section 17).
  const versatility = ["Hold every static shot 10+ seconds: works for contemplative pacing and can be cut short for dynamic sequences.", "Get both: a long, still version and a few quick, moving details of the same moment.", "Record clean ambience everywhere: the edit can go music-led or sound-led.", "Shoot 50fps for water, hands and movement so slow motion stays an option.", "Keep colour neutral (no heavy filters) so any grade is possible later."];

  const sounds = ["Forest ambience", "Waterfalls", "River flow", "Canoe paddling", "Birds and insects", "Rain and wind", "Motorbike: key, ignition, idle, pass-by",
    "Roadside atmosphere", "Market sounds", "Footsteps on different surfaces", "Religious and cultural soundscapes (with permission)", "Hostel conversations (with consent)",
    "Music gatherings (with permission)", "Ocean waves", "Night ambience", "Room tone", "Silence or near-silence"];

  const reels = [
    ["kochi", "A wilderness psychotherapist's first morning in Kerala", "I've come to India to ask one question…", ["Waterfront wide", "Fishing nets", "Street food hands", "Me looking a bit lost", "Piece to camera"], "What I hope to learn, said in one breath.", 45],
    ["athirappilly", "What a waterfall does to your attention", "Stand here for sixty seconds.", ["Falls wide", "Water texture", "My face watching", "Silence with sound only"], "Awe and attention, no jargon.", 40],
    ["munnar", "A day travelling through Kerala on a motorbike", "Morning: tea hills. Afternoon: …", ["Packing", "Engine start", "360 riding", "Roadside chai", "Mist", "Arrival"], "", 50],
    ["munnar", "What walking through a forest teaches us about attention", "Slow down. What do you notice?", ["Boots on trail", "Details", "Sit spot", "Reflection"], "Attention restoration, in plain words.", 55],
    ["chinnar", "What I learned from a local nature guide", "They saw five things I'd walked straight past.", ["Guide pointing", "The detail", "My reaction", "Forest wide"], "Only with the guide's consent to publish.", 50],
    ["kumarakom", "The sounds of Kerala's backwaters", "Close your eyes.", ["Paddle", "Birds", "Canal wide", "Reflections", "Sunset"], "", 40],
    ["agonda", "What rest actually feels like", "Day three of doing nothing.", ["Waves", "Reading", "Sunset"], "", 30],
    ["arambol", "Finding community through movement in Goa", "Strangers at 5pm, friends by 7.", ["Beach establishing", "Movement (with consent)", "Drumming", "Conversation", "Reflection"], "Only with participant consent.", 55],
  ];

  // Sequence templates: steps can start with a stage letter, e.g. "A: ...".
  const sequences = [
    { name: "Motorbike day", steps: ["B: Preparing the bike: tyres, chain, lights", "B: Packing and strapping kit", "C: Engine start (console and exhaust)", "C: Leaving: static, ride out of frame", "D: Bike-mounted GoPro POV at a landscape change (2–3 min)", "D: Insta360 on its tripod at a safe bend, ride through", "D: Roadside stall or chai stop", "D: Landscape change: bike in foreground", "A: Roadside ambience (60s)", "F: Arrival: engine off, helmet off", "E: Helmet-off reflection (30s)"] },
    { name: "Guided trek", steps: ["B: Boots, water, pack", "C: Meeting the guide (ask first)", "A: Trailhead wide", "C: Walking away up the trail", "D: Following the guide (Insta360 behind)", "D: Guide points out something, then the detail", "D: Feet on the trail", "D: High point: you in frame", "A: Forest or summit ambience (60s)", "E: Piece to camera at the top", "F: Walking out, boots off"] },
    { name: "Canoe or raft", steps: ["B: Guide preparing the boat", "A: Water wide at first light", "C: Boarding", "D: Paddle close-up, slow motion", "D: Insta360 low over the water", "D: Over-shoulder: the guide and the way ahead", "D: Birds and life on the banks", "D: One long, still shot", "A: Paddles and birds (60s)", "E: Reflection on the bank", "F: Landing"] },
    { name: "Village or farm visit", steps: ["A: Village wide", "C: Arrival and introductions (ask first)", "D: One task, start to finish", "D: Hands and details", "D: Food", "D: Conversation, if welcomed", "A: Village ambience (60s)", "E: Reflection", "F: Leaving"] },
    { name: "Interview", steps: ["A: Location wide", "B: Person in their environment, working", "B: Audio check", "D: Interview recording", "D: Listening and reaction shots of you", "D: Hands, tools, activity", "D: Environmental B-roll", "F: Closing moment", "F: Consent and recording notes"] },
    { name: "Movement or community gathering", steps: ["B: Ask the facilitator and group about filming", "A: The space, wide", "C: Arrivals and setting up", "D: Wide of the group (consenting only)", "D: Feet, hands, sand", "A: Music or ambience (with permission)", "D: Your participation", "D: A conversation afterwards", "E: Reflection"] },
    { name: "Sit spot", steps: ["C: Walking in and sitting down", "D: Locked-off wide, you in frame, whole sit", "A: 3–5 min uninterrupted ambience", "D: What stillness reveals: macro details", "E: Voice note straight after", "F: Standing up and leaving frame"] },
  ];

  const questionBank = ["Can you tell me about your relationship with this place?", "What does nature mean in your everyday life?",
    "What have you learned from the people who came before you?", "How does your community support people through difficult times?",
    "What do outsiders often misunderstand about this place or practice?", "Has your relationship with nature changed over your lifetime?",
    "What would you want someone from another country to understand?", "Can you show me what you mean?",
    "What brought you here?", "What does community mean to you?", "When do you feel most at home?", "What surprised you about living this way?",
    "What does healing mean to you?", "Who do people here go to when they're struggling?"];

  // Short story labels per place, used by the Today view and journal (kept compatible with the earlier plan).
  const places = Object.fromEntries(Object.entries(guides).map(([k, g]) => [k, { theme: g.theme, short: g.short, chapter: g.chapter, qs: g.reflect.qs }]));

  return { film, chapters, guides, places, dayStory, dayPlans, shots, cameras, cameraNote, bike, bikeRules, solo, motifs, motifNote, unexpected, unexpectedHow, editTools, editNote, versatility, reels, sequences, sounds, questionBank };
})();

/* ---------- Director layer: the daily briefing, rides, locations, story threads and checks ----------
   Extends the plan above. Read-only reference; what you log lives in the saved trip. */
Object.assign(window.FILM_SEED, (() => {
  // A loose hypothesis. Chapters can be renamed, reordered, added and removed in the app.
  const chapters = [
    { n: 1, title: "Prologue: Why India?", sub: "The question I'm carrying", q: "Why go at all?" },
    { n: 2, title: "Leaving / Kochi", sub: "Arrival, disorientation and the bike", q: "Can I meet a place before interpreting it?" },
    { n: 3, title: "Into the Wild / Athirappilly", sub: "First ride, first awe", q: "What happens to attention in front of something this big?" },
    { n: 4, title: "Mountains / Munnar", sub: "Cultivated land, stillness, the summit", q: "What is wild about a worked landscape?" },
    { n: 5, title: "Land & Community / Marayoor, Chinnar, Kanthalloor", sub: "Being a guest, being led", q: "What does it take to know a place?" },
    { n: 6, title: "Celebration / New Year", sub: "A temporary community", q: "When do strangers become a community?" },
    { n: 7, title: "Wilderness / Periyar", sub: "Wildness that won't perform", q: "Can I let go of getting what I came for?" },
    { n: 8, title: "Water / Backwaters", sub: "Stillness, livelihood and the last ride", q: "How does water shape a life?" },
    { n: 9, title: "Searching for Another Way / Goa", sub: "Rest, healing for sale, belonging", q: "What are people here looking for, and am I different?" },
    { n: 10, title: "What Am I Taking Home?", sub: "Return, uncertainty", q: "What has actually changed?" },
  ];
  const chapterByPlace = { kochi: 2, athirappilly: 3, munnar: 4, marayoor: 5, chinnar: 5, kanthalloor: 5, thekkady: 7, kumarakom: 8, agonda: 9, arambol: 9 };
  const chapterByDate = { "2026-12-14": 1, "2026-12-30": 6, "2026-12-31": 6, "2027-01-01": 6, "2027-01-06": 8, "2027-01-22": 10, "2027-01-23": 10 };
  const chapterFields = [["opening", "Opening image"], ["question", "Central question"], ["person", "Key person"], ["scene", "Key scene"], ["interview", "Best interview"], ["visual", "Best visual"],
    ["tension", "Conflict / tension"], ["reflection", "My reflection"], ["transition", "Transition"], ["ending", "Ending image"]];

  const tags = ["Nature", "Belonging", "Healing", "Ritual", "Community", "Modernity", "Wilderness", "Movement", "Spirituality", "Solitude", "Connection", "Contradiction", "Humour", "Challenge", "Transformation"];
  const threads = [
    { name: "The outer journey", tags: ["Movement", "Humour", "Challenge"], note: "Kochi → rainforest → mountains → communities → wildlife → water → Goa, mostly by motorbike.", ask: "What made today's road different from yesterday's?" },
    { name: "The inner journey", tags: ["Solitude", "Transformation", "Contradiction"], note: "Expectations, discomfort, loneliness, excitement, belonging, uncertainty, changes of mind.", ask: "What did I feel today that I didn't expect to feel?" },
    { name: "Nature", tags: ["Nature", "Wilderness"], note: "How different people relate to the land around them, including as work, risk and income.", ask: "Who depends on this land, and how did I see that today?" },
    { name: "Community", tags: ["Community", "Belonging", "Connection"], note: "What creates belonging. What modern Western life has gained, and lost.", ask: "What did belonging look like here, and who was outside it?" },
    { name: "Healing", tags: ["Healing"], note: "What healing means outside Western therapy rooms. Traditional is not automatically better.", ask: "What happens here when someone is struggling?" },
    { name: "Spirituality and ritual", tags: ["Spirituality", "Ritual"], note: "How ritual, spirituality, place and everyday life connect.", ask: "Was anything ordinary treated as sacred today, or the reverse?" },
    { name: "Modernity", tags: ["Modernity", "Contradiction"], note: "Phones, tourism, consumerism, development. India is not untouched or ancient.", ask: "Where was the modern world in today's most beautiful frame?" },
    { name: "My profession", tags: ["Healing", "Challenge", "Transformation"], note: "How what I witness challenges or reinforces my understanding of wilderness psychotherapy.", ask: "What would I do differently at work because of today?" },
  ];
  const tensions = ["Tourism / authenticity", "Tradition / modernisation", "Community / individuality", "Wilderness / development", "Spirituality / commercial spirituality", "Visitor / participant",
    "Western therapy / other understandings of healing", "Romanticising simple living / the realities of poverty and work", "My desire for community / my desire for independence", "Filming an experience / having it"];

  // Daily Director: at most three must-gets, one scene, one human moment, one detail, one sound, one question, one continuity note, one thing to leave alone.
  // must = start of shot titles on that day. beats make an editable sequence; none means no scene today.
  const D = (must, scene, beats, human, detail, sound, cont, cam, leave) => ({ must, scene, beats, human, detail, sound, cont, cam, leave });
  const director = {
    "2026-12-14": D(["Piece to camera: why", "Hands packing", "Doorway"], "Leaving home", ["Doorway, bag waiting (wide)", "Hands packing (close)", "Passport in hand (detail)", "The goodbye, if there is one (human)", "Door closing (sound)", "Walking away at the airport (transition)"], "A goodbye, if the other person is happy to be filmed", "Your passport in your hand", "Your front door closing", "Record why you're going before you land. It can't be redone.", "Insta360, Osmo for hands", "The last hour with people you love"),
    "2026-12-15": D(["Fishing nets: one full", "Waterfront wide", "First impressions"], "One full net lift", ["Waterfront with ships behind (establishing)", "Nets and crew (wide action)", "The lift, uncut (medium action)", "Hands on rope (close)", "Stones and knots (detail)", "A crew face after the catch (reaction, ask)", "Crows, water, onlookers (cutaway)", "Crew calls, 60s (sound)", "Nets in silhouette (outro)"], "How the crew work together when the net comes up", "Rope fibres and wet stones", "Net crew calling, then the waterfront with nobody talking", "Get one honest shot of you tired and new here.", "Insta360, Osmo for street details", "Your first meal"),
    "2026-12-16": D(["Keys in hand", "First ignition", "Meeting the bike"], "Meeting the bike", ["Bike waiting (wide)", "Owner and you walking round it (medium)", "Tyres, chain, lights (close)", "Key changing hands (detail)", "The owner's face giving advice (human, ask)", "Traffic passing (cutaway)", "Ignition and idle (sound)", "Riding out of frame (outro)"], "The owner's advice about the road", "The key, filmed to match 6 January", "Key, ignition, idle, pull-away as four clean sounds", "Film scratches and odometer for the rental record.", "Insta360 with the bike, Osmo in the market", "Haggling: be there, don't film it"),
    "2026-12-17": D(["Leaving Kochi", "POV: the city", "Arrival: engine off"], "Leaving the city", ["Strapping luggage (close)", "Helmet on (detail)", "Ride out of frame (wide)", "City thinning (POV)", "River at Kalady (cutaway)", "Roadside tea, you not talking (human)", "Engine stops, forest (sound)", "First look around (reaction)"], "Whoever serves you tea or gives you directions", "The first dust on the bike", "Engine off into forest", "You need one clear leaving shot and one arriving shot.", "GoPro on the bike, Insta360 for exits and arrivals", "Worship at Kalady"),
    "2026-12-18": D(["Your face watching", "You tiny", "First tea hills"], "Meeting the falls", ["Trail sound before the picture (sound)", "Falls wide (establishing)", "You small in frame (wide action)", "Your face, 60s (reaction)", "Water texture (close)", "Mist on leaves (detail)", "Other visitors and their phones (cutaway)", "Walking away from the roar (outro)"], "How other visitors respond to the falls", "Mist settling on your sleeve", "The falls from far, middle and near", "Shoot the landscape changing: river, forest, tea.", "Insta360, GoPro for the climb", "Ten minutes at the falls with every camera off"),
    "2026-12-19": D(["Tea pluckers", "Tea hills", "Hostel common"], "Work in the tea", ["Hills with paths visible (wide)", "Workers small in the rows (wide action, ask)", "Someone's rhythm of work (medium, ask)", "Hands and leaves (close, ask)", "Basket or cloth (detail)", "A shared look or joke (human)", "Road, lorry, phone mast (cutaway)", "Leaves and distant talk, 60s (sound)"], "A conversation with someone who works here, before any camera", "A single leaf, cut", "Early birds and voices in the rows", "Include the road and buildings: this is industry, not wilderness.", "Insta360 for wides, Osmo for details, iPhone zoom for pluckers", "Anyone who looks away or says no"),
    "2026-12-20": D(["Sit spot: locked-off", "Voice note straight"], "The sit spot", ["Empty frame (wide)", "You walk in and sit (action)", "Nothing happens, held (medium)", "Hands still (close)", "Insect, lichen, light (detail)", "Wind arriving (cutaway)", "3–5 minutes (sound)", "You leave, the frame stays (outro)"], "What being alone does to you by minute eight", "One small thing you'd have walked past", "Five uninterrupted minutes of the place", "Record the voice note before checking your phone.", "Insta360, then leave it", "Nearly everything: this is a quiet day"),
    "2026-12-21": D(["Goodbyes", "Arrival at Freedom"], "One goodbye", ["Bags by the door (wide)", "The hug or handshake (medium, ask)", "Hands on straps (close)", "Empty bed (detail)", "The road out (outro)"], "A goodbye with someone who mattered", "An emptied bunk", "Hostel morning sounds", "Show the change of base.", "Insta360", "The afternoon of reading"),
    "2026-12-22": D(["Guide points", "Summit: 360", "Piece to camera at"], "Following someone who knows the hill", ["Grassland and peak (establishing)", "Two figures walking (wide action)", "Guide stops and points (medium, ask)", "What they're pointing at (close)", "Boots on rock (detail)", "Your face working it out (reaction)", "Ridge and cloud (cutaway)", "Wind and breath, 60s (sound)", "Walking out, boots off (outro)"], "The guide noticing something you missed", "A plant or track the guide shows you", "Breath and boots, then the summit wind", "Start and finish of the walk both needed.", "Insta360 all day, Osmo for boots and details", "The first five minutes on the summit"),
    "2026-12-23": D(["Hands on bark", "Stream: water", "Piece to camera by"], "Into the water", ["Forest edge (wide)", "You walking in (action)", "Hands on bark and moss (close)", "Water over stone (detail)", "Your face after cold water (reaction)", "Light through leaves (cutaway)", "Stream near and far (sound)", "Wet footprints (outro)"], "How your body reacts to the cold", "Water on skin", "Stream close, then further away", "If Christmas loneliness is arriving, note it.", "Insta360 (it can get wet), Osmo for dry details", "The swim itself"),
    "2026-12-24": D(["Bike emerging", "Lockhart Gap viewpoint"], "A ride into mist", ["Mist from the window (establishing)", "Cold start (close)", "Bike out of the white (wide action)", "Two short road clips (POV)", "Drops on mirror (detail)", "Chai, hands warming (human)", "Wind at the gap (sound)", "Last light on the bike (outro)"], "Warming up beside a stranger at a chai stop", "Mist in the mirror", "Engine approaching through mist, then wind", "Frame a hairpin you can match on 26 December.", "Insta360 for the mist, GoPro short clips", "Most of the road"),
    "2026-12-25": D(["Shared meal"], "", [], "Who makes space for you today", "Steam off a cup", "Kitchen before the meal", "One line, spoken or written, about being away.", "Insta360, barely", "Christmas Day. Film one thing at most."),
    "2026-12-26": D(["POV: green hills", "Arriving at the homestay", "Sandalwood forest"], "Arriving as a guest", ["Green road turning dry (wide)", "Bike at the gate (action)", "Greeting (medium, ask)", "Shoes at the door (close)", "Something offered to you (detail)", "Your face as a guest (reaction)", "View from the house (cutaway)", "Village evening (sound)", "Door at night (outro)"], "The first five minutes with your hosts", "Shoes at the threshold", "Village evening, 60s", "Match the 24 December hairpin.", "Insta360 and Osmo, after asking", "Dinner, unless they invite the camera"),
    "2026-12-27": D(["Bike parked", "Guide reading", "Night forest"], "Being led", ["Bike left behind (wide)", "Briefing (medium, ask)", "Walking in file (wide action)", "Guide stops (medium, ask)", "Track or leaf in hand (close)", "Your face realising (reaction)", "Dry forest (cutaway)", "Night, nobody talking (sound)", "Firelight (outro)"], "Someone teaching you to see", "A track you'd have stepped over", "Three minutes of night forest", "Film the bike being left and, tomorrow, found again.", "Insta360 behind the line, iPhone at camp", "Fireside conversations"),
    "2026-12-28": D(["Dawn at camp", "Walking out"], "Walking out", ["First light (wide)", "Packing camp (medium, ask)", "Ash and dew (detail)", "Last look at the guide (human, ask)", "Dawn chorus (sound)", "Bike found again (outro)"], "The goodbye with your guides", "Cold ash", "Dawn chorus", "Record what stayed with you before you reach signal.", "Insta360", "Breakfast together"),
    "2026-12-29": D(["One farm task", "Host or farmer", "Hands picking"], "One task, start to finish", ["Terraces (establishing)", "Person and place (wide, ask)", "The task (medium, ask)", "Hands (close, ask)", "Tool or soil (detail)", "A pause, a laugh (human)", "What's around: road, phone, school (cutaway)", "The work, 60s (sound)", "Task finished (outro)"], "What your host is proud of", "A worn tool handle", "The sound of the work", "Ask what was gained as well as lost.", "Insta360 for the task, Osmo for hands", "Anything that feels staged for visitors"),
    "2026-12-30": D(["Match cut", "Back at Freedom"], "The same road again", ["Same frame as 26 December (wide)", "Dry turning green (POV)", "A stop, you looking back (medium)", "Dust on hands (detail)", "Being recognised (human)", "Engine stops (sound)"], "Being recognised when you return", "Two weeks' wear on the bike", "The hostel as you walk back in", "Match the 26 December frame exactly.", "Insta360, one GoPro clip", "The reunion's first minutes"),
    "2026-12-31": D(["Gathering: fire"], "Midnight", ["Empty space before (wide)", "Lighting, cooking (medium, ask)", "Hands passing food (close)", "A face listening (human, ask)", "Fire (detail)", "Countdown, one take (action)", "The quiet after (sound)"], "Someone on the edge of the party", "A hand lit by fire", "Midnight, then the quiet afterwards", "Get the place empty before people arrive.", "iPhone for the dark, propped, then ignored", "Midnight itself, if you'd rather be in it"),
    "2027-01-01": D(["Halfway piece"], "", [], "Someone's hope for the year", "Last night's ash or cups", "New Year's morning quiet", "Back up every card and verify it.", "Insta360", "The rest of the day"),
    "2027-01-02": D(["POV: descending", "Viewpoint tea break"], "Leaving the mountains", ["Last packing (close)", "Looking back at Munnar (wide)", "Road descending (POV)", "Tea and steam (detail)", "Seller's hands (human, ask)", "Spice air: shops, sacks (cutaway)", "Kumily street (sound)"], "The person who pours your tea", "Cardamom in a palm", "Kumily after dark", "Departure, weather change and arrival all needed.", "Insta360 at stops, GoPro for one descent", "The long middle of the ride"),
    "2027-01-03": D(["Waiting: your face", "The lake from", "Piece to camera: what"], "Waiting for nothing", ["Kit before dawn (close)", "Gate (establishing, ask)", "Walking in file (wide action)", "Guide listening (medium, ask)", "Raft and water (detail)", "Your face waiting (reaction)", "Empty shore (cutaway)", "Paddles and calls (sound)", "Ripples closing (outro)"], "The guide's patience beside yours", "Leech socks", "Paddles, then silence", "Film the waiting even if an animal appears.", "Insta360 where permitted, iPhone zoom for wildlife", "The first animal you see: look first"),
    "2027-01-04": D(["Three landscapes", "First sight of water"], "Mountains become water", ["Last bend (wide)", "Road down (POV)", "Rubber, paddy, canal (three matching wides)", "Sweat, water bottle (detail)", "Asking the way (human, ask)", "First water (reaction)", "Evening frogs (sound)", "Silhouette (outro)"], "Asking for directions", "Heat on your face", "Backwater evening", "Keep the three landscape frames identical.", "Insta360, one GoPro clip", "The hottest hours: ride safely"),
    "2027-01-05": D(["One long, still shot", "Boatman conversation", "Paddle entering"], "Dawn on the canal", ["Paddle in the dark (sound)", "Canal and mist (establishing)", "Canoe moving (wide action)", "Guide's back (medium, ask)", "Paddle and water (close)", "Rope, wet wood (detail)", "A greeting from the bank (human)", "Birds, laundry, motors (cutaway)", "Stillness, 60s (outro)"], "How the boatman greets people on the bank", "Water running off the paddle", "Paddle, drips and birds", "Include houseboats, plastic and engines if they're there.", "Insta360 in the canoe, iPhone zoom for birds", "Washing, bathing and private homes"),
    "2027-01-06": D(["Handing back", "Walking away from", "Piece to camera: what"], "Giving back the bike", ["Last strap (close)", "Last short road clip (POV)", "Bike parked (wide)", "Inspection (medium)", "Key leaves your hand (detail)", "Your face without it (reaction)", "Street carries on (cutaway)", "Engine off for the last time (sound)", "Walking away (outro)"], "Saying thanks to the owner", "The key, framed like 16 December", "The engine's last stop", "Film odometer and condition before handing over.", "Insta360, GoPro once", "The airport rush: don't risk the flight"),
    "2027-01-07": D(["Feet in the surf", "Sunset piece"], "", [], "A conversation with no purpose", "Sand drying on skin", "Waves, 60s", "Show that you've stopped.", "Insta360", "Swimming"),
    "2027-01-08": D([], "", [], "Being with people without gathering material", "One thing you remember without a photo", "None", "Nothing today.", "None", "The whole day. Experience it."),
    "2027-01-09": D(["Market details"], "", [], "Whoever starts talking to you", "A hand choosing fruit", "Market or village ambience", "Get one shot that places you in South Goa.", "Insta360, Osmo at the market", "Any chat that would change if filmed"),
    "2027-01-10": D([], "", [], "Someone you'd like to speak to again", "None needed", "None", "Log footage and run the health check.", "None", "Filming. Review what you have."),
    "2027-01-11": D(["Window POV", "Arrival: first walk"], "", [], "First person you meet in the north", "Your bag on a new floor", "The new place at night", "Departure and arrival.", "Insta360, Osmo from the window", "Settling in"),
    "2027-01-12": D(["Arambol beach", "First impressions"], "", [], "Who seems to live here and who's passing through", "Footprints crossing", "Beach and distant drums", "Establish before you interpret.", "Insta360", "Your first gathering"),
    "2027-01-13": D(["Movement workshop"], "Moving with strangers", ["Empty space (wide)", "Arrivals (medium, ask)", "Feet on floor (close)", "Breath, sweat (detail)", "A facilitator's face (human, ask)", "Music, if permitted (sound)", "Space emptying (outro)"], "A moment of awkwardness becoming ease", "Feet in sand", "Breath and feet", "Ask the group first. Take part first.", "Insta360 in single lens, or nothing", "The workshop, the first time you go"),
    "2027-01-14": D(["Facilitator conversation"], "A conversation about healing", ["Their space (establishing)", "They prepare it (medium)", "Hands (close)", "An object that matters (detail, ask)", "The conversation (interview)", "Your listening face (reaction)", "Price list or poster (cutaway)", "Room tone (sound)"], "The moment an answer gets less polished", "Something on their wall", "Room tone", "Include the business side of healing without mocking it.", "iPhone and external mic", "Private sessions"),
    "2027-01-15": D(["Sunset gathering: drums", "Hands on drums"], "Sunset gathering", ["Beach before (wide)", "People arriving (wide action, no faces)", "Circle forming (medium, ask)", "Hands on drums (close, ask)", "Sand, bottle, flag (detail)", "A face listening (human, ask)", "Local families, vendors (cutaway, ask)", "Drums, 60s (sound)", "Crowd thinning (outro)"], "Someone new being welcomed, or not", "Hands on skin", "Drums from a distance", "You already have sunsets. Get people and sound.", "Insta360 at a distance, Osmo close if asked", "Dancing"),
    "2027-01-16": D([], "", [], "Time with someone you've met", "None needed", "None", "Nothing today.", "None", "The whole day. Experience it."),
    "2027-01-17": D(["Away from the scene"], "", [], "Being alone by choice", "Something growing", "The quietest place you can find", "Run the health check.", "Insta360", "Sunset"),
    "2027-01-18": D(["Fellow traveller"], "", [], "What another traveller is tired of", "What they carry", "Waves under their voice", "Look for disagreement with you.", "iPhone and mic", "Anything told in confidence"),
    "2027-01-19": D(["A local Goan", "Fishing boats"], "Morning on the beach", ["Boats at dawn (wide)", "Crew working (wide action, ask)", "Nets and hands (close, ask)", "Scales, rope (detail)", "A conversation (human, ask)", "Beach shacks, sunbeds (cutaway)", "Boats and voices (sound)", "Tourists arriving (outro)"], "Someone who was here before the scene", "Net repair", "Boats coming in", "Don't make one person speak for Goa.", "Insta360, Osmo if welcome", "Anyone busy working who hasn't agreed"),
    "2027-01-20": D(["Piece to camera: belonging"], "", [], "Who you'd miss", "None needed", "Your room at night", "Answer honestly, including no.", "Insta360", "The evening"),
    "2027-01-21": D(["Goodbyes", "Final Goa"], "", [], "One goodbye that matters", "Packed bag", "The sea one last time", "Back up and verify every card.", "Insta360 and Osmo", "The last swim"),
    "2027-01-22": D(["Kochi waterfront", "Piece to camera: back"], "Returning", ["15 December frame again (wide)", "You walk in, differently (action)", "Nets lifting (medium, ask)", "Hands (close)", "Something you missed first time (detail)", "Someone you recognise (human)", "Ships (cutaway)", "Waterfront, 60s (sound)", "Silhouette (outro)"], "Seeing someone you met in December", "Something you didn't notice the first time", "The waterfront again", "Match 15 December exactly.", "Insta360, iPhone zoom for the nets", "Your last supper in India"),
    "2027-01-23": D(["Final piece", "Airport: walking"], "Going home", ["Packed room (wide)", "Bag closing (close)", "Airport walk (match 14 December)", "Window (cutaway)", "Your face (reaction)", "Engines (sound)"], "Whoever drives or waves you off", "What you're carrying that you didn't arrive with", "The room before you leave it", "Watch your first piece to camera before recording the last.", "Insta360", "The flight"),
  };

  // Each motorbike journey. Film yes / partly / no. Every camera is set up while safely stopped.
  const R = (worth, gopro, insta, stop, purpose) => ({ worth, gopro, insta, stop, purpose });
  const rides = {
    "2026-12-16": R("Partly", "One two-minute test to check angle, vibration and wind.", "None.", "The first ignition, then one ride past the tripod.", "Introduces you and the bike. Nerves and mistakes are useful."),
    "2026-12-17": R("Yes", "Two or three clips: leaving Kochi, the first stretch of palms, the last kilometre to forest.", "None.", "The river at Kalady; a chai stall; arrival with the engine going off.", "City giving way to forest: the journey really starts."),
    "2026-12-18": R("Yes", "Three clips: forest climb, first hairpins, first tea.", "At the first tea viewpoint, parked: you walking into the view.", "Neriamangalam Bridge from a safe pull-in; first tea hills.", "Lowland to mountain. Effort and cold arrive."),
    "2026-12-21": R("No", "None.", "None.", "One static wide, if it's on the way.", "A short move. Enough road already."),
    "2026-12-24": R("Yes", "Two clips only, and only if mist or light is different.", "Parked at the viewpoint.", "A safe bend in mist with the tripod; the gap.", "The ride as pleasure rather than transport."),
    "2026-12-26": R("Yes", "One clip, where green turns dry.", "None.", "The matched hairpin; Lakkam; the homestay gate.", "The land changes and so does your role: rider to guest."),
    "2026-12-27": R("No", "None.", "None.", "Parking and locking the bike.", "The point is leaving the bike behind."),
    "2026-12-28": R("Partly", "One short clip into the orchards.", "None.", "Finding the bike again.", "Return to speed after a night on foot."),
    "2026-12-30": R("Partly", "One clip, dry back to green.", "None.", "The exact 26 December frame.", "A match cut that shows change. Skip the rest."),
    "2027-01-02": R("Partly", "One clip of the descent or the weather.", "None.", "Viewpoint tea; looking back at Munnar.", "Leaving the place you knew longest."),
    "2027-01-04": R("Partly", "One clip on the ghat road.", "None.", "Three identical wides: rubber, paddy, canal.", "Mountains become water in four shots."),
    "2027-01-06": R("Partly", "One short last clip. Keep the Kochi traffic out of it.", "None.", "Last stop before the city; handing back the key.", "The end of the bike's story."),
  };
  // Departures and arrivals for every major travel day.
  const transitions = {
    "2026-12-14": ["Door closing behind you", "Airport walk away from camera", "Cloud filling the window, then Kochi sound under black"],
    "2026-12-17": ["Carrying the helmet downstairs", "Engine start, ride out of frame", "First river", "Engine off into forest sound"],
    "2026-12-18": ["Falls fading behind you", "Bridge", "Gloves or a layer going on as it gets colder", "Helmet off, first look at tea"],
    "2026-12-21": ["Emptied bunk", "Bag on the bike", "A new door"],
    "2026-12-26": ["Hostel door", "Green road to dry road", "Shoes off at the threshold"],
    "2026-12-27": ["Locking the bike", "Footsteps replace engine"],
    "2026-12-28": ["Out of the trees", "Helmet back on", "Fruit instead of forest"],
    "2026-12-30": ["Goodbye at the gate", "The same bend, reversed", "Being recognised"],
    "2027-01-02": ["Last packing in Munnar", "Looking back once", "Mist, then spice shops", "Neon at Kumily"],
    "2027-01-04": ["Last mountain bend", "Asking the way", "Fuel stop", "First canal", "Engine off, frogs"],
    "2027-01-06": ["Last strap", "Key handed over", "Walking without a helmet", "Plane window", "Waves before you see the sea"],
    "2027-01-11": ["Agonda from the back of the car", "Window light changing", "First sand"],
    "2027-01-22": ["Goa from the air", "Kochi street sound", "The first frame again"],
    "2027-01-23": ["Room emptied", "Airport walk matched to 14 December", "Cloud"],
  };

  const L = (role, look, opening, closing, seqs, people, trans) => ({ role, look, opening, closing, seqs, people, trans });
  const locations = {
    kochi: L("Threshold. Arrival now; a mirror at the end.", "Salt, rust, crowds, ships: horizontal and busy before the hills go vertical.", "Street sound over black, then a taxi window.", "Nets in silhouette, with your back to us.", ["One full net lift", "Spice market hands", "Meeting the bike"], "Net crews, traders, the bike's owner, people who help when you're lost.", "Luggage on the bike, then the city thinning."),
    athirappilly: L("First awe, and the first doubt about filming it.", "Wet, dark green, loud. The first place bigger than you.", "The roar before the image.", "Walking away as the sound drops.", ["Leaving the city", "Your face at the falls", "The climb to tea"], "Tea sellers, forest staff, other visitors.", "River to road to the first clipped hill."),
    munnar: L("Slowing down, and noticing that beauty is somebody's work.", "Ordered green, cold mist, long distances; clean lines after forest.", "Mist lifting off rows with one person in them.", "Looking back once from the bike.", ["Tea as work", "Sit spot", "Chokramudi with a guide", "Mist ride"], "Guides, estate workers, hostel staff, travellers spending Christmas away.", "A green hairpin cut to a dry one."),
    marayoor: L("Rider becomes guest.", "Dry, gold, fenced trees; dust after mist.", "The first dry bend.", "A closed door and a night village.", ["Arriving as a guest", "Sandalwood and its guards"], "Your hosts, and people whose work is protecting or growing something.", "Engine off at the forest gate."),
    chinnar: L("Being led. The inversion of your job.", "Thorn, bark, low light, close bodies in single file.", "The bike locked, forest sound rising.", "Ash at dawn.", ["Following a guide", "Night at camp", "Walking out"], "Community guides, as individuals with their own views.", "Dawn chorus into the engine starting."),
    kanthalloor: L("Nature as work and income.", "Terraces, fruit, smoke, hands.", "A door opening at first light.", "The same door as you leave.", ["One task start to finish", "A shared meal", "A host conversation"], "Farmers, cooks, young people thinking of leaving.", "The same road back, filmed from the same spot."),
    thekkady: L("Not getting what you came for.", "Black water, dead trees, pre-dawn blue.", "Leech socks in torchlight.", "Ripples closing behind the raft.", ["Waiting on the raft", "Guide listening", "Spice street"], "Reserve guides and people who live beside protected land.", "Mountain, rubber, paddy, canal in matching frames."),
    kumarakom: L("Stillness, and the end of the bike.", "Flat, reflective, horizontal again.", "Paddle sound in the dark.", "The key leaving your hand.", ["Dawn canoe", "Boatman conversation", "Giving back the bike"], "Boatmen, fishers, people on the banks going about their day.", "Walking without a helmet; waves under black."),
    agonda: L("Rest. The film breathes and the questions settle.", "Empty sand, soft light, almost no traffic.", "Bare feet stopping.", "The sea, held longer than is comfortable.", ["Stopping", "A purposeless conversation"], "Whoever you happen to sit beside.", "Car window north: quiet to crowded."),
    arambol: L("Another way to live, with its contradictions.", "Bodies, colour, flyers, drums, boats.", "Drums with no picture.", "A goodbye.", ["Moving with strangers", "A healer's business", "Sunset gathering", "Fishing boats at dawn"], "Facilitators, long-stayers, and Goans whose home this is.", "Plane, street sound, the first frame again."),
  };
  // Two stretches with their own role in the story.
  const stretches = {
    "Munnar / New Year": L("A temporary family, and the halfway mark.", "Fire, faces, night; the first chapter made mostly of people.", "An empty room before the party.", "Ash and cups in morning light.", ["Being recognised", "Midnight", "Halfway piece to camera"], "Hostel staff working the holiday; travellers on the edge of the group.", "Last packing in the hills."),
    "Return to Kochi": L("The mirror. Show what's changed in you without saying so.", "The same frames, seen slower.", "The 15 December frame.", "Cloud in a window.", ["Returning to the nets", "Last piece to camera"], "Anyone you met in December.", "Airport walk matched to the first day."),
  };

  const soloNew = [
    ["Walk into frame", "Insta360 on its tripod, single lens, 5 empty seconds either side."],
    ["Bike enters and exits", "One wide, one pass. Camera well off the road."],
    ["Walk past the Osmo", "Set it down safely, pass close, keep going."],
    ["Follow yourself", "Insta360 on a stick, reframed later as a following shot."],
    ["Become small", "Wide landscape; walk until you're a figure, then disappear."],
    ["Depth", "Leaves, a doorway, a window or a mirror in the foreground."],
    ["Reflections and silhouettes", "Mirrors, puddles, glass, low sun."],
    ["One take only", "If it already happened naturally, don't recreate it. Harmless transitions are the exception."],
  ];
  const ptc = [["immediate", "Immediate", "30–60 seconds, straight after something significant. Wherever you are.", ["What just happened, in plain words?", "What did your body do?", "What don't you understand yet?"]],
    ["reflective", "Reflective", "2–5 minutes, tripod, somewhere quiet, after time to process.", ["What did you believe this morning that's less certain now?", "Who changed how you saw it?", "What would the people you met say about your version?"]],
    ["journal", "Journal", "Private and longer. It may never appear, but it can shape the narration.", ["What are you avoiding saying?", "Where did you feel outside?", "What do you want from this film that you haven't admitted?"]]];
  const dayQs = ["What stayed with me today?", "What surprised me?", "What challenged something I believed?", "When did I feel most connected?", "When did I feel like an outsider?",
    "What did I notice about people's relationship with place?", "What image from today represents the day?", "What question am I carrying into tomorrow?"];

  const interviewTypes = {
    practitioner: { name: "Nature-based practitioner", qs: ["Who taught you to do this, and what did you change?", "When does it not work?", "What does healing mean to you?", "What do you think I'd misunderstand?"], cut: "Hands, path to their work, how they greet people" },
    healer: { name: "Traditional healer", qs: ["How did this come to you?", "Who comes, and what do they usually need?", "What do you send to a hospital?", "What shouldn't be filmed or shared?"], cut: "The place, plants or tools only with permission" },
    farmer: { name: "Farmer or land worker", qs: ["What did you learn about this land growing up?", "What makes a year a bad one?", "What has been gained, and what has been lost?", "Would you want your children to do this?"], cut: "One task, hands, soil, the journey home" },
    community: { name: "Community member", qs: ["What does community mean here?", "When someone is struggling, what happens?", "Who can find it hard to belong here?", "Has life here changed?"], cut: "Daily life, shared spaces, food" },
    guide: { name: "Guide", qs: ["What do you notice first when you walk in here?", "Who taught you?", "What do visitors always miss?", "What would you rather we didn't film?"], cut: "Eyes, hands pointing, the thing pointed at, boots" },
    conservation: { name: "Conservation worker", qs: ["What is being protected, and from whom?", "Who pays the cost of protecting it?", "When have you changed your mind?", "What gives you doubt?"], cut: "Gates, signs, patrol kit, shared land" },
    traveller: { name: "Traveller", qs: ["What did you leave, really?", "What hasn't travel fixed?", "When have you felt part of a place rather than passing through?", "What do you owe the places you visit?"], cut: "What they carry, hands, walking away" },
    alt: { name: "Alternative-community member", qs: ["What does living here ask of you?", "What's harder than outside?", "How do you handle conflict?", "Who can't afford to be here?"], cut: "Chores, notices, shared meals" },
    yoga: { name: "Yoga or meditation practitioner", qs: ["What does this do for you on an ordinary Tuesday?", "Where does it come from, as you understand it?", "What do visitors want from it?", "What feels commercial, and does that matter?"], cut: "Setting up, the empty room, feet, breath" },
    local: { name: "Someone I've connected with", qs: ["Can you tell me about your relationship with this place?", "Where do you personally go when life becomes difficult?", "What do people from outside misunderstand?", "What would you like to ask me?"], cut: "What they're doing anyway" },
  };
  const interviewSetup = [["Background", "Their place, with depth: something behind them that belongs to their life. Nothing private in frame."], ["Light", "Open shade or a window to one side. Turn them, not the sun."], ["Camera", "iPhone + mic, locked, at their eye height. The Insta360 can run as a second wide angle if they agree."], ["Framing", "Medium, off-centre, room on the side they look into. A closer size if they relax."],
    ["Sound", "External mic if you have it, close and out of the wind. Listen back. 30s of room tone."], ["You", "Sit beside the lens, at their level. Leave silences."]];

  const ethics = ["Relationship before footage. If time is short, choose the relationship.", "Informed consent: what it is, where it may be shown, that they can say no later.", "Permission to film is not permission to publish someone who can be identified.", "Ask before filming rituals, homes, healing and worship. Accept no.",
    "Poverty isn't visual texture.", "Don't exoticise Indigenous people or present one person as speaking for a culture.", "Traditional doesn't automatically mean better; modern doesn't mean spoiled.", "Extra care with anyone in distress, unwell, very young or dependent on you.", "Stop when someone asks, or when their body says so.", "Never disturb wildlife for a shot."];

  // motif keys keep the earlier ones; n = the list you're collecting.
  const motifsNew = { roads: "Roads", hands: "Hands", feet: "Feet", water: "Water", fire: "Fire", doorways: "Doorways", paths: "Paths", trees: "Trees", faces: "Faces", food: "Food", mirrors: "Motorbike mirrors", light: "Morning light", smoke: "Smoke", ritual: "Ritual objects (where appropriate)", work: "People working with land", me: "Me moving through landscape" };
  const continuity = { waking: "Waking", packing: "Packing", leaving: "Leaving", travelling: "Travelling", arriving: "Arriving", eating: "Eating", weather: "Weather", clothes: "Changing clothes", night: "Day to night", signs: "Signs and markers", establishing: "Establishing shot" };
  // Kinds of material, with a rough point where you have plenty.
  const kinds = { pov: ["Motorbike POV", 12], teawide: ["Tea plantation wides", 8], sunset: ["Sunsets", 5], beach: ["Beaches", 8], waterfall: ["Waterfalls and rivers", 10], wide: ["Other wides", 30], faces: ["Faces", 60], hands: ["Hands", 40], conversation: ["Conversations and interviews", 40],
    sound: ["Clean sound", 60], detail: ["Details", 60], interaction: ["People interacting", 50], reflection: ["Pieces to camera", 20], transition: ["Transitions", 40], me: ["Me in frame", 35] };
  const wantKinds = ["faces", "hands", "conversation", "sound", "detail", "interaction", "reflection", "transition"];

  return { hypothesis: chapters, chapterByPlace, chapterByDate, chapterFields, tags, threads, tensions, director, rides, transitions, locations, stretches, solo: soloNew, ptc, dayQs, interviewTypes, interviewSetup, ethics, motifsNew, continuity, kinds, wantKinds };
})());
window.FILM_SEED.film.question = "What can different relationships with nature, community, place and spirituality teach us about how humans live and heal?";
window.FILM_SEED.film.promise = "A journey of inquiry, not a travel vlog. Allow uncertainty and contradiction. Sometimes the strongest choice is to put the camera down.";
window.FILM_SEED.sequences.push({ name: "Editable scene (9 beats)", steps: ["A: Establishing shot", "D: Wide action", "D: Medium action", "D: Close-up", "D: Detail", "D: Human reaction (ask first)", "D: Environmental cutaway", "D: Clean sound, 60s", "F: Transition or outro"] },
  { name: "Roadside chai stop", steps: ["A: Wide of the stall", "C: Bike arriving", "C: Helmet placed down", "D: Kettle steaming", "D: Hands adding ingredients (ask)", "D: Tea pouring", "D: Shopkeeper's face (ask)", "D: Money changing hands", "D: You drinking, not addressing camera", "D: Traffic passing", "D: Clean ambient sound, 30s", "F: Bike leaving"] });
// What each stop is about. [activity title starts with, what you're doing, what it's about, why it matters to you]. "" = the day itself.
window.FILM_SEED.stops = {
  "2026-12-14": [["Travel to India", "Leaving home for 41 days.", "The threshold. In most rites of passage this is severance: you step out of ordinary life before anything new can happen.", "Say why you're going before India starts answering for you."]],
  "2026-12-15": [
    ["Fort Kochi waterfront", "A slow first walk along the seafront.", "Portuguese, then Dutch, then British: five centuries of people arriving here for spices. St Francis Church, a few minutes inland, began as a Portuguese church in the early 1500s, and Vasco da Gama was first buried there.", "You're the newest in a long line of Europeans arriving to find something. Worth knowing on day one."],
    ["Chinese fishing nets", "Watching the nets work, then wandering the streets.", "Huge cantilevered nets, counterweighted with stones and worked by a small crew. Tradition credits Chinese traders centuries ago; some locals say the Portuguese brought them. Few are left, and some crews now earn more from visitors than fish.", "Is this living work or a performance for people like you? Ask, and tip if you film."],
    ["Sunset and exploring", "Letting the place in.", "Church bells, the call to prayer and temple music can all be heard in one evening here.", "Notice what your body does with the noise after a day of travelling."]],
  "2026-12-16": [
    ["Mattancherry", "Markets, and if you like the palace and synagogue.", "Mattancherry Palace was built by the Portuguese and given to the Raja of Kochi; its murals tell the Ramayana. Next door, the Paradesi Synagogue (1568) stands on land the Raja gave the Jewish community, who have now nearly all gone. It's closed on Saturdays, and shoulders and knees should be covered. Hours vary and photos are usually not allowed inside.", "Faiths that shared a wall. What does it take for a community to be welcomed, and what's left when it goes?"],
    ["Collect and inspect motorbike", "Meeting the bike you'll live on until 6 January.", "Check brakes, tyres, chain, lights and papers, and photograph every scratch.", "Trusting a machine and a stranger. Note your nerves honestly."]],
  "2026-12-17": [
    ["Kalady temples", "Visiting the birthplace of Adi Shankara on the Periyar River.", "Shankara, usually dated to the 8th century, was the teacher who shaped Advaita Vedanta: the idea that the self and ultimate reality are not two. The story says a crocodile seized him at the bathing ghat here and let go only when his mother agreed he could become a monk. He then walked across India teaching and debating. Look for the Sringeri temples, the Krishna temple and the crocodile ghat. Dress modestly, shoes off, and ask before going further in: some areas may be Hindu-only.", "A religious leader whose teaching is that separation is a kind of mistake. Set that beside your work: is the division between person and nature the same mistake? You don't need to agree with him."],
    ["Malayattoor", "Optional: the hill shrine, or just its foot.", "Christians here trace their faith to St Thomas the Apostle, said to have come to Kerala around AD 52 and prayed on this hill. In Lent pilgrims climb about 3 km, some carrying wooden crosses. The history is tradition rather than proof.", "Two pilgrimages, Hindu and Christian, within a few miles. The walking is part of the practice in both."],
    ["Ezhattumugham", "A quiet stop on the Chalakudy River.", "The forest edge, facing Thumboormuzhi across a long hanging bridge.", "First real river of the trip. Sit before you film."],
    ["Thumboormuzhi", "Bridge, small dam and butterfly garden.", "A check dam that waters farmland downstream: a managed river, not a wild one.", "Nature that's also infrastructure. A theme you'll meet again."]],
  "2026-12-18": [
    ["Athirappilly Waterfalls", "Seeing the falls early, before the crowds.", "The Chalakudy drops about 80 m here. Upstream is the forest of the Kadar, an Adivasi (Indigenous) community, and one of the best places in Kerala for hornbills. A proposed dam has been fought for decades; Kadar families used their forest rights to oppose it. Reports on whether it is finally dropped conflict, so ask locally.", "Awe for you, home for someone else. Who gets to decide what a river is for?"],
    ["Neriamangalam Bridge", "Crossing from lowland to the High Range.", "An arch bridge opened in 1935, known as the gateway to the High Range. The great flood of 1924 had destroyed earlier routes. A new bridge was being finished beside it in late 2026, so the crossing may be changing.", "Roads brought tea, settlers and you. A good threshold shot."],
    ["Cheeyappara", "A roadside stop.", "Two waterfalls beside the Munnar road, usually stronger after rain.", "Notice how quickly you stop looking at the second one."],
    ["Spice plantation", "Walking among cardamom and pepper.", "The plants that drew the ships to Kochi. Much of the labour here is migrant or Tamil.", "Follow the thread back to the waterfront on your first day."]],
  "2026-12-19": [
    ["Tea landscapes", "Walking or riding through the estates.", "British planters cleared forest for tea from the late 1800s and brought Tamil workers, whose descendants still pick. In 2015 thousands of women here struck without the main unions, calling themselves Pembilai Orumai (women's unity), and won a bonus and higher pay.", "What looks like a green wilderness is a factory floor. Ask about work before beauty."],
    ["Editing, laptop work", "Backing up and catching up.", "Ordinary work in an extraordinary place.", "What changes in your attention when the laptop opens?"]],
  "2026-12-20": [["Sit spot", "Sitting in one place, outdoors, doing nothing.", "A core practice in nature connection: same place, long enough for the birds to forget you.", "Your own method, turned on yourself. Write what you'd tell a client afterwards."],
    ["Hike or village", "A walk with no goal.", "The hills hold estate lines, small farms, temples, churches and mosques side by side.", "Ask someone what they'd want a visitor to notice."]],
  "2026-12-21": [["Plantation paths", "Walking the paths round your new base.", "These are workers' routes first and scenic walks second.", "Step aside for people carrying loads, and greet them."]],
  "2026-12-22": [["Guided Chokramudi", "A guided climb of one of Munnar's high peaks, about 2,200 m.", "High grassland and shola, the stunted forest in the folds of the hills. This is Muthuvan country, an Adivasi community of these hills. Neelakurinji, which flowers once in twelve years, grows here. Land grabbing on these slopes was investigated in 2024. Passes come from the Forest Department side; check at Devikulam that the trek is open.", "Being led by someone who knows it. Compare your idea of wilderness with your guide's idea of home."]],
  "2026-12-23": [["Gentle forest walk", "Slow walking, close looking.", "Shola works like a sponge, feeding streams through the dry months.", "Forest bathing has a name at home. Is there one here, or is it just walking?"],
    ["Stream", "Cold water, if safe and allowed.", "Water is purification in Hindu, Christian and Muslim practice, and a nervous-system reset in yours.", "Don't decide which it is too fast."]],
  "2026-12-24": [["Scenic motorbike ride", "Riding the Gap road for pleasure.", "The road was cut through rock and tea, and widening it has brought landslides.", "Freedom for you. Notice what it costs the hill."],
    ["Viewpoints", "Stopping at Lockhart Gap.", "One of the old tea estates, in a wind gap between valleys.", "Christmas Eve a long way from home. What are you missing?"]],
  "2026-12-25": [["", "No plan. Christmas at the hostel.", "Kerala has one of India's largest Christian populations; expect paper stars, carols and Mass alongside everything else.", "Christmas here isn't imported for you. Go to a service if you'd like, without a camera."]],
  "2026-12-26": [
    ["Lakkam Waterfalls", "A break on the way down.", "Water from the Eravikulam hills, on the turn from wet green to dry forest.", "Feel the air change. The rain shadow starts about here."],
    ["Sandalwood forest", "Looking at protected trees from permitted areas.", "Marayoor has Kerala's only natural sandalwood, tens of thousands of trees, each valuable enough to guard from smugglers. Sandalwood is burned, worn and offered across Indian religions.", "A sacred scent behind a fence. What makes something sacred, and what makes it a commodity?"],
    ["Village exploration", "Walking near your homestay.", "Iron Age stone chambers called muniyara, the sage's chamber, stand around here: dozens of dolmens. Marayoor jaggery is boiled from sugarcane and has protected status.", "People chose this valley for burial and for living thousands of years ago."],
    ["Dinner with hosts", "Eating as a guest, if invited.", "Use your right hand, take shoes off, accept a little of everything.", "You're used to holding the space. Here you're being held."]],
  "2026-12-27": [
    ["Meet guides and briefing", "Meeting the people you'll depend on.", "Chinnar's treks are run by the Forest Department with committees from the tribal communities. Muthuvan and Hill Pulaya families still live in settlements inside the sanctuary.", "Use people's own names for themselves. Ask what they'd like you to understand."],
    ["Guided forest trek", "Walking dry forest behind your guides.", "A rain-shadow forest with a fraction of the rain of the hills above: home to the rare grizzled giant squirrel, star tortoise and elephants.", "Reading tracks is attention trained over a lifetime. What does yours miss?"],
    ["Settle into camp", "A night in the forest.", "If it's Vashyappara, the hut sits on a ridge.", "The closest you'll come to your own professional setting. Notice fear, and who makes you feel safe."]],
  "2026-12-28": [["Complete forest experience", "Dawn, and walking out.", "Or the Thoovanam waterfall trek if the overnight isn't running.", "The return is the hardest part of any rite. What will you carry, and what will you drop?"],
    ["Rest and explore", "Arriving in Kanthalloor.", "A high, cool farming village, known as Kerala's fruit bowl.", "From wild to cultivated in one day."]],
  "2026-12-29": [
    ["Guided village", "Visiting farms and orchards with a local guide.", "Kanthalloor won a national gold award for rural tourism in 2023, for a model meant to include women and spread the income. Its garlic has protected status.", "Tourism designed with a village. Ask who benefits and who doesn't."],
    ["Traditional craft", "Seeing something made, such as jaggery.", "Cane juice boiled for hours. Muthuvan growers are closely tied to it, and cheap fakes have pushed the price down.", "Follow one task from start to finish. Buy some."],
    ["Conversation with hosts", "Talking, with no agenda.", "Land, children leaving, weather, money: ordinary things.", "Ask what was gained as well as lost."]],
  "2026-12-30": [["Scenic ride", "The same road back.", "Dry to green, in reverse.", "The road hasn't changed. Say what has."]],
  "2026-12-31": [["New Year", "Celebrating with people you half know.", "A hostel is a temporary community: quick closeness, quick goodbyes.", "Is this belonging, or a rehearsal of it?"]],
  "2027-01-01": [["Rest, read", "The halfway point.", "A year and a journey turning over together.", "What did you come for, and is it still that?"]],
  "2027-01-02": [["Viewpoint and tea", "Looking back at the hills.", "You've had two weeks in one region; most visitors have two days.", "What did staying show you that passing through wouldn't?"],
    ["Explore town", "Evening in Kumily.", "A border town on the Tamil Nadu side and, in this season, a stop for Sabarimala pilgrims: people in black or blue who have kept weeks of vows before walking to Lord Ayyappa's hill shrine.", "A wilderness pilgrimage, happening around you, on a huge scale. Ask about the vow. Don't film people praying."]],
  "2027-01-03": [
    ["Guided forest trek", "Walking in Periyar Tiger Reserve.", "Some guides are former poachers and smugglers who became protectors under a programme from the 1990s. The Mannan and Paliyan people lived here first and were moved as the dam and reserve were made.", "A story about change that isn't therapy, but looks like it. What made it possible?"],
    ["Bamboo rafting", "Crossing the lake on a raft.", "The lake is a reservoir from the Mullaperiyar Dam, finished in 1895, which still sends water to Tamil Nadu and divides the two states. Dead trees stand in the water.", "A wild place made by engineering. Sit with the waiting, animal or not."]],
  "2027-01-04": [["Ride towards", "Dropping from hills to sea level.", "Rubber, then paddy, then canals: much of the land below was won from the lake.", "Mountains become water in a day. Where does your body relax?"],
    ["Sunset by the water", "First evening on the backwaters.", "Vembanad is Kerala's largest lake, a protected wetland under pressure from houseboats, sewage and a salt barrier that helps farmers but changes the fish.", "Beautiful and troubled together. Hold both."]],
  "2027-01-05": [
    ["Guided traditional canoe", "Out before sunrise with a boatman.", "Nearby Kuttanad is one of the few places where rice is grown below sea level. Fishing, farming and tourism all need the same water.", "Stillness at someone else's workplace. Ask what a good day is."],
    ["Village exploration", "Walking or talking with your guide.", "Kumarakom began linking hotels to local growers in 2008, and became a model for responsible tourism in Kerala. The backwater country of The God of Small Things is close by.", "Can a place be visited well? What does your guide think?"]],
  "2027-01-06": [["Return motorbike", "Giving the bike back.", "About three weeks and a lot of trust, ending with a key in a hand.", "A small ritual of completion. Say thank you out loud."],
    ["Transfer to Agonda", "Arriving in Goa.", "Portuguese until 1961: Catholic and Hindu, and long a place outsiders come to reinvent themselves.", "You're now part of that story too."]],
  "2027-01-07": [["Beach and quiet", "Stopping.", "Agonda is a nesting beach for olive ridley turtles, and parts are protected in season. Keep clear of marked nests and avoid lights at night.", "A beach that asks people to be quieter."]],
  "2027-01-08": [["Morning yoga", "Practising, not filming.", "Yoga as taught to travellers is a small, modern part of something much older and more religious.", "What have you borrowed in your own work, and from whom?"]],
  "2027-01-09": [["Coastal walk", "Exploring South Goa slowly.", "Village churches, small temples, fishing families, and land that's suddenly worth a lot.", "Who's been here longest? Talk to them."]],
  "2027-01-10": [["", "Nothing planned.", "Integration: the part of any intense experience that usually gets skipped.", "What keeps coming back when you're not trying?"]],
  "2027-01-11": [["Settle into", "Moving to a different Goa.", "Travellers have settled around Arambol since the late 1960s and 70s. The hippies thinned out; yoga, ecstatic dance and healing arts grew.", "Notice whether you feel at home or suspicious. Both are information."]],
  "2027-01-12": [["", "Finding your rhythm.", "Drummers gather on the beach near sunset, with travellers, long-stayers and locals.", "Take part before you interpret."]],
  "2027-01-13": [["", "Movement or dance, if something calls.", "Ecstatic dance and conscious movement: new forms with old relatives in trance and devotional dance.", "Your body's answer may differ from your opinion."]],
  "2027-01-14": [["", "A conversation about healing.", "A marketplace of breathwork, sound, plant and energy work, with very mixed training. Mid-January is also Makar Sankranti, marking the sun's turn north.", "You're a professional here too. What makes someone safe to heal others?"]],
  "2027-01-15": [["", "The sunset gathering.", "A ritual without one religion: drums, fire, sea.", "What makes it a community rather than a crowd?"]],
  "2027-01-16": [["", "A day off from the film.", "Nothing to collect.", "See what you notice when nobody will ever watch it."]],
  "2027-01-17": [["", "Away from the scene.", "Hills, paddy and villages lie just inland.", "Nature without a workshop attached."]],
  "2027-01-18": [["", "Listening to another traveller.", "Many people here are between lives: after burnout, a loss, a divorce.", "What are they leaving? What are you?"]],
  "2027-01-19": [["", "Meeting someone local.", "Fishing families and Goans whose village became somebody's retreat.", "Hear the scene described from the other side."]],
  "2027-01-20": [["", "Belonging between strangers.", "The last quiet day in the north.", "Who would you miss? Who'd miss you?"]],
  "2027-01-21": [["Beach and goodbyes", "Ending well.", "Goodbyes are easy to skip and hard to repair.", "Say the thing."]],
  "2027-01-22": [["Check in, relax", "Back to Kochi, where you began.", "The same waterfront and nets.", "Stand in the December spot. What do you see this time?"]],
  "2027-01-23": [["Travel to the airport", "Going home.", "Incorporation: the last part of a rite of passage, bringing it back to people who weren't there.", "One thing you'll do differently, small enough to actually do."]],
};
