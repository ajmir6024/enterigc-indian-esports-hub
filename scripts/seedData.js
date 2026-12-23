const User = require('../models/User');
const ProgramModule = require('../models/ProgramModule');
const TrainingSession = require('../models/TrainingSession');
const Progress = require('../models/Progress');
const Application = require('../models/Application');
const Announcement = require('../models/Announcement');
const Game = require('../models/Game');
const GameTimeLog = require('../models/GameTimeLog');
const { GAMES_DATA } = require('./gamesSeedData');

function futureDate(daysFromNow, hourUTC, minute = 0) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + daysFromNow);
  d.setUTCHours(hourUTC, minute, 0, 0);
  return d;
}

const MODULES_DATA = [
  {
    code: 'MOB-101',
    title: 'BGMI & Mobile BR Fundamentals: Claw, Gyro & Zones',
    track: 'Competitive Skills',
    level: 'Foundation',
    weeks: 3,
    hours: 18,
    leadCoach: 'Arjun "NOVA" Deshmukh',
    gameFocus: 'BGMI / Free Fire MAX',
    order: 1,
    summary: 'Build tournament-grade mobile mechanics: 4-finger claw HUD layout, gyro sensitivity calibration, recoil stability, and safe zone rotations.',
    outcomes: [
      'Tune sensitivity for consistent sprays & hip-fire duels on your phone',
      'Design a repeatable 30-min Training Grounds + TDM warm-up',
      'Avoid early edge-pin eliminations with scouting vehicles & zone prediction'
    ],
    lessons: [
      { title: 'HUD Ergonomics, Claw Grip & Gyro Calibration', durationMin: 40, type: 'Video Lab' },
      { title: 'Training Grounds Spray & Jiggle Drills', durationMin: 45, type: 'Live Drill' },
      { title: 'Erangel & Miramar Hard-Shift Rotations', durationMin: 50, type: 'VOD Breakdown' },
      { title: 'Zone Entry & Utility Benchmark Test', durationMin: 45, type: 'Assessment' }
    ]
  },
  {
    code: 'MOB-202',
    title: 'Entry-Level Scrims, Slot Booking & Point Table Mastery',
    track: 'Competitive Skills',
    level: 'Academy',
    weeks: 2,
    hours: 14,
    leadCoach: 'Kabir "ClutchOps" Nair',
    gameFocus: 'BGMI / Free Fire / CODM',
    order: 2,
    summary: 'Learn how real Indian T3 → T2 → T1 scrim ecosystems run: Discord slot booking, drop-spot claiming, screenshot proof submission, and risk-reward scoring.',
    outcomes: [
      'Navigate T3 Discord/WhatsApp scrim servers like a disciplined pro squad',
      'Calculate finish vs. placement value under 10-pt and 12-pt BR rulesets',
      'Run structured 15-minute post-scrim debriefs without team tilt'
    ],
    lessons: [
      { title: 'Slot Booking, Rulebooks & Screenshot Proof SOP', durationMin: 35, type: 'Case Study' },
      { title: 'Claiming & Defending Drop Spots in T2 Lobbies', durationMin: 45, type: 'Video Lab' },
      { title: 'Live T3 Scrim Simulation & Point Tracking', durationMin: 60, type: 'Live Drill' }
    ]
  },
  {
    code: 'STR-105',
    title: 'Strategy Mastery: Clash of Clans 5v5 Wars & Base Meta',
    track: 'Competitive Skills',
    level: 'Academy',
    weeks: 3,
    hours: 16,
    leadCoach: 'Rohan "MetaTH" Iyer',
    gameFocus: 'Clash of Clans / UNITE',
    order: 3,
    summary: 'Plan surgical 3-star attacks, counter anti-3-star layouts, manage Clan War Leagues, and prepare for Supercell Golden Ticket qualifiers.',
    outcomes: [
      'Break down any base in 90 seconds with funnel & hero timing plans',
      'Understand percentage tiebreakers in 5v5 Friendly War formats',
      'Build a Fair Play compliant squad for monthly qualifiers'
    ],
    lessons: [
      { title: 'Reading Base Pathing & Trap Baits', durationMin: 40, type: 'Video Lab' },
      { title: 'Spell Timing & Hero Equipment Synergies', durationMin: 45, type: 'Case Study' },
      { title: 'Live 5v5 Friendly War Breakdown', durationMin: 55, type: 'VOD Breakdown' }
    ]
  },
  {
    code: 'PC-201',
    title: 'Tactical PC FPS: VALORANT & CS2 Aim, Macro & Premier',
    track: 'Competitive Skills',
    level: 'Academy',
    weeks: 4,
    hours: 24,
    leadCoach: 'Viktor Varga',
    gameFocus: 'VALORANT / CS2',
    order: 4,
    summary: 'Crosshair discipline, economic cycles, trade spacing, utility protocols, and climbing from ranked Premier / FACEIT to VCL South Asia.',
    outcomes: [
      'Build a structured Aimlabs + DM daily warm-up',
      'Call default setups and mid-round fakes clearly on Mumbai/SEA servers',
      'Scout opponent setups from replay demos before official matches'
    ],
    lessons: [
      { title: 'Crosshair Placement & Deadzone Movement', durationMin: 40, type: 'Video Lab' },
      { title: 'Economy Force-Buys & Anti-Eco Discipline', durationMin: 45, type: 'Case Study' },
      { title: 'Pro VOD Breakdown: VCL South Asia Maps', durationMin: 60, type: 'VOD Breakdown' },
      { title: 'Mid-Round IGL Adaptation Drill', durationMin: 50, type: 'Live Drill' }
    ]
  },
  {
    code: 'IND-101',
    title: 'Indian Esports Economy: How Players & Orgs Earn Money',
    track: 'Esports Industry',
    level: 'Foundation',
    weeks: 3,
    hours: 16,
    leadCoach: 'Priya Nair',
    gameFocus: 'India & Global Industry',
    order: 5,
    summary: 'Understand prize pools, org salaries (T3/T2/T1 INR benchmarks), YouTube/Loco creator revenue, brand sponsorships, and contract red flags.',
    outcomes: [
      'Compare realistic monthly income across player, streamer, and staff roles',
      'Spot unfair buyout clauses, exclusivity traps, and fake tournament scams',
      'Build a sponsor-ready media kit and athlete pitch deck'
    ],
    lessons: [
      { title: 'Prize Pools vs. Org Salaries vs. Creator Revenue', durationMin: 40, type: 'Case Study' },
      { title: 'Reading Player Contracts & Buyouts (India Focus)', durationMin: 50, type: 'Case Study' },
      { title: 'Personal Branding on YouTube Shorts & Reels', durationMin: 45, type: 'Video Lab' },
      { title: 'Sponsor Pitch Workshop', durationMin: 40, type: 'Assessment' }
    ]
  },
  {
    code: 'IND-202',
    title: 'Tournament Registration, KYC, Integrity & Event Ops',
    track: 'Esports Industry',
    level: 'Academy',
    weeks: 3,
    hours: 18,
    leadCoach: 'Priya Nair',
    gameFocus: 'All Titles / Operations',
    order: 6,
    summary: 'Master every step of registering for official BGIS, FFWS, VCT, and collegiate cups — plus learn how to host and cast your own tournaments.',
    outcomes: [
      'Complete error-free UID, Aadhaar/KYC, and roster-lock submissions',
      'Run fair Discord/LAN brackets with rulebooks and dispute SOPs',
      'Deliver energetic play-by-play and color casting segments'
    ],
    lessons: [
      { title: 'Official Registration & Anti-Cheat Checklist', durationMin: 35, type: 'Case Study' },
      { title: 'Hosting Clean T3 Scrims & College LANs', durationMin: 50, type: 'Video Lab' },
      { title: 'Shoutcasting & Live Observer Storytelling', durationMin: 55, type: 'Live Drill' }
    ]
  },
  {
    code: 'LAB-101',
    title: 'Esports Psychology, Sleep, Eye & Thumb Health',
    track: 'Performance Lab',
    level: 'Foundation',
    weeks: 2,
    hours: 12,
    leadCoach: 'Dr. Lena Morales',
    gameFocus: 'Athlete Wellness',
    order: 7,
    summary: 'Protect your wrists, thumbs, neck, and focus across long scrim nights. Evidence-based breathwork resets for clutch composure and tilt control.',
    outcomes: [
      'Apply a 30-second reset protocol between tough scrim losses',
      'Prevent thumb/wrist RSI with 5-minute pre-match mobility drills',
      'Balance school/college studies with peak tournament sleep cycles'
    ],
    lessons: [
      { title: 'Clutch Composure & Tilt Prevention Science', durationMin: 35, type: 'Video Lab' },
      { title: 'Thumb, Wrist & Posture Longevity Routine', durationMin: 40, type: 'Live Drill' },
      { title: 'Student-Athlete Time Blocking Workshop', durationMin: 40, type: 'Case Study' }
    ]
  },
  {
    code: 'CMP-304',
    title: 'Data-Driven VOD Review & Opponent Anti-Stratting',
    track: 'Performance Lab',
    level: 'Pro Track',
    weeks: 2,
    hours: 14,
    leadCoach: 'Viktor Varga',
    gameFocus: 'All Titles',
    order: 8,
    summary: 'Transform screen recordings and scrim stats into winning game plans — used by aspiring pro coaches, analysts, and IGLs.',
    outcomes: [
      'Tag opening mistakes, rotation delays, and drop-spot fights cleanly',
      'Create a 1-page scouting report before qualifier weekends',
      'Present concise 5-minute tactical briefings to your squad'
    ],
    lessons: [
      { title: 'Screen Recording & Analyst Tagging Workflow', durationMin: 40, type: 'Video Lab' },
      { title: 'Reading Heatmaps & Fight Conversion Stats', durationMin: 45, type: 'Case Study' },
      { title: 'Anti-Strat Briefing Capstone', durationMin: 50, type: 'Assessment' }
    ]
  }
];

