const GAMES_DATA = [
  {
    slug: 'bgmi',
    name: 'Battlegrounds Mobile India (BGMI)',
    shortName: 'BGMI',
    publisher: 'KRAFTON India',
    platform: 'Mobile',
    genre: 'Battle Royale · Squad Tactical',
    indiaPopularity: 100,
    featured: true,
    accentColor: '#ff9933',
    tagline: 'India’s flagship mobile esports ecosystem — from Discord T3 custom rooms to packed LAN Grand Finals at BGIS & BMPS.',
    launchLinks: {
      directWebUrl: 'https://www.battlegroundsmobileindia.com/',
      androidPlayStore: 'https://play.google.com/store/apps/details?id=com.pubg.imobile',
      iosAppStore: 'https://apps.apple.com/in/app/battlegrounds-mobile-india/id1526436837',
      officialEsportsPortal: 'https://esports.battlegroundsmobileindia.com/'
    },
    majorTournaments: ['BGIS (Battlegrounds Mobile India Series)', 'BMPS (Pro Series)', 'BMSD (Showdown)', 'Skyesports Championship'],
    prizePoolNote: 'Flagship official Indian events historically feature ₹1 Cr – ₹2 Cr+ prize pools.',
    teamSize: '4 Playing + Up to 2 Subs',
    minAge: '16+ (parental consent if under 18)',
    scrimEntry: {
      tierLadder: ['T3 Open Custom Scrims (Free Discord / WhatsApp)', 'T2 Invite / Verified Underdog Lobbies', 'T1 Pro Scrims (Org & Franchise Rosters)'],
      howItWorks: 'Squads register a slot daily (usually 12 PM – 4 PM IST) in verified Discord/WhatsApp servers by sharing team name + 4 player IGNs/UIDs. Admins publish Room ID & Password 10–15 minutes before match start. After each match, IGLs submit result screenshots inside the proof channel to update the daily leaderboard.',
      pointSystem: 'Standard 10-Point System: #1 = 10 pts, #2 = 6 pts, #3 = 5 pts, #4 = 4 pts, #5 = 3 pts, #6 = 2 pts, #7–8 = 1 pt, #9–16 = 0 pts. +1 point per finish.',
      platformsUsed: ['Discord Scrim Servers', 'WhatsApp Guild Groups', 'Krafton Esports Portal', 'Challengermode']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Build a Locked 4-Man Squad + Role Clarity', detail: 'Assign IGL, Assaulter/Entry, Support, and Scout/Refragger. Play 30+ T3 scrims together before official sign-ups.', duration: 'Weeks 1–4' },
      { step: 2, title: 'Register on Official Krafton Esports Portal', detail: 'Verify every player’s BGMI UID, ID proof (Aadhaar/PAN/Passport), phone number, and team logo before roster lock.', duration: 'Registration Window' },
      { step: 3, title: 'Clear In-Game Qualifiers', detail: 'Play 15 classic squad matches during the qualifier week; your top 10 match scores count toward advancement.', duration: '1 Week' },
      { step: 4, title: 'Online Rounds → Quarterfinals → Wildcards', detail: 'Survive lobby cuts using zone rotation discipline, consistent placement points, and clean mid-game fights.', duration: '3–5 Weeks' },
      { step: 5, title: 'Semifinals & LAN Grand Finals', detail: 'Top 16 squads qualify for live broadcast studio / arena LAN Finals with full referee verification & anti-cheat checks.', duration: 'Finals Weekend' }
    ],
    trainingRoutine: {
      dailyFocus: [
        '30 min Training Grounds: recoil sprays (M416, AKM, UMP) at 40m/75m + hip-fire jiggle tracking',
        '30 min TDM Warehouse / Gun Game warm-ups focusing on head-level crosshair & cover peeks',
        '2–3 hrs Scheduled T3/T2 Scrim Block (Erangel, Miramar, Sanhok rotations)',
        '30 min VOD Review: watch dying fights, missed zone timings, and utility waste'
      ],
      recommendedHours: '3.5 – 4.5 hrs/day (with 1 rest day)',
      deviceTips: '90/120 FPS capable phone, cooling fan, low-latency wired earphones, 4-finger claw or gyro enabled. Never use GFX tools or triggers (instant tournament ban).',
      proRoles: ['IGL (In-Game Leader)', 'Entry Fragger / Assaulter', 'Support / Utility Specialist', 'Scout / DMR Anchor']
    },
    registrationGuide: {
      steps: [
        'Create your account on esports.battlegroundsmobileindia.com (or organizer portal like Skyesports / Nodwin).',
        'Each teammate links their active BGMI numeric UID (must meet min level & tier requirement, e.g. Platinum V+).',
        'Upload clear government ID & selfie verification for age/identity checks.',
        'Team captain creates roster, invites 3 starters + optional 1–2 subs, and locks team before deadline.',
        'Join the official Discord server immediately for lobby timings, rule updates, and screenshot uploads.'
      ],
      requiredDocs: ['Valid Aadhaar / Passport / Driving License', 'In-game numeric UID & screenshot', 'Active mobile number & email', 'Guardian consent form (if age 16–17)']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹15,000 (local cups & underdog scrim prize pools)',
      t2Monthly: '₹20,000 – ₹60,000/mo (bootcamp stipends + qualifier winnings)',
      t1Monthly: '₹1,20,000 – ₹8,00,000+/mo (org salary + BGIS/BMPS prize splits + brand deals)',
      creatorNote: 'Many Indian BGMI players earn early income via YouTube Shorts, custom room streaming on YouTube/Loco, and coaching newer squads.'
    },
    order: 1
  },
  {
    slug: 'free-fire-max',
    name: 'Free Fire MAX',
    shortName: 'Free Fire MAX',
    publisher: 'Garena',
    platform: 'Mobile',
    genre: 'Fast-Paced Battle Royale · Guild Wars',
    indiaPopularity: 96,
    featured: true,
    accentColor: '#ff5252',
    tagline: 'Explosive 10-minute matches, gloo-wall mechanics, massive Tier-2/3 Indian guild tournaments, and global FFWS pathways.',
    launchLinks: {
      directWebUrl: 'https://ff.garena.com/',
      androidPlayStore: 'https://play.google.com/store/apps/details?id=com.dts.freefiremax',
      iosAppStore: 'https://apps.apple.com/in/app/free-fire-max/id1480516829',
      officialEsportsPortal: 'https://ffesports.garena.com/'
    },
    majorTournaments: ['FFWS (Free Fire World Series)', 'Booyah Cup India / Regional Opens', 'Clash Squad Cups', 'Community Guild Wars'],
    prizePoolNote: 'Community cups range ₹5k–₹2L; major official regional & global FFWS events reach multi-crore pools.',
    teamSize: '4 Playing + 1–2 Subs',
    minAge: '16+ for official global circuits',
    scrimEntry: {
      tierLadder: ['Open Custom Room Scrims (YouTube / Discord)', 'Paid/Free Guild League Lobbies', 'Invited Tier-1 Regional Scrims'],
      howItWorks: 'Guild leaders book slots via Discord forms or organizer WhatsApp bots. Matches run back-to-back across Bermuda, Purgatory, Alpine, and NeXTerra using official tournament room settings (character skill rules locked).',
      pointSystem: 'Standard 12-Point BR Table: #1 = 12 pts, #2 = 9, #3 = 8, #4 = 7, #5 = 6, #6 = 5, #7 = 4, #8 = 3, #9 = 2, #10 = 1. +1 pt per elimination.',
      platformsUsed: ['Discord Custom Servers', 'YouTube Live Rooms', 'Garena In-Game Esports Tab', 'WhatsApp Guild Managers']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Dominate Clash Squad & Build Guild Synergy', detail: 'Form a tight 4-player roster practicing rush timings, sniper cover, and instant gloo-wall trades.', duration: 'Weeks 1–3' },
      { step: 2, title: 'Join Verified Daily Custom Scrims', detail: 'Play 2–3 evening lobbies per day to build match temperament and track team placement consistency.', duration: 'Weeks 4–8' },
      { step: 3, title: 'Enter In-Game Cup / Open Qualifiers', detail: 'Complete Clash Squad or BR Cup registration directly through the in-game esports tab or official portal.', duration: 'Match Day' },
      { step: 4, title: 'Regional League & Play-Ins', detail: 'Consistent kill + placement points push squads into broadcasted league weeks and offline LAN qualifiers.', duration: '1–2 Months' }
    ],
    trainingRoutine: {
      dailyFocus: [
        '25 min Training Island: one-tap headshot tracking & fast gloo-wall crouch placement',
        '30 min 4v4 Clash Squad custom scrims for close-range burst discipline',
        '2 hrs Full-map BR Custom Scrims practicing zone holds and sniper angles',
        '20 min Sensitivity & HUD review + character skill combo meta check'
      ],
      recommendedHours: '3 – 4 hrs/day',
      deviceTips: 'High touch-sampling rate display, smooth graphics + high FPS mode for consistent gloo-wall speed, stable 5G/Wi-Fi under 45ms ping.',
      proRoles: ['Rusher (Primary Entry)', 'Sniper / Support', 'Grenadier / Mid-Range', 'IGL / Rotator']
    },
    registrationGuide: {
      steps: [
        'Verify your Free Fire MAX UID meets tournament rank & account-age rules.',
        'Lock your 4 starters + 1 sub inside the official Esports Tab or organizer form.',
        'Ensure character skill loadouts and pet rules comply with the tournament rulebook.',
        'Capture lobby & end-screen screenshots for every match to avoid scoring disputes.'
      ],
      requiredDocs: ['Free Fire MAX numeric UID', 'Valid ID proof for LAN / cash payout events', 'Team logo & verified Discord tag']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹12,000 (guild cups & daily room winnings)',
      t2Monthly: '₹15,000 – ₹45,000/mo (org sponsorships + creator tournaments)',
      t1Monthly: '₹80,000 – ₹5,00,000+/mo (signed roster salary + international qualifiers)',
      creatorNote: 'Fast highlight editing (one-taps, 1v4 clutches) drives huge reach on YouTube Shorts and Instagram Reels in India.'
    },
    order: 2
  },
  {
    slug: 'clash-of-clans',
    name: 'Clash of Clans',
    shortName: 'Clash of Clans',
    publisher: 'Supercell',
    platform: 'Mobile',
    genre: 'Strategy · Base Design & 5v5 Wars',
    indiaPopularity: 91,
    featured: true,
    accentColor: '#ffb020',
    tagline: 'Pure strategic mastery with India’s huge clan culture — climb CWL, community 5v5 leagues, and Supercell’s World Championship.',
    launchLinks: {
      directWebUrl: 'https://link.clashofclans.com/',
      androidPlayStore: 'https://play.google.com/store/apps/details?id=com.supercell.clashofclans',
      iosAppStore: 'https://apps.apple.com/in/app/clash-of-clans/id529479190',
      officialEsportsPortal: 'https://esports.clashofclans.com/'
    },
    majorTournaments: ['Clash of Clans World Championship', 'Golden Ticket Qualifiers', 'Clan War Leagues (Champ 1)', 'Community 5v5 Cups'],
    prizePoolNote: 'World Championship prize pool historically reaches $1,000,000 USD globally (~₹8 Cr+).',
    teamSize: '5 Players (5v5 Friendly War)',
    minAge: '16+ (Supercell ToS compliant)',
    scrimEntry: {
      tierLadder: ['CWL & High-Legend Clan Wars', 'Discord 5v5 Friendly War Scrims', 'ESL / Official Golden Ticket Qualifiers'],
      howItWorks: 'Clans schedule 5v5 Friendly Wars (15m prep + 1 hr battle) through Discord matchmaking servers. Both teams rotate custom anti-3-star bases and score on total stars first, then destruction percentage tiebreaker.',
      pointSystem: '5v5 War Format: Each player attacks once (max 15 stars). Tiebreaker #1: Total destruction %, Tiebreaker #2: Average attack duration.',
      platformsUsed: ['Supercell Esports Hub', 'Discord Friendly War Servers', 'Challengermode', 'In-Game Clan War Leagues']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Max Top Town Hall & Push Legend League', detail: 'Maintain 5,800+ Legend trophies to face meta anti-3-star layouts daily under live pressure.', duration: 'Ongoing' },
      { step: 2, title: 'Join a Competitive Champ-Tier Clan', detail: 'Enter organized 5v5 clans that run weekly friendly wars, voice planning, and base-building teams.', duration: 'Weeks 1–6' },
      { step: 3, title: 'Register for Official Monthly Qualifiers', detail: 'Sign up your 5-player roster on Supercell’s esports portal with clean Supercell IDs (no account sharing!).', duration: 'Monthly' },
      { step: 4, title: 'Swiss Bracket → Golden Ticket Finals → Worlds', detail: 'Win monthly qualifier playoffs to earn a Golden Ticket directly to the Clash World Championship LAN.', duration: 'Season Cycle' }
    ],
    trainingRoutine: {
      dailyFocus: [
        'Use all 8 Legend League hits daily with written pre-attack plans (funnel, hero timing, spell count)',
        'Test 2–3 Friendly Challenges against teammate anti-3-star bases',
        'Review replay timing: track queen/warden ability value and cleanup deployment',
        'Stay synced on balance patch meta shifts & hero equipment synergies'
      ],
      recommendedHours: '1.5 – 2.5 hrs/day (highly student-friendly!)',
      deviceTips: 'A tablet/iPad offers maximum precision for multi-finger spell drops and troop deployment; keep screen clean and notifications muted.',
      proRoles: ['Base Builder (Defense Meta)', 'Queen Charge / Root Rider Specialist', 'Air Attack Specialist', 'War Caller / Plan Checker']
    },
    registrationGuide: {
      steps: [
        'Link your maxed Town Hall strictly to your own Supercell ID (Fair Play bans shared/bought accounts).',
        'Form a 5-player team (check current TH level requirement for official cups).',
        'Register on esports.clashofclans.com or Challengermode qualifier brackets.',
        'Pass Supercell Fair Play & account ownership verification before bracket lock.'
      ],
      requiredDocs: ['Personal Supercell ID tag (#...)', 'Government ID (for Worlds/cash payouts)', 'Discord account for match admin check-ins']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹10,000 (5v5 community leagues & base-selling gigs)',
      t2Monthly: '₹15,000 – ₹60,000/mo (paid base builder / coaching / mid-tier cups)',
      t1Monthly: '₹1,00,000 – ₹7,00,000+/mo (signed org + World Championship prize shares)',
      creatorNote: 'Base building packs, attack strategy tutorials, and Legend push streams earn steady recurring income on YouTube & Patreon.'
    },
    order: 3
  },
  {
    slug: 'cod-mobile',
    name: 'Call of Duty: Mobile',
    shortName: 'CODM',
    publisher: 'Activision / TiMi',
    platform: 'Mobile',
    genre: 'Tactical FPS · 5v5 MP & BR',
    indiaPopularity: 84,
    featured: true,
    accentColor: '#00e5ff',
    tagline: 'High-tempo 5v5 Hardpoint, S&D, and Control with an established global World Championship open to Indian squads.',
    launchLinks: {
      directWebUrl: 'https://www.callofduty.com/mobile',
      androidPlayStore: 'https://play.google.com/store/apps/details?id=com.activision.callofduty.shooter',
      iosAppStore: 'https://apps.apple.com/in/app/call-of-duty-mobile/id1287282214',
      officialEsportsPortal: 'https://www.callofduty.com/mobile/esports'
    },
    majorTournaments: ['CODM World Championship (Stages 1–5)', 'Regional Masters', 'India Invitational Cups'],
    prizePoolNote: 'CODM World Championship historically exceeds $1,000,000 USD globally.',
    teamSize: '5 Playing + 1 Sub',
    minAge: '18+ for World Championship Stage 4/5',
    scrimEntry: {
      tierLadder: ['T3 Discord Custom Scrims', 'Stage 2/3 Ranked Team Qualifiers', 'T1 Regional Org Scrims'],
      howItWorks: 'Two 5-player rosters book a Best-of-5 or Best-of-7 private lobby (Hardpoint, Search & Destroy, Control) with banned scorestreaks/perks enforced per official ruleset.',
      pointSystem: 'Standard Best-of-5 series: first team to 3 map wins (Map 1 HP, Map 2 S&D, Map 3 Control, Map 4 HP, Map 5 S&D).',
      platformsUsed: ['CODM In-Game Championship Hub', 'Discord Scrim Networks', 'Challengermode']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Stage 1: Solo Ranked Qualifier', detail: 'Play 10 ranked MP matches during qualifier weekends to hit the point threshold.', duration: '4 Weekends' },
      { step: 2, title: 'Stage 2: Team Play (30 Ranked Matches)', detail: 'Lock a 5-player roster and play 30 ranked matches together to reach your regional top cut.', duration: '2 Weeks' },
      { step: 3, title: 'Stage 3–4: Regional Playoffs', detail: 'Double-elimination custom lobby brackets against top Indian & South Asian teams.', duration: '1 Month' },
      { step: 4, title: 'Stage 5: World Championship LAN', detail: 'Top regional champions fly to the global Championship Finals.', duration: 'Finals' }
    ],
    trainingRoutine: {
      dailyFocus: [
        '20 min Practice Range: sniper quick-scope / SMG movement slide-cancels',
        '1 hr Hardpoint spawn anchors & rotation timing drills',
        '2 hrs Scrim block (mixed HP / S&D / Control)',
        '20 min VOD check on trophy system & smoke usage'
      ],
      recommendedHours: '3 – 4 hrs/day',
      deviceTips: 'Phones ONLY (tablets banned in official CODM World Championship!). Train on the exact phone model you compete on.',
      proRoles: ['Slayer (SMG)', 'Anchor (AR / Spawns)', 'Objective / Flex', 'Sniper (S&D Specialist)', 'IGL']
    },
    registrationGuide: {
      steps: [
        'Register directly inside the in-game World Championship tab during Stage 1.',
        'Build a 5-player roster with matching region eligibility and Activision IDs.',
        'Confirm zero prohibited items (emulators/controllers/tablets strictly disallowed in mobile tournaments).'
      ],
      requiredDocs: ['Activision / CODM UID', 'Passport / Govt ID for Stage 4+', 'Eligible phone device check']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹10,000 (weekly Discords & campus LANs)',
      t2Monthly: '₹15,000 – ₹40,000/mo (regional league stipends)',
      t1Monthly: '₹80,000 – ₹4,00,000+/mo (signed roster + global finals prize splits)',
      creatorNote: 'Gunsmith loadouts, ranked nukes, and movement tutorials perform consistently well in India.'
    },
    order: 4
  },
  {
    slug: 'pokemon-unite',
    name: 'Pokémon UNITE',
    shortName: 'Pokémon UNITE',
    publisher: 'The Pokémon Company / TiMi',
    platform: 'Mobile & PC',
    genre: '5v5 MOBA · 10-Min Matches',
    indiaPopularity: 79,
    featured: false,
    accentColor: '#ffe066',
    tagline: 'Fast 10-minute teamfight MOBA with dedicated India Championship Series slots directly into the Pokémon World Championships.',
    launchLinks: {
      directWebUrl: 'https://unite.pokemon.com/en-us/',
      androidPlayStore: 'https://play.google.com/store/apps/details?id=jp.pokemon.pokemonunite',
      iosAppStore: 'https://apps.apple.com/in/app/pok%C3%A9mon-unite/id1512321575',
      officialEsportsPortal: 'https://unite.pokemon.com/en-us/championship/'
    },
    majorTournaments: ['Pokémon UNITE India Championship', 'Asia Champions League', 'Pokémon World Championships'],
    prizePoolNote: 'Official India qualifiers feed directly into multi-lakh regional & $500k+ global Worlds pools.',
    teamSize: '5 Playing + 1 Sub',
    minAge: '16+ (Master Division)',
    scrimEntry: {
      tierLadder: ['Master Rank 5-Stacks', 'Community Draft Scrims', 'Official Battlefy Monthly Qualifiers'],
      howItWorks: 'Teams run Tournament Mode custom lobbies (all held items synced, pick/ban draft active) in Bo3/Bo5 series coordinated via Discord.',
      pointSystem: 'Series Wins (Bo3 / Bo5). Championship Points awarded per monthly qualifier placement.',
      platformsUsed: ['Battlefy', 'Discord India UNITE Hub', 'In-Game Tournament Mode']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Build a 5-Player Role Core', detail: 'Lock Jungle/Speedster, Top/Bottom Carry, Tank Defender, and Exp-Share Supporter.', duration: 'Weeks 1–3' },
      { step: 2, title: 'Register Monthly Open Qualifiers on Battlefy', detail: 'Free open entry for Indian residents meeting age and Fair Play requirements.', duration: 'Monthly' },
      { step: 3, title: 'Regional Finals & India Seed', detail: 'Accumulate Championship Points to secure India’s direct World Championship invite.', duration: '6 Months' }
    ],
    trainingRoutine: {
      dailyFocus: ['Draft pick/ban simulation (20 min)', 'Rayquaza 2:00 objective fight timing drills', '90 min 5v5 custom draft scrims'],
      recommendedHours: '2 – 3 hrs/day',
      deviceTips: 'Stable ping + clear voice comms for Unite Move cooldown syncing.',
      proRoles: ['Jungle Carry', 'Lane All-Rounder', 'Attacker', 'Defender', 'Supporter']
    },
    registrationGuide: {
      steps: ['Create a Pokémon Trainer Club account', 'Register team on Battlefy India Qualifier page', 'Check in 30 minutes before Round 1'],
      requiredDocs: ['Trainer ID', 'Age/Residency ID for Regional Finals']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹8,000 (community brackets)',
      t2Monthly: '₹12,000 – ₹35,000/mo (regional orgs)',
      t1Monthly: '₹60,000 – ₹3,00,000+/mo (Worlds qualifiers + sponsorships)',
      creatorNote: 'Low competition barrier compared to BGMI makes it a strong breakout path for Indian MOBA students.'
    },
    order: 5
  },
  {
    slug: 'valorant',
    name: 'VALORANT',
    shortName: 'VALORANT',
    publisher: 'Riot Games',
    platform: 'PC',
    genre: '5v5 Tactical FPS',
    indiaPopularity: 95,
    featured: true,
    accentColor: '#ff4655',
    tagline: 'India’s #1 PC tactical shooter — Premier, VCT Challengers South Asia, and packed collegiate LAN tournaments.',
    launchLinks: {
      directWebUrl: 'https://playvalorant.com/en-in/',
      officialEsportsPortal: 'https://valorantesports.com/'
    },
    majorTournaments: ['VCT Challengers South Asia', 'VALORANT Premier', 'VCT Pacific / Champions', 'Indian Collegiate Cups'],
    prizePoolNote: 'VCT South Asia pays multi-lakh pools; VCT Champions reaches $2.25M USD globally.',
    teamSize: '5 Playing + 1–2 Subs',
    minAge: '16+ (18+ for Tier-1 VCT International)',
    scrimEntry: {
      tierLadder: ['Ascendant/Immortal Premier Teams', 'Discord T3/T2 Scrims (Mumbai Server)', 'VCL South Asia Org Scrims'],
      howItWorks: 'Team captains post LFP/LFS (Looking For Scrim) cards specifying rank average, map preference, and time slot (usually 7–11 PM IST on Mumbai server). Standard format is full 24-round play-out.',
      pointSystem: 'Standard MR12 (First to 13 rounds, overtime win-by-2). Scrims often play all 24 rounds for practice.',
      platformsUsed: ['VALORANT Premier', 'Discord India Scrim Servers', 'VLR.gg', 'Challengermode']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Hit Immortal+ & Build Team Chemistry', detail: 'Specialize in 1–2 roles (Duelist, Initiator, Controller, Sentinel) and maintain disciplined comms.', duration: 'Ongoing' },
      { step: 2, title: 'Dominate VALORANT Premier (Contender/Invite)', detail: 'Win weekly Premier matches inside the client to qualify directly into Challengers South Asia Open Qualifiers.', duration: '1 Act' },
      { step: 3, title: 'VCT Challengers South Asia Splits', detail: 'Compete against top Indian orgs in broadcasted league splits with coaches and analysts.', duration: '3–4 Months' },
      { step: 4, title: 'Ascension → VCT Pacific Franchise', detail: 'Regional winners battle for a slot inside Riot’s premier global franchise league.', duration: 'Annual LAN' }
    ],
    trainingRoutine: {
      dailyFocus: [
        '25 min Aimlabs / Kovaak’s (micro-flicks, tracking, static precision)',
        '20 min Deathmatch focusing purely on crosshair placement & burst discipline',
        '3 hrs 5v5 Scrim Block on Mumbai server (1–2 maps + post-scrim debrief)',
        '30 min Pro VOD study for agent lineups & mid-round protocols'
      ],
      recommendedHours: '4 hrs/day',
      deviceTips: '144Hz–240Hz monitor, lightweight wireless mouse (~45–65g), 400–800 DPI, Ethernet cable to Mumbai server (sub-30ms ideal).',
      proRoles: ['Duelist (Entry)', 'Initiator (Info/Flash)', 'Controller (Smokes)', 'Sentinel (Lurk/Anchor)', 'IGL']
    },
    registrationGuide: {
      steps: [
        'Verify your Riot Account with 2FA & SMS verification.',
        'Build a 5–7 player roster inside the in-game Premier tab or VCT organizer portal.',
        'Submit Riot IDs (Name#TAG), age verification, and fair-play history.',
        'Check in on match day via official tournament Discord.'
      ],
      requiredDocs: ['Riot ID & Tracker link', 'Govt ID (for cash/LAN)', 'SMS-verified Riot account']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹15,000 (collegiate & weekend cups)',
      t2Monthly: '₹25,000 – ₹75,000/mo (VCL South Asia teams)',
      t1Monthly: '₹1,50,000 – ₹10,00,000+/mo (VCT Pacific orgs + bundle sales)',
      creatorNote: 'India’s PC streaming scene on YouTube loves VALORANT ranked climbs, lineups, and watch-parties.'
    },
    order: 6
  },
  {
    slug: 'cs2',
    name: 'Counter-Strike 2',
    shortName: 'CS2',
    publisher: 'Valve',
    platform: 'PC',
    genre: '5v5 Tactical FPS',
    indiaPopularity: 88,
    featured: true,
    accentColor: '#f5a623',
    tagline: 'The legendary grandfather of esports — pure mechanical skill, open global circuit, FACEIT ladder, and huge Major ecosystems.',
    launchLinks: {
      directWebUrl: 'https://store.steampowered.com/app/730/CounterStrike_2/',
      pcLaunchUri: 'steam://rungameid/730',
      officialEsportsPortal: 'https://www.hltv.org/'
    },
    majorTournaments: ['CS2 Majors', 'ESL Challenger / Pro League', 'BLAST Open', 'Skyesports / Indian LANs'],
    prizePoolNote: 'CS2 Majors pay $1.25M+ USD per event plus millions in sticker capsule revenue for qualified pros.',
    teamSize: '5 Playing + 1 Coach',
    minAge: '16+ (most organizers)',
    scrimEntry: {
      tierLadder: ['FACEIT Levels 6–10 Mixes', 'Open India / SEA Scrim Discords (pracc.com)', 'ESEA Open / ESL Open Qualifiers'],
      howItWorks: 'Teams book 1-hour map slots on pracc.com or Discord using private dedicated 128-tick/sub-tick servers. Both sides practice pistol rounds, executes, and CT holds.',
      pointSystem: 'MR12 (First to 13 rounds, overtime 6-round sets).',
      platformsUsed: ['FACEIT', 'ESEA League', 'pracc.com', 'Challengermode']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Grind FACEIT Level 10 (2,000+ ELO)', detail: 'Master utility lineups (smokes, pop-flashes, molotovs) and trade-fragging fundamentals.', duration: 'Ongoing' },
      { step: 2, title: 'Compete in ESEA Open & Regional Cups', detail: 'Play structured weekly official matches across India/SEA.', duration: '1 Season' },
      { step: 3, title: 'Valve Major Open Qualifiers / RMR', detail: 'Any 5-stack can enter open qualifiers to earn sticker fame & global LAN spots.', duration: 'Twice Yearly' }
    ],
    trainingRoutine: {
      dailyFocus: ['30 min aim_botz + spray control master maps', '20 min utility lineup practice server', '2–3 hrs FACEIT/Scrim matches', '30 min demo review'],
      recommendedHours: '3.5 – 4.5 hrs/day',
      deviceTips: 'High steady FPS (300+), 144Hz–360Hz monitor, wired Ethernet to Singapore/India servers.',
      proRoles: ['Entry Fragger', 'AWPer', 'Support', 'Lurker', 'IGL']
    },
    registrationGuide: {
      steps: ['Link Steam account to FACEIT + install FACEIT Anti-Cheat', 'Register 5-player roster on ESEA/ESL/Skyesports portal', 'Enable Steam Guard Mobile Authenticator'],
      requiredDocs: ['Steam64 ID (clean VAC history)', 'FACEIT verified profile', 'Govt ID for LAN travel']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹15,000 (local LANs & SEA cups)',
      t2Monthly: '₹25,000 – ₹80,000/mo (regional orgs)',
      t1Monthly: '₹2,00,000 – ₹25,00,000+/mo (Major salaries + sticker capsules)',
      creatorNote: 'High global prestige; coaches and demo analysts from India also work remotely for international rosters.'
    },
    order: 7
  },
  {
    slug: 'league-of-legends',
    name: 'League of Legends',
    shortName: 'LoL',
    publisher: 'Riot Games',
    platform: 'PC',
    genre: '5v5 Strategy MOBA',
    indiaPopularity: 76,
    featured: false,
    accentColor: '#38bdf8',
    tagline: 'The world’s biggest esports viewership title — deep macro theory, collegiate leagues, and global Worlds ecosystem.',
    launchLinks: {
      directWebUrl: 'https://www.leagueoflegends.com/en-sg/',
      officialEsportsPortal: 'https://lolesports.com/'
    },
    majorTournaments: ['Worlds', 'MSI', 'LCP / PCS Regional League', 'Indian Collegiate Clash Cups'],
    prizePoolNote: 'Worlds exceeds $2.2M+ USD base pool plus digital revenue sharing.',
    teamSize: '5 Playing + 1–2 Subs',
    minAge: '17+ for Tier-1 Riot leagues',
    scrimEntry: {
      tierLadder: ['Clash In-Game Weekend Tournaments', 'Discord 5v5 Scrims (SG Server)', 'Regional Amateur Leagues'],
      howItWorks: 'Teams run Bo3 custom draft lobbies focusing on wave states, jungle pathing, objective setup (Drake/Baron), and vision control.',
      pointSystem: 'Bo3 / Bo5 Match Series.',
      platformsUsed: ['In-Game Clash', 'Discord SG/India Scrims', 'Battlefy']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Master One Role to Diamond/Master+', detail: 'Deep champion pool (3–4 meta picks) with strong CS/min and map awareness.', duration: 'Ongoing' },
      { step: 2, title: 'Win Clash & Collegiate Brackets', detail: 'Build competitive draft habits in Bo3 team formats.', duration: 'Monthly' },
      { step: 3, title: 'Enter Amateur/Academy Tryouts', detail: 'Apply to APAC/SEA academy rosters using op.gg stats and VOD highlights.', duration: 'Seasonal' }
    ],
    trainingRoutine: {
      dailyFocus: ['15 min last-hitting CS drill in Practice Tool', '2–3 hrs focused Solo Queue / 5v5 Scrim blocks', '30 min lane-phase VOD review'],
      recommendedHours: '3 – 4 hrs/day',
      deviceTips: '60+ FPS stable PC, Ethernet to Singapore server for lowest India ping (~40–65ms).',
      proRoles: ['Top Lane', 'Jungle', 'Mid Lane', 'Bot / ADC', 'Support']
    },
    registrationGuide: {
      steps: ['Create Riot account on Singapore (SG2) server', 'Form 5-player roster for Clash / Battlefy cups', 'Lock roles and check in 45 min before match'],
      requiredDocs: ['Riot ID & OP.GG link', 'Valid ID for cash tournaments']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹10,000 (campus & Clash prizes)',
      t2Monthly: '₹20,000 – ₹60,000/mo (academy teams)',
      t1Monthly: '₹1,50,000 – ₹20,00,000+/mo (global leagues)',
      creatorNote: 'Educational macro guides and coaching VOD reviews build loyal international audiences.'
    },
    order: 8
  },
  {
    slug: 'dota-2',
    name: 'Dota 2',
    shortName: 'Dota 2',
    publisher: 'Valve',
    platform: 'PC',
    genre: '5v5 Hardcore MOBA',
    indiaPopularity: 74,
    featured: false,
    accentColor: '#e11d48',
    tagline: 'Unmatched tactical depth and legendary open qualifiers to The International — huge legacy scene in Indian colleges.',
    launchLinks: {
      directWebUrl: 'https://www.dota2.com/home',
      pcLaunchUri: 'steam://rungameid/570',
      officialEsportsPortal: 'https://liquipedia.net/dota2/Main_Page'
    },
    majorTournaments: ['The International (TI)', 'ESL One / DreamLeague', 'Riyadh Masters', 'Indian College LANs'],
    prizePoolNote: 'Top global events historically range $1M – $10M+ USD.',
    teamSize: '5 Playing + 1 Coach',
    minAge: '16+ (most organizers)',
    scrimEntry: {
      tierLadder: ['In-house Indian Discord Lobbies', 'SEA Open Scrims (5v5 Captain’s Mode)', 'Open Qualifiers (FACEIT / Challengermode)'],
      howItWorks: 'Two 5-stacks host a private SEA server lobby in Captain’s Mode (full pick/ban draft). Games run 35–50 minutes with immediate replay analysis.',
      pointSystem: 'Bo2 / Bo3 / Bo5 Captain’s Mode series.',
      platformsUsed: ['FACEIT Open Qualifiers', 'Discord India Dota', 'Dotabuff / Stratz']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Climb Immortal Bracket', detail: 'Reach top-rank MMR focusing on farming efficiency, teamfight positioning, and item timing.', duration: 'Ongoing' },
      { step: 2, title: 'Enter Regional Open Qualifiers', detail: 'Open to any 5-player stack on SEA servers aiming for Closed Qualifiers.', duration: 'Seasonal' },
      { step: 3, title: 'LAN Finals & International Stage', detail: 'Progress through regional qualifiers to global studio LANs.', duration: 'Annual' }
    ],
    trainingRoutine: {
      dailyFocus: ['Last-hit trainer (15 min)', '2–3 hrs Captain’s Mode scrims', 'Replay analysis of farming patterns & smoke ganks'],
      recommendedHours: '3 – 4 hrs/day',
      deviceTips: 'Ethernet to SEA server (Singapore) for sub-55ms ping.',
      proRoles: ['Pos 1 Carry', 'Pos 2 Mid', 'Pos 3 Offlane', 'Pos 4 Soft Support', 'Pos 5 Hard Support']
    },
    registrationGuide: {
      steps: ['Link Steam account to FACEIT / organizer portal', 'Set Captain’s Mode team banner & roster', 'Keep Dotabuff/Stratz profile public for scouts'],
      requiredDocs: ['Steam64 ID', 'Govt ID for international travel']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹10,000 (college LANs & in-house cups)',
      t2Monthly: '₹20,000 – ₹70,000/mo (SEA stack sponsors)',
      t1Monthly: '₹2,00,000 – ₹30,00,000+/mo (major orgs & TI prize splits)',
      creatorNote: 'High prize pools mean even a single breakout LAN run can transform a player’s career.'
    },
    order: 9
  },
  {
    slug: 'rocket-league',
    name: 'Rocket League',
    shortName: 'Rocket League',
    publisher: 'Psyonix / Epic Games',
    platform: 'PC',
    genre: '3v3 Vehicular Sport',
    indiaPopularity: 70,
    featured: false,
    accentColor: '#60a5fa',
    tagline: 'Pure physics-based sport esports — easy to understand for any viewer, super rewarding mechanics, and RLCS APAC open qualifiers.',
    launchLinks: {
      directWebUrl: 'https://www.rocketleague.com/',
      officialEsportsPortal: 'https://esports.rocketleague.com/'
    },
    majorTournaments: ['RLCS APAC Open Qualifiers', 'College Carball', 'Community 3v3 Cups'],
    prizePoolNote: 'RLCS global season awards millions across APAC, EU, NA & Majors.',
    teamSize: '3 Playing + 1 Sub',
    minAge: '13+ (RLCS open eligibility)',
    scrimEntry: {
      tierLadder: ['In-Game Automated 3v3 Tournaments', 'Discord 6Mans Mixes', 'RLCS Open Scrims'],
      howItWorks: 'Two 3-player squads play Bo5 private matches rotating across standard arenas, working on boost control, back-post rotations, and passing plays.',
      pointSystem: 'Bo5 / Bo7 Series.',
      platformsUsed: ['start.gg (RLCS Official)', 'Discord India RL', 'Ballchasing.com']
    },
    qualificationRoadmap: [
      { step: 1, title: 'Hit Grand Champion / SSL', detail: 'Develop fast aerials, recovery wave-dashes, and clean 3v3 rotation discipline.', duration: 'Ongoing' },
      { step: 2, title: 'Sign Up on start.gg for RLCS APAC', detail: 'Totally open entry — zero franchise gatekeeping.', duration: 'Every Split' },
      { step: 3, title: 'Double-Elim → Swiss → Regional Main Event', detail: 'Top APAC squads earn official broadcast slots and cash payouts.', duration: 'Monthly' }
    ],
    trainingRoutine: {
      dailyFocus: ['30 min Free Play / Workshop rings & dribble maps', '90 min 3v3 scrims / 6Mans', '20 min Ballchasing replay review'],
      recommendedHours: '2 – 3 hrs/day',
      deviceTips: 'Use a low-latency wired controller (DS4/DualSense/Xbox) with high refresh monitor.',
      proRoles: ['1st Man (Challenger)', '2nd Man (Support/Pass)', '3rd Man (Anchor/Clear)']
    },
    registrationGuide: {
      steps: ['Create Epic Games & start.gg accounts', 'Form 3-player squad on RLCS APAC portal', 'Verify age/parental consent if under 18'],
      requiredDocs: ['Epic Games ID', 'start.gg profile', 'Guardian consent if 13–17']
    },
    earningPaths: {
      t3Monthly: '₹0 – ₹8,000 (community cups)',
      t2Monthly: '₹15,000 – ₹45,000/mo (APAC regional placements)',
      t1Monthly: '₹80,000 – ₹5,00,000+/mo (signed APAC/Major roster)',
      creatorNote: 'One of the youngest-friendly official esports circuits (13+ eligible!).'
    },
    order: 10
  }
];

module.exports = { GAMES_DATA };