async function seedDatabase({ forceReset = false } = {}) {
  const existingGames = await Game.countDocuments();
  const existingModules = await ProgramModule.countDocuments();

  // If upgrading from the earlier version (no games seeded yet), refresh cleanly
  if (!forceReset && existingModules > 0 && existingGames > 0) {
    console.log('[Seed] EnterIGC database already populated. Skipping auto-seed.');
    return { seeded: false };
  }

  if (forceReset || (existingModules > 0 && existingGames === 0)) {
    console.log('[Seed] Upgrading / resetting collections with EnterIGC mobile + PC data...');
    await Promise.all([
      User.deleteMany({}),
      ProgramModule.deleteMany({}),
      TrainingSession.deleteMany({}),
      Progress.deleteMany({}),
      Application.deleteMany({}),
      Announcement.deleteMany({}),
      Game.deleteMany({}),
      GameTimeLog.deleteMany({})
    ]);
  }

  console.log('[Seed] Populating EnterIGC — Indian Gaming & Esports Community database...');

  // 1. Games Catalog (10 Mobile & PC Titles)
  await Game.insertMany(GAMES_DATA);

  // 2. Coaches / Staff
  const coachUsers = await User.create([
    {
      name: 'Arjun Deshmukh',
      email: 'coach.arjun@enterigc.in',
      password: 'ApexCoach2026!',
      role: 'admin',
      gamertag: 'NOVA_Coach',
      primaryGame: 'BGMI',
      teamRole: 'Head Coach',
      specialty: 'BGMI & Mobile BR Director',
      bio: 'Former Indian LAN finalist and IGL coach who has mentored 120+ mobile squads from T3 Discord scrims into BGIS & BMPS playoffs.',
      credentials: ['BGIS Semi-Finalist Coach', 'MS Sports Science', 'EnterIGC Founder'],
      featuredCoach: true
    },
    {
      name: 'Viktor Varga',
      email: 'coach.varga@ehpp.gg',
      password: 'ApexCoach2026!',
      role: 'admin',
      gamertag: 'VEX_Coach',
      primaryGame: 'VALORANT',
      teamRole: 'PC FPS Lead',
      specialty: 'VALORANT / CS2 Tactical Systems',
      bio: 'Tier-1 tactical FPS coach specializing in Mumbai/SEA scrim protocols, mid-round calling, and opponent VOD scouting.',
      credentials: ['VCL South Asia Analyst', 'Ex-ESL Coach'],
      featuredCoach: true
    },
    {
      name: 'Priya Nair',
      email: 'priya.nair@ehpp.gg',
      password: 'ApexCoach2026!',
      role: 'coach',
      gamertag: 'SignalP',
      primaryGame: 'Cross-Title',
      teamRole: 'Industry & Ops Lead',
      specialty: 'Tournament Ops, Earnings & Contracts',
      bio: 'Managed nationwide collegiate LANs, brand sponsorships, and creator monetisation across BGMI, Free Fire, and VALORANT circuits.',
      credentials: ['Former League Ops Director', 'MBA Sport Management'],
      featuredCoach: true
    },
    {
      name: 'Dr. Lena Morales',
      email: 'lena.morales@ehpp.gg',
      password: 'ApexCoach2026!',
      role: 'coach',
      gamertag: 'ResetLab',
      primaryGame: 'Cross-Title',
      teamRole: 'Performance Psych',
      specialty: 'Clutch Mindset & Ergonomic Recovery',
      bio: 'Certified mental performance consultant helping student-athletes handle exam/scrim balance, clutch nerves, and thumb/wrist recovery.',
      credentials: ['PhD Cognitive Psychology', 'CMPC Certified'],
      featuredCoach: true
    }
  ]);

  // 3. Demo & Leaderboard Students (Indian Mobile + PC mix)
  const studentUsers = await User.create([
    {
      name: 'Aarav Sharma',
      email: 'aarav.sharma@enterigc.in',
      password: 'ApexPlayer2026!',
      role: 'student',
      gamertag: 'RUDRA_IGL',
      primaryGame: 'BGMI',
      rank: 'Conqueror (Top 300)',
      teamRole: 'IGL / Support',
      cohort: '2026 Winter Cohort'
    },
    {
      name: 'Maya Chen',
      email: 'maya.chen@ehpp.gg',
      password: 'ApexPlayer2026!',
      role: 'student',
      gamertag: 'KAIROS',
      primaryGame: 'VALORANT',
      rank: 'Immortal II',
      teamRole: 'Initiator / IGL',
      cohort: '2026 Winter Cohort'
    },
    {
      name: 'Riya Verma',
      email: 'riya.verma@enterigc.in',
      password: 'ApexPlayer2026!',
      role: 'student',
      gamertag: 'FIRE_Riya',
      primaryGame: 'Free Fire MAX',
      rank: 'Grandmaster',
      teamRole: 'Rusher',
      cohort: '2026 Winter Cohort'
    },
    {
      name: 'Siddharth Rao',
      email: 'sid.rao@enterigc.in',
      password: 'ApexPlayer2026!',
      role: 'student',
      gamertag: 'CLASH_Sid',
      primaryGame: 'Clash of Clans',
      rank: 'Legend 6020',
      teamRole: 'Base Builder / War Lead',
      cohort: '2026 Winter Cohort'
    },
    {
      name: 'Devon Brooks',
      email: 'devon.brooks@ehpp.gg',
      password: 'ApexPlayer2026!',
      role: 'student',
      gamertag: 'Strafe99',
      primaryGame: 'Counter-Strike 2',
      rank: 'FACEIT Lvl 10',
      teamRole: 'AWPer',
      cohort: '2026 Winter Cohort'
    }
  ]);

  // 4. Modules
  const modules = await ProgramModule.insertMany(MODULES_DATA);

  // 5. Progress records
  await Progress.create([
    {
      user: studentUsers[0]._id, // Aarav (BGMI demo student)
      completedModules: [modules[0]._id, modules[1]._id, modules[4]._id, modules[5]._id, modules[6]._id],
      skills: { aim: 87, mechanics: 85, macro: 90, comms: 92, mental: 86, industryIQ: 88 },
      performanceScore: 88.0,
      streakDays: 18,
      weeklyHours: [3.0, 3.5, 2.5, 4.0, 4.5, 3.5, 2.0],
      drillLogs: [
        { title: '4-Finger Gyro M416 Spray Control', category: 'Aim', minutes: 40, score: 90, notes: 'Consistent 75m crouching beam.', loggedAt: new Date(Date.now() - 1000 * 60 * 60 * 10) },
        { title: 'Erangel T3 Evening Scrim Debrief', category: 'Macro', minutes: 60, score: 92, notes: 'Early compound hold won Match 2.', loggedAt: new Date(Date.now() - 1000 * 60 * 60 * 32) },
        { title: 'BGIS Registration & KYC Checklist', category: 'Industry', minutes: 35, score: 95, notes: 'Verified all 4 UIDs & ID proofs.', loggedAt: new Date(Date.now() - 1000 * 60 * 60 * 60) }
      ]
    },
    {
      user: studentUsers[1]._id, // Maya (original demo login kept working!)
      completedModules: [modules[3]._id, modules[4]._id, modules[6]._id, modules[7]._id],
      skills: { aim: 84, mechanics: 81, macro: 88, comms: 91, mental: 85, industryIQ: 82 },
      performanceScore: 85.2,
      streakDays: 14,
      weeklyHours: [2.5, 3.0, 2.0, 3.5, 4.0, 2.5, 1.5],
      drillLogs: [
        { title: 'Aimlabs Micro-flick Routine', category: 'Aim', minutes: 45, score: 88, notes: 'New PB on reactive switch.', loggedAt: new Date(Date.now() - 1000 * 60 * 60 * 12) },
        { title: 'Ascent Default Mid-Round VOD', category: 'Macro', minutes: 60, score: 91, notes: 'Tagged 4 missed trade timings.', loggedAt: new Date(Date.now() - 1000 * 60 * 60 * 36) },
        { title: 'Org Sponsorship & Earnings Case Study', category: 'Industry', minutes: 50, score: 86, notes: 'Compared T2/T1 salary vs. creator splits.', loggedAt: new Date(Date.now() - 1000 * 60 * 60 * 72) }
      ]
    },
    {
      user: studentUsers[2]._id,
      completedModules: [modules[0]._id, modules[1]._id, modules[4]._id],
      skills: { aim: 91, mechanics: 89, macro: 81, comms: 84, mental: 82, industryIQ: 79 },
      performanceScore: 84.3,
      streakDays: 16,
      weeklyHours: [2.5, 3.0, 3.0, 2.5, 4.0, 3.5, 2.0]
    },
    {
      user: studentUsers[3]._id,
      completedModules: [modules[2]._id, modules[4]._id, modules[5]._id, modules[6]._id],
      skills: { aim: 74, mechanics: 80, macro: 94, comms: 88, mental: 90, industryIQ: 86 },
      performanceScore: 85.3,
      streakDays: 21,
      weeklyHours: [2.0, 2.0, 2.5, 2.0, 2.5, 2.0, 1.5]
    },
    {
      user: studentUsers[4]._id,
      completedModules: [modules[3]._id, modules[4]._id, modules[7]._id],
      skills: { aim: 93, mechanics: 88, macro: 83, comms: 80, mental: 79, industryIQ: 75 },
      performanceScore: 83.0,
      streakDays: 12,
      weeklyHours: [3.0, 3.0, 2.5, 3.0, 3.5, 2.5, 1.5]
    }
  ]);

  // 6. Seed Sample Game Time Logs (so Game Time Analytics & Community stats are live!)
  await GameTimeLog.create([
    { user: studentUsers[1]._id, gameSlug: 'valorant', gameName: 'VALORANT', activityType: 'Scrim Match', durationSeconds: 7200, startedAt: new Date(Date.now() - 86400000 * 1), endedAt: new Date(Date.now() - 86400000 * 1 + 7200000), notes: '2 maps Mumbai server scrim' },
    { user: studentUsers[1]._id, gameSlug: 'bgmi', gameName: 'Battlegrounds Mobile India (BGMI)', activityType: 'Game Practice', durationSeconds: 3900, startedAt: new Date(Date.now() - 86400000 * 2), endedAt: new Date(Date.now() - 86400000 * 2 + 3900000), notes: 'TDM & Erangel rotation warm-up' },
    { user: studentUsers[1]._id, gameSlug: 'clash-of-clans', gameName: 'Clash of Clans', activityType: 'Guide Study', durationSeconds: 2700, startedAt: new Date(Date.now() - 86400000 * 3), endedAt: new Date(Date.now() - 86400000 * 3 + 2700000), notes: 'Studied 5v5 Friendly War base metas' },
    { user: studentUsers[1]._id, gameSlug: 'free-fire-max', gameName: 'Free Fire MAX', activityType: 'Game Practice', durationSeconds: 2400, startedAt: new Date(Date.now() - 86400000 * 4), endedAt: new Date(Date.now() - 86400000 * 4 + 2400000), notes: 'Gloo-wall reaction training' },
    { user: studentUsers[0]._id, gameSlug: 'bgmi', gameName: 'Battlegrounds Mobile India (BGMI)', activityType: 'Scrim Match', durationSeconds: 14400, startedAt: new Date(Date.now() - 86400000 * 1), endedAt: new Date(Date.now() - 86400000 * 1 + 14400000), notes: 'Evening T2 lobby + Erangel reviews' },
    { user: studentUsers[2]._id, gameSlug: 'free-fire-max', gameName: 'Free Fire MAX', activityType: 'Tournament', durationSeconds: 10800, startedAt: new Date(Date.now() - 86400000 * 1), endedAt: new Date(Date.now() - 86400000 * 1 + 10800000), notes: 'Weekend Guild Booyah Cup' },
    { user: studentUsers[3]._id, gameSlug: 'clash-of-clans', gameName: 'Clash of Clans', activityType: 'Scrim Match', durationSeconds: 8400, startedAt: new Date(Date.now() - 86400000 * 2), endedAt: new Date(Date.now() - 86400000 * 2 + 8400000), notes: 'CWL & 5v5 Friendly War prep' },
    { user: studentUsers[4]._id, gameSlug: 'cs2', gameName: 'Counter-Strike 2', activityType: 'Game Practice', durationSeconds: 9600, startedAt: new Date(Date.now() - 86400000 * 1), endedAt: new Date(Date.now() - 86400000 * 1 + 9600000), notes: 'FACEIT grind & smoke lineups' }
  ]);

  // 7. Training Sessions / Scrims / Workshops
  await TrainingSession.create([
    {
      title: 'BGMI T3 → T2 Evening Open Scrim Block',
      category: 'Scrim',
      game: 'BGMI',
      coachName: 'Arjun Deshmukh',
      scheduledAt: futureDate(1, 14, 0),
      durationMin: 150,
      serverRegion: 'India Custom Room · Discord Slot',
      format: 'Online',
      capacity: 64,
      notes: '3-match block (Erangel, Miramar, Sanhok). 10-point system. Screenshot proof required within 10 min.',
      attendees: [studentUsers[0]._id, studentUsers[1]._id],
      createdBy: coachUsers[0]._id
    },
    {
      title: 'Free Fire MAX Guild Rush & Gloo-Wall Room',
      category: 'Scrim',
      game: 'Free Fire MAX',
      coachName: 'Arjun Deshmukh',
      scheduledAt: futureDate(2, 13, 30),
      durationMin: 90,
      serverRegion: 'India Guild Discord · Room ID Drop',
      format: 'Online',
      capacity: 48,
      notes: '4v4 Clash Squad & Bermuda BR rooms with live coach feedback on zone timings.',
      attendees: [studentUsers[2]._id],
      createdBy: coachUsers[0]._id
    },
    {
      title: 'Clash of Clans 5v5 Friendly War Strategy Clinic',
      category: 'VOD Review',
      game: 'Clash of Clans',
      coachName: 'Priya Nair',
      scheduledAt: futureDate(3, 14, 30),
      durationMin: 90,
      serverRegion: 'EnterIGC Clan / Discord Voice',
      format: 'Online',
      capacity: 30,
      notes: 'How to read anti-3-star bases, prep for Golden Ticket qualifiers, and win on % tiebreakers.',
      attendees: [studentUsers[3]._id],
      createdBy: coachUsers[2]._id
    },
    {
      title: 'How To Earn In Indian Esports (Salary, Prizes & Creators)',
      category: 'Industry Workshop',
      game: 'Cross-Title',
      coachName: 'Priya Nair',
      scheduledAt: futureDate(4, 15, 0),
      durationMin: 75,
      serverRegion: 'YouTube Unlisted / Discord Stage',
      format: 'Online',
      capacity: 120,
      notes: 'Full breakdown of T3/T2/T1 pay, contract red flags, KYC registration, and avoiding fake paid scrim scams.',
      attendees: [studentUsers[0]._id, studentUsers[1]._id, studentUsers[2]._id],
      createdBy: coachUsers[2]._id
    },
    {
      title: 'VALORANT Mumbai Server Premier Scrim Lab',
      category: 'Scrim',
      game: 'VALORANT',
      coachName: 'Viktor Varga',
      scheduledAt: futureDate(5, 16, 0),
      durationMin: 120,
      serverRegion: 'Mumbai Server · Custom Lobby',
      format: 'Online',
      capacity: 20,
      notes: 'Full MR12 practice + mid-round callout critique and live VOD review.',
      attendees: [studentUsers[1]._id, studentUsers[4]._id],
      createdBy: coachUsers[1]._id
    },
    {
      title: 'EnterIGC Open Combine: BGMI & CODM Tryouts',
      category: 'Combine Trial',
      game: 'BGMI',
      coachName: 'Arjun Deshmukh',
      scheduledAt: futureDate(7, 13, 0),
      durationMin: 180,
      serverRegion: 'India Tournament Server',
      format: 'Hybrid',
      capacity: 80,
      notes: 'Open scouting lobbies for aspiring players seeking scholarship cohorts and academy team placements.',
      attendees: [studentUsers[0]._id],
      createdBy: coachUsers[0]._id
    }
  ]);

  // 8. Sample Applications
  await Application.create([
    {
      fullName: 'Karan Verma',
      email: 'karan.verma@example.com',
      gamertag: 'KaranOP',
      age: 18,
      primaryGame: 'BGMI',
      currentRank: 'Ace Dominator',
      trackInterest: 'Competitive Player Track',
      weeklyHours: 24,
      vodLink: 'https://youtu.be/example-bgmi',
      goals: 'Playing T3 scrims daily with my squad; want proper IGL macro coaching to qualify for BGIS.',
      status: 'pending'
    },
    {
      fullName: 'Sneha Kulkarni',
      email: 'sneha.k@example.com',
      gamertag: 'FF_Sneha',
      age: 19,
      primaryGame: 'Free Fire MAX',
      currentRank: 'Heroic / Guild Lead',
      trackInterest: 'Dual Athlete & Industry Track',
      weeklyHours: 18,
      vodLink: '',
      goals: 'Want to run clean guild tournaments, learn casting, and grow my YouTube Shorts channel alongside play.',
      status: 'reviewing',
      reviewerNotes: 'Great leadership energy — good fit for Ops + Player hybrid.'
    },
    {
      fullName: 'Vivek Nair',
      email: 'vivek.nair@example.com',
      gamertag: 'COC_Vivek',
      age: 20,
      primaryGame: 'Clash of Clans',
      currentRank: 'Legend 5850',
      trackInterest: 'Esports Industry & Management',
      weeklyHours: 14,
      vodLink: '',
      goals: 'Looking to enter 5v5 competitive base building and learn college esports management.',
      status: 'accepted',
      reviewerNotes: 'Solid strategic profile.'
    }
  ]);

  // 9. Announcements
  await Announcement.create([
    {
      title: 'BGMI & Free Fire MAX T3 Scrim Slots Open Every Evening',
      tag: 'Cohort',
      excerpt: 'New squads can now register free T3 scrim slots directly via EnterIGC Discord check-ins with official 10-pt and 12-pt leaderboards.',
      authorName: 'Arjun Deshmukh',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 18)
    },
    {
      title: 'New Full Guide: Avoid Fake Paid Scrims & Scam Tournaments',
      tag: 'Industry',
      excerpt: 'Learn how to verify official Krafton, Garena, Supercell, and Riot registration portals and protect your team’s entry fees.',
      authorName: 'Priya Nair',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3)
    },
    {
      title: 'Live Game Launcher & Playtime Tracker Now Connected to MongoDB',
      tag: 'Lab Update',
      excerpt: 'Launch BGMI, Free Fire MAX, Clash of Clans, VALORANT, or CS2 straight from the Game Hub and automatically log your practice hours.',
      authorName: 'Viktor Varga',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6)
    }
  ]);

  console.log(`[Seed] Completed: ${GAMES_DATA.length} games, 4 coaches, 5 students, 8 modules, 6 sessions, 8 playtime logs, 3 applications, 3 announcements.`);
  return { seeded: true };
}

module.exports = { seedDatabase };
