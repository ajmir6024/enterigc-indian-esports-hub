/* =====================================================================
   EnterIGC — Enter The Indian Gaming Community (Main Page Controller)
   Handles Game Hub, Direct Launcher + Time Tracking, Esports Blueprint,
   Earnings Calculator, Registration Checklist, Curriculum & Scrim RSVP
   ===================================================================== */

(() => {
  let allGames = [];
  let currentPlatform = 'All';
  let allModules = [];
  let currentTrack = 'All';
  let currentSessionCategory = 'All';

  const { escapeHTML, formatDate, toast, setFormMessage, clearFormMessage } = EHPP;

  function updateNavAuth() {
    const user = EHPP.getUser();
    const token = EHPP.getToken();
    const authBtn = document.getElementById('navAuthBtn');
    const portalBtn = document.getElementById('navPortalBtn');
    const applyBtn = document.getElementById('navApplyBtn');

    if (user && token) {
      authBtn.classList.add('hidden');
      portalBtn.classList.remove('hidden');
      portalBtn.textContent = `Portal · ${user.gamertag}`;
      applyBtn.classList.add('hidden');
    } else {
      authBtn.classList.remove('hidden');
      authBtn.textContent = 'Sign In';
      portalBtn.classList.add('hidden');
      applyBtn.classList.remove('hidden');
    }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  function setupModals() {
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      }
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function renderHeroRadar() {
    EHPPCharts.drawRadar(document.getElementById('heroRadarCanvas'), {
      aim: 87,
      mechanics: 85,
      macro: 90,
      comms: 92,
      mental: 86,
      industryIQ: 88
    });
  }

  function safeUrl(url) {
    if (!url) return '';
    const trimmed = String(url).trim();
    if (trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('steam://')) {
      return trimmed;
    }
    return '';
  }

  function getPrimaryLaunchUrl(game) {
    const l = game.launchLinks || {};
    if (game.platform === 'Mobile' || game.platform === 'Mobile & PC') {
      const isAndroid = /Android/i.test(navigator.userAgent);
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isAndroid && l.androidPlayStore) return safeUrl(l.androidPlayStore);
      if (isIOS && l.iosAppStore) return safeUrl(l.iosAppStore);
      return safeUrl(l.androidPlayStore || l.directWebUrl || l.officialEsportsPortal);
    }
    return safeUrl(l.pcLaunchUri || l.directWebUrl || l.officialEsportsPortal);
  }

  function gameInitials(shortName) {
    const map = {
      BGMI: 'BG',
      'Free Fire MAX': 'FF',
      'Clash of Clans': 'CC',
      CODM: 'CD',
      'Pokémon UNITE': 'PU',
      VALORANT: 'VL',
      CS2: 'CS',
      LoL: 'LL',
      'Dota 2': 'D2',
      'Rocket League': 'RL'
    };
    return map[shortName] || shortName.slice(0, 2).toUpperCase();
  }

  async function loadGames() {
    const grid = document.getElementById('gamesGrid');
    try {
      const q = document.getElementById('gameSearch').value.trim();
      const params = new URLSearchParams();
      if (currentPlatform !== 'All') params.set('platform', currentPlatform);
      if (q) params.set('q', q);

      const { games } = await EHPP.request(`/api/games?${params.toString()}`);
      allGames = games;
      if (currentPlatform === 'All' && !q) {
        document.getElementById('statGames').textContent = games.length;
      }

      if (!games.length) {
        grid.innerHTML = '<div class="empty-state">No games match your search. Try searching BGMI, Free Fire, COC, or VALORANT.</div>';
        return;
      }

      grid.innerHTML = games
        .map((g) => {
          const accent = escapeHTML(g.accentColor || '#c8ff00');
          return `
        <article class="game-card" style="--game-accent:${accent};">
          <div class="game-card-top">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="game-icon-box" style="background:${accent};">${escapeHTML(gameInitials(g.shortName))}</div>
              <div>
                <span class="badge ${g.platform === 'Mobile' ? 'badge-amber' : g.platform === 'PC' ? 'badge-cyan' : 'badge-volt'}">${escapeHTML(g.platform)}</span>
                <div class="game-genre">${escapeHTML(g.publisher)}</div>
              </div>
            </div>
            <div class="game-pop">India<br /><strong>${escapeHTML(g.indiaPopularity)}/100</strong></div>
          </div>
          <div>
            <h3>${escapeHTML(g.shortName)}</h3>
            <div class="game-genre">${escapeHTML(g.genre)}</div>
          </div>
          <p class="game-tagline">${escapeHTML(g.tagline)}</p>
          <div class="game-quick-stats">
            <div><span>Team Format</span><strong>${escapeHTML(g.teamSize)}</strong></div>
            <div><span>T1 Earnings</span><strong>${escapeHTML((g.earningPaths?.t1Monthly || 'Varies').split('(')[0].trim())}</strong></div>
          </div>
          <div class="game-card-actions">
            <button type="button" class="btn game-launch-btn btn-sm btn-full" data-launch-game="${escapeHTML(g.slug)}">
              ▶ Launch &amp; Track Time
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-guide-game="${escapeHTML(g.slug)}">Full Guide</button>
            <button type="button" class="btn btn-ghost btn-sm" data-timer-only="${escapeHTML(g.slug)}">⏱ Track Only</button>
          </div>
        </article>`;
        })
        .join('');

      grid.querySelectorAll('[data-launch-game]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = allGames.find((x) => x.slug === btn.getAttribute('data-launch-game'));
          if (!g) return;
          const url = getPrimaryLaunchUrl(g);
          GameTracker.start(g.slug, g.shortName, 'Game Practice', url);
        });
      });

      grid.querySelectorAll('[data-timer-only]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = allGames.find((x) => x.slug === btn.getAttribute('data-timer-only'));
          if (!g) return;
          GameTracker.start(g.slug, g.shortName, 'Scrim Match', '');
        });
      });

      grid.querySelectorAll('[data-guide-game]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const g = allGames.find((x) => x.slug === btn.getAttribute('data-guide-game'));
          if (g) showGameModal(g);
        });
      });
    } catch (err) {
      grid.innerHTML = `<div class="empty-state">Unable to load Game Hub: ${escapeHTML(err.message)}</div>`;
    }
  }

  function showGameModal(g) {
    const content = document.getElementById('gameModalContent');
    const l = g.launchLinks || {};

    const launchButtons = [
      l.androidPlayStore ? `<a href="${escapeHTML(safeUrl(l.androidPlayStore))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Play Store</a>` : '',
      l.iosAppStore ? `<a href="${escapeHTML(safeUrl(l.iosAppStore))}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Open App Store</a>` : '',
      l.pcLaunchUri ? `<a href="${escapeHTML(safeUrl(l.pcLaunchUri))}" class="btn btn-primary btn-sm">Launch Steam Game</a>` : '',
      l.directWebUrl ? `<a href="${escapeHTML(safeUrl(l.directWebUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Official Site</a>` : '',
      l.officialEsportsPortal ? `<a href="${escapeHTML(safeUrl(l.officialEsportsPortal))}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">Esports Portal ↗</a>` : '',
      `<button type="button" class="btn game-launch-btn btn-sm" id="modalLaunchTrackBtn">▶ Launch &amp; Track</button>`
    ]
      .filter(Boolean)
      .join('');

    const roadmapHtml = (g.qualificationRoadmap || [])
      .map(
        (s) => `
      <div class="roadmap-step">
        <div class="roadmap-num">${escapeHTML(s.step)}</div>
        <div>
          <h5>${escapeHTML(s.title)}</h5>
          <p>${escapeHTML(s.detail)}</p>
          ${s.duration ? `<span class="roadmap-dur">${escapeHTML(s.duration)}</span>` : ''}
        </div>
      </div>`
      )
      .join('');

    const ladderHtml = (g.scrimEntry?.tierLadder || []).map((t) => `<li>${escapeHTML(t)}</li>`).join('');
    const platsHtml = (g.scrimEntry?.platformsUsed || []).map((p) => `<span class="badge">${escapeHTML(p)}</span>`).join('');
    const drillsHtml = (g.trainingRoutine?.dailyFocus || []).map((d) => `<li>${escapeHTML(d)}</li>`).join('');
    const rolesHtml = (g.trainingRoutine?.proRoles || []).map((r) => `<span class="badge badge-cyan">${escapeHTML(r)}</span>`).join('');
    const regStepsHtml = (g.registrationGuide?.steps || []).map((r) => `<li>${escapeHTML(r)}</li>`).join('');
    const docsHtml = (g.registrationGuide?.requiredDocs || []).map((d) => `<span class="badge badge-amber">${escapeHTML(d)}</span>`).join('');
    const toursHtml = (g.majorTournaments || []).map((t) => `<span class="badge badge-volt">${escapeHTML(t)}</span>`).join('');

    content.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;flex-wrap:wrap;">
        <div class="game-icon-box" style="background:${escapeHTML(g.accentColor || '#c8ff00')};">${escapeHTML(gameInitials(g.shortName))}</div>
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge">${escapeHTML(g.platform)}</span>
            <span class="badge badge-cyan">${escapeHTML(g.genre)}</span>
            <span class="badge">Age: ${escapeHTML(g.minAge)}</span>
          </div>
          <h3 id="gameModalTitle" style="margin-top:4px;">${escapeHTML(g.name)}</h3>
        </div>
      </div>
      <p class="modal-sub">${escapeHTML(g.tagline)}</p>

      <div class="launch-bar">${launchButtons}</div>

      <div class="modal-tabs">
        <button type="button" class="modal-tab-btn active" data-mtab="qualify">Qualify Tournaments</button>
        <button type="button" class="modal-tab-btn" data-mtab="scrims">Entry Scrims</button>
        <button type="button" class="modal-tab-btn" data-mtab="train">How To Train</button>
        <button type="button" class="modal-tab-btn" data-mtab="earn">Earnings &amp; Register</button>
      </div>

      <div class="mtab-panel" id="mtab-qualify">
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">${toursHtml}</div>
        <p style="font-size:13px;color:var(--volt);margin-bottom:14px;">${escapeHTML(g.prizePoolNote)}</p>
        <div class="roadmap-list">${roadmapHtml}</div>
      </div>

      <div class="mtab-panel hidden" id="mtab-scrims">
        <div class="guide-box" style="margin-bottom:12px;">
          <h4>How Scrims Run</h4>
          <p>${escapeHTML(g.scrimEntry?.howItWorks || '')}</p>
        </div>
        <div class="guide-box" style="margin-bottom:12px;">
          <h4>Point / Format System</h4>
          <p class="mono" style="color:var(--volt);font-size:12.5px;">${escapeHTML(g.scrimEntry?.pointSystem || '')}</p>
        </div>
        <div class="guide-box">
          <h4>Tier Ladder</h4>
          <ul class="outcomes-list">${ladderHtml}</ul>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">${platsHtml}</div>
        </div>
      </div>

      <div class="mtab-panel hidden" id="mtab-train">
        <div class="guide-box" style="margin-bottom:12px;">
          <h4>Recommended Daily Routine (${escapeHTML(g.trainingRoutine?.recommendedHours || '3 hrs/day')})</h4>
          <ul class="outcomes-list">${drillsHtml}</ul>
        </div>
        <div class="guide-box" style="margin-bottom:12px;">
          <h4>Device &amp; Setup Tips</h4>
          <p>${escapeHTML(g.trainingRoutine?.deviceTips || '')}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${rolesHtml}</div>
      </div>

      <div class="mtab-panel hidden" id="mtab-earn">
        <div class="guide-grid-3" style="margin-bottom:14px;">
          <div class="guide-box"><span class="badge">Tier-3</span><p style="margin-top:8px;color:var(--text);font-weight:600;">${escapeHTML(g.earningPaths?.t3Monthly || '')}</p></div>
          <div class="guide-box"><span class="badge badge-cyan">Tier-2</span><p style="margin-top:8px;color:var(--text);font-weight:600;">${escapeHTML(g.earningPaths?.t2Monthly || '')}</p></div>
          <div class="guide-box"><span class="badge badge-volt">Tier-1</span><p style="margin-top:8px;color:var(--volt);font-weight:700;">${escapeHTML(g.earningPaths?.t1Monthly || '')}</p></div>
        </div>
        <p style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;"><strong>Creator / Bonus Path:</strong> ${escapeHTML(g.earningPaths?.creatorNote || '')}</p>
        <div class="guide-box">
          <h4>How To Register (Step-By-Step)</h4>
          <ul class="outcomes-list">${regStepsHtml}</ul>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">${docsHtml}</div>
        </div>
      </div>
    `;

    content.querySelectorAll('.modal-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('.modal-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-mtab');
        content.querySelectorAll('.mtab-panel').forEach((p) => p.classList.add('hidden'));
        content.querySelector(`#mtab-${target}`).classList.remove('hidden');
      });
    });

    const launchBtn = content.querySelector('#modalLaunchTrackBtn');
    if (launchBtn) {
      launchBtn.addEventListener('click', () => {
        GameTracker.start(g.slug, g.shortName, 'Game Practice', getPrimaryLaunchUrl(g));
      });
    }

    openModal('gameModal');
  }

  async function loadCommunityTime() {
    const grid = document.getElementById('communityTimeGrid');
    try {
      const data = await EHPP.request('/api/gametime/community');
      const hrsEl = document.getElementById('heroCommunityHours');
      if (hrsEl) hrsEl.textContent = `${data.totalCommunityHours}h`;

      if (!data.topGames.length) {
        grid.innerHTML = '<div class="time-pill-card"><div class="hrs">0.0h</div><div class="gname">Launch a game to start!</div></div>';
        return;
      }

      grid.innerHTML = data.topGames
        .slice(0, 4)
        .map(
          (g) => `
        <div class="time-pill-card">
          <div class="hrs">${escapeHTML(g.totalHours)}h</div>
          <div class="gname">${escapeHTML(g.gameName)}</div>
          <div class="sess">${escapeHTML(g.sessions)} tracked session${g.sessions === 1 ? '' : 's'}</div>
        </div>`
        )
        .join('');
    } catch {
      grid.innerHTML = '<div class="time-pill-card"><div class="hrs">--</div><div class="gname">Community telemetry offline</div></div>';
    }
  }

  function setupGuideTabs() {
    document.querySelectorAll('.guide-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.guide-tab').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-guide');
        document.querySelectorAll('.guide-panel').forEach((p) => p.classList.add('hidden'));
        const panel = document.getElementById(`guide-${target}`);
        if (panel) panel.classList.remove('hidden');
      });
    });
  }

  function setupEarningsCalculator() {
    const tierEl = document.getElementById('calcTier');
    const contentEl = document.getElementById('calcContent');
    const gameEl = document.getElementById('calcGameType');
    const monthlyEl = document.getElementById('calcMonthly');
    const annualEl = document.getElementById('calcAnnual');
    const noteEl = document.getElementById('calcBreakdown');

    const baseRanges = {
      t3: [0, 12],
      t2: [18, 55],
      t1: [120, 650],
      staff: [25, 110]
    };
    const contentBonus = {
      none: [0, 0],
      small: [8, 25],
      mid: [30, 95],
      large: [120, 400]
    };

    function fmtINR(k) {
      if (k >= 100) return `₹${(k / 100).toFixed(1)}L`;
      return `₹${Math.round(k)}k`;
    }

    function updateCalc() {
      const b = baseRanges[tierEl.value] || [0, 0];
      const c = contentBonus[contentEl.value] || [0, 0];
      const mult = gameEl.value === 'pc' && tierEl.value === 't1' ? 1.15 : 1.0;

      const lowK = Math.round((b[0] + c[0]) * mult);
      const highK = Math.round((b[1] + c[1]) * mult);

      monthlyEl.textContent = `${fmtINR(lowK)} – ${fmtINR(highK)}`;
      annualEl.textContent = `${fmtINR(lowK * 12)} – ${fmtINR(highK * 12)}`;

      const tips = {
        t3: 'Focus on free T3 Discord scrims + short highlight clips on YouTube Shorts / Reels to attract T2 offers.',
        t2: 'Combining T2 scrim stipends with consistent content creation is the fastest path to sustainable full-time income.',
        t1: 'Top Indian orgs add prize-pool splits (often 60–90% to players), bootcamp perks, and sponsor bonuses.',
        staff: 'Coaches, analysts, observers, shoutcasters, and video editors earn steady monthly retainers across multiple orgs.'
      };
      noteEl.textContent = tips[tierEl.value] || '';
    }

    [tierEl, contentEl, gameEl].forEach((el) => el.addEventListener('change', updateCalc));
    updateCalc();
  }

  function setupRegChecklist() {
    const STORAGE_KEY = 'enterigc_reg_checklist';
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      saved = {};
    }

    document.querySelectorAll('#regChecklist input[type="checkbox"]').forEach((chk) => {
      const key = chk.getAttribute('data-chk');
      if (saved[key]) {
        chk.checked = true;
        chk.closest('.check-item').classList.add('checked');
      }
      chk.addEventListener('change', () => {
        saved[key] = chk.checked;
        chk.closest('.check-item').classList.toggle('checked', chk.checked);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      });
    });
  }

  async function loadOverviewStats() {
    try {
      const { overview } = await EHPP.request('/api/stats/overview');
      document.getElementById('statAthletes').innerHTML = `${escapeHTML(overview.activeAthletes)}<span>+</span>`;
      document.getElementById('statHours').innerHTML = `${escapeHTML(overview.totalCurriculumHours)}<span>h</span>`;
      document.getElementById('statSessions').textContent = overview.upcomingSessions;
    } catch {
      // Leave fallback values
    }
  }

  async function checkHealth() {
    const dot = document.getElementById('apiHealthDot');
    if (!dot) return;
    try {
      const h = await EHPP.request('/api/health');
      if (h.database === 'connected') {
        dot.textContent = '● MongoDB Connected';
        dot.style.color = 'var(--volt)';
      } else {
        dot.textContent = '● DB Reconnecting';
        dot.style.color = 'var(--amber)';
      }
    } catch {
      dot.textContent = '● API Offline';
      dot.style.color = 'var(--danger)';
    }
  }

  function trackBadgeClass(track) {
    if (track === 'Esports Industry') return 'badge-cyan';
    if (track === 'Performance Lab') return 'badge-amber';
    return 'badge-volt';
  }

  async function loadModules() {
    try {
      const search = document.getElementById('moduleSearch').value.trim();
      const params = new URLSearchParams();
      if (currentTrack !== 'All') params.set('track', currentTrack);
      if (search) params.set('q', search);

      const { modules } = await EHPP.request(`/api/modules?${params.toString()}`);
      allModules = modules;
      const grid = document.getElementById('modulesGrid');
      if (!modules.length) {
        grid.innerHTML = '<div class="empty-state">No modules match your filter.</div>';
        return;
      }

      grid.innerHTML = modules
        .map(
          (m) => `
        <article class="module-card">
          <div class="module-top">
            <span class="module-code">${escapeHTML(m.code)}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="badge ${trackBadgeClass(m.track)}">${escapeHTML(m.track)}</span>
              <span class="badge">${escapeHTML(m.gameFocus)}</span>
            </div>
          </div>
          <h3>${escapeHTML(m.title)}</h3>
          <p>${escapeHTML(m.summary)}</p>
          <div class="module-meta">
            <span>${escapeHTML(m.weeks)} Weeks · ${escapeHTML(m.hours)} hrs · ${escapeHTML(m.leadCoach)}</span>
            <button type="button" class="btn btn-secondary btn-sm" data-view-module="${escapeHTML(m._id)}">Syllabus</button>
          </div>
        </article>`
        )
        .join('');

      grid.querySelectorAll('[data-view-module]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const mod = allModules.find((x) => x._id === btn.getAttribute('data-view-module'));
          if (mod) showModuleModal(mod);
        });
      });
    } catch (err) {
      document.getElementById('modulesGrid').innerHTML = `<div class="empty-state">Unable to load modules: ${escapeHTML(err.message)}</div>`;
    }
  }

  function showModuleModal(mod) {
    const container = document.getElementById('moduleModalContent');
    const outcomesHtml = (mod.outcomes || []).map((o) => `<li>${escapeHTML(o)}</li>`).join('');
    const lessonsHtml = (mod.lessons || [])
      .map(
        (l, idx) => `
      <div class="lesson-row">
        <div><strong>${idx + 1}. ${escapeHTML(l.title)}</strong><span>${escapeHTML(l.type)}</span></div>
        <span class="badge">${escapeHTML(l.durationMin)} min</span>
      </div>`
      )
      .join('');

    container.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
        <span class="module-code">${escapeHTML(mod.code)}</span>
        <span class="badge ${trackBadgeClass(mod.track)}">${escapeHTML(mod.track)}</span>
        <span class="badge">${escapeHTML(mod.level)}</span>
      </div>
      <h3 id="modModalTitle">${escapeHTML(mod.title)}</h3>
      <p class="modal-sub">${escapeHTML(mod.summary)}</p>
      <h4 style="font-size:13px;text-transform:uppercase;letter-spacing:0.08em;color:var(--volt);">Key Outcomes</h4>
      <ul class="outcomes-list">${outcomesHtml}</ul>
      <h4 style="font-size:13px;text-transform:uppercase;letter-spacing:0.08em;color:var(--cyan);">Weekly Lab &amp; Lesson Plan</h4>
      <div class="lesson-list">${lessonsHtml}</div>
      <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
        <button type="button" class="btn game-launch-btn btn-sm" id="studyModuleTimerBtn">⏱ Track Study Time</button>
        <a href="/portal" class="btn btn-primary btn-sm">Open Portal</a>
      </div>`;

    container.querySelector('#studyModuleTimerBtn').addEventListener('click', () => {
      GameTracker.start('guide-study', `${mod.code} Study`, 'Guide Study', '');
      closeModal('moduleModal');
    });

    openModal('moduleModal');
  }

  async function loadSessions() {
    const grid = document.getElementById('sessionsGrid');
    try {
      const params = new URLSearchParams({ upcoming: 'true' });
      if (currentSessionCategory !== 'All') params.set('category', currentSessionCategory);

      const { sessions } = await EHPP.request(`/api/sessions?${params.toString()}`);
      const currentUser = EHPP.getUser();

      if (!sessions.length) {
        grid.innerHTML = '<div class="empty-state">No upcoming scrims in this category right now.</div>';
        return;
      }

      grid.innerHTML = sessions
        .map((s) => {
          const isJoined = currentUser && (s.attendeeIds || []).includes(currentUser.id);
          const full = s.attendeeCount >= s.capacity && !isJoined;
          return `
        <article class="session-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="badge ${s.category === 'Industry Workshop' ? 'badge-cyan' : s.category === 'Combine Trial' ? 'badge-danger' : 'badge-volt'}">${escapeHTML(s.category)}</span>
            <span class="badge">${escapeHTML(s.game)}</span>
          </div>
          <div class="session-date">${escapeHTML(formatDate(s.scheduledAt))} · ${escapeHTML(s.durationMin)}m</div>
          <h3>${escapeHTML(s.title)}</h3>
          <p class="session-notes">${escapeHTML(s.notes || 'Coach-led live lobby.')}</p>
          <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">
            ${escapeHTML(s.serverRegion)} · ${escapeHTML(s.coachName)}
          </div>
          <div class="session-footer">
            <span class="capacity-text">${escapeHTML(s.attendeeCount)}/${escapeHTML(s.capacity)} slots</span>
            <button type="button" class="btn ${isJoined ? 'btn-secondary' : 'btn-primary'} btn-sm" data-rsvp="${escapeHTML(s._id)}" ${full ? 'disabled' : ''}>
              ${isJoined ? 'Booked ✓' : full ? 'Full' : 'Book Slot'}
            </button>
          </div>
        </article>`;
        })
        .join('');

      grid.querySelectorAll('[data-rsvp]').forEach((btn) => {
        btn.addEventListener('click', () => handleRsvp(btn.getAttribute('data-rsvp')));
      });
    } catch (err) {
      grid.innerHTML = `<div class="empty-state">Could not load scrim calendar: ${escapeHTML(err.message)}</div>`;
    }
  }

  async function handleRsvp(sessionId) {
    if (!EHPP.getToken()) {
      toast('Sign in to book your scrim slot.', 'error');
      openModal('authModal');
      return;
    }
    try {
      const result = await EHPP.request(`/api/sessions/${sessionId}/rsvp`, { method: 'POST' });
      toast(result.joined ? 'Scrim slot booked! Check Discord for Room ID.' : 'Slot released.');
      loadSessions();
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function loadLeaderboard() {
    const body = document.getElementById('leaderboardBody');
    try {
      const { leaderboard } = await EHPP.request('/api/stats/leaderboard');
      body.innerHTML = leaderboard
        .map(
          (row) => `
        <tr>
          <td><span class="rank-num ${row.rank <= 3 ? 'top' : ''}">#${escapeHTML(row.rank)}</span></td>
          <td>
            <div class="player-tag">${escapeHTML(row.gamertag)}</div>
            <div class="player-sub">${escapeHTML(row.name)} · ${escapeHTML(row.gameRank)}</div>
          </td>
          <td>
            <div>${escapeHTML(row.primaryGame)}</div>
            <div class="player-sub">${escapeHTML(row.teamRole)}</div>
          </td>
          <td class="mono">${escapeHTML(row.completedCount)}</td>
          <td class="mono">${escapeHTML(row.streakDays)}d</td>
          <td><span class="score-pill">${escapeHTML(Number(row.performanceScore).toFixed(1))}</span></td>
        </tr>`
        )
        .join('');
    } catch {
      body.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:24px;">Leaderboard unavailable.</td></tr>';
    }
  }

  async function loadAnnouncements() {
    const list = document.getElementById('announcementsList');
    try {
      const { announcements } = await EHPP.request('/api/announcements');
      list.innerHTML = announcements
        .slice(0, 4)
        .map(
          (a) => `
        <article class="news-item">
          <div class="news-meta">
            <span class="badge ${a.tag === 'Cohort' ? 'badge-volt' : a.tag === 'Industry' ? 'badge-cyan' : 'badge-amber'}">${escapeHTML(a.tag)}</span>
            <span>${escapeHTML(new Date(a.publishedAt).toLocaleDateString())}</span>
          </div>
          <h4>${escapeHTML(a.title)}</h4>
          <p>${escapeHTML(a.excerpt)}</p>
        </article>`
        )
        .join('');
    } catch {
      list.innerHTML = '<div class="news-item"><p>Unable to load feed.</p></div>';
    }
  }

  async function loadCoaches() {
    const grid = document.getElementById('coachesGrid');
    try {
      const { coaches } = await EHPP.request('/api/stats/coaches');
      grid.innerHTML = coaches
        .map((c) => {
          const initials = (c.name || 'IG')
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
          const creds = (c.credentials || []).map((cr) => `<span class="badge">${escapeHTML(cr)}</span>`).join('');
          return `
        <article class="coach-card">
          <div class="coach-avatar">${escapeHTML(initials)}</div>
          <div>
            <h3>${escapeHTML(c.name)}</h3>
            <div class="coach-role">${escapeHTML(c.specialty || c.teamRole)}</div>
          </div>
          <p class="coach-bio">${escapeHTML(c.bio)}</p>
          <div class="cred-list">${creds}</div>
        </article>`;
        })
        .join('');
    } catch {
      grid.innerHTML = '<div class="empty-state">Could not load coaching staff.</div>';
    }
  }

  function setupFilters() {
    document.querySelectorAll('#gamePlatformTabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#gamePlatformTabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentPlatform = btn.getAttribute('data-platform');
        loadGames();
      });
    });

    let gameTimer;
    document.getElementById('gameSearch').addEventListener('input', () => {
      clearTimeout(gameTimer);
      gameTimer = setTimeout(loadGames, 200);
    });

    document.querySelectorAll('#trackTabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#trackTabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentTrack = btn.getAttribute('data-track');
        loadModules();
      });
    });

    let modTimer;
    document.getElementById('moduleSearch').addEventListener('input', () => {
      clearTimeout(modTimer);
      modTimer = setTimeout(loadModules, 200);
    });

    document.querySelectorAll('#sessionTabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sessionTabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentSessionCategory = btn.getAttribute('data-category');
        loadSessions();
      });
    });
  }

  function setupApplicationForm() {
    const form = document.getElementById('applicationForm');
    const msg = document.getElementById('appFormMsg');
    const btn = document.getElementById('appSubmitBtn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormMessage(msg);
      btn.disabled = true;
      btn.textContent = 'Submitting...';

      try {
        const res = await EHPP.request('/api/applications', {
          method: 'POST',
          body: JSON.stringify({
            fullName: document.getElementById('appFullName').value.trim(),
            email: document.getElementById('appEmail').value.trim(),
            gamertag: document.getElementById('appGamertag').value.trim(),
            age: Number(document.getElementById('appAge').value),
            primaryGame: document.getElementById('appGame').value,
            currentRank: document.getElementById('appRank').value.trim(),
            trackInterest: document.getElementById('appTrack').value,
            weeklyHours: Number(document.getElementById('appHours').value) || 15,
            vodLink: document.getElementById('appVod').value.trim(),
            goals: document.getElementById('appGoals').value.trim()
          })
        });
        setFormMessage(msg, res.message, 'success');
        toast('Application received by EnterIGC Coaches!');
        form.reset();
        document.getElementById('appHours').value = 18;
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Submit Application';
      }
    });
  }

  function setupAuth() {
    document.getElementById('navAuthBtn').addEventListener('click', () => openModal('authModal'));
    document.getElementById('heroDemoBtn').addEventListener('click', () => {
      if (EHPP.getToken()) window.location.href = '/portal';
      else openModal('authModal');
    });

    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const mode = tab.getAttribute('data-auth-tab');
        document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
        document.getElementById('registerForm').classList.toggle('hidden', mode !== 'register');
      });
    });

    document.getElementById('fillBgmiDemo').addEventListener('click', () => {
      document.getElementById('loginEmail').value = 'aarav.sharma@enterigc.in';
      document.getElementById('loginPassword').value = 'ApexPlayer2026!';
    });
    document.getElementById('fillStudentDemo').addEventListener('click', () => {
      document.getElementById('loginEmail').value = 'maya.chen@ehpp.gg';
      document.getElementById('loginPassword').value = 'ApexPlayer2026!';
    });
    document.getElementById('fillCoachDemo').addEventListener('click', () => {
      document.getElementById('loginEmail').value = 'coach.arjun@enterigc.in';
      document.getElementById('loginPassword').value = 'ApexCoach2026!';
    });

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('loginMsg');
      clearFormMessage(msg);
      try {
        const res = await EHPP.request('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            email: document.getElementById('loginEmail').value.trim(),
            password: document.getElementById('loginPassword').value
          })
        });
        EHPP.setSession(res.token, res.user);
        await GameTracker.flushPendingLogs();
        toast(`Welcome to EnterIGC, ${res.user.gamertag}!`);
        window.location.href = '/portal';
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('registerMsg');
      clearFormMessage(msg);
      try {
        const res = await EHPP.request('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            name: document.getElementById('regName').value.trim(),
            gamertag: document.getElementById('regTag').value.trim(),
            email: document.getElementById('regEmail').value.trim(),
            password: document.getElementById('regPassword').value,
            primaryGame: document.getElementById('regGame').value,
            rank: document.getElementById('regRank').value.trim(),
            teamRole: document.getElementById('regRole').value.trim()
          })
        });
        EHPP.setSession(res.token, res.user);
        await GameTracker.flushPendingLogs();
        toast('Welcome to the Indian Gaming Community!');
        window.location.href = '/portal';
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateNavAuth();
    setupModals();
    setupMobileMenu();
    setupFilters();
    setupGuideTabs();
    setupEarningsCalculator();
    setupRegChecklist();
    setupApplicationForm();
    setupAuth();
    renderHeroRadar();

    GameTracker.init({ onSaved: loadCommunityTime });

    loadOverviewStats();
    loadGames();
    loadCommunityTime();
    loadModules();
    loadSessions();
    loadLeaderboard();
    loadAnnouncements();
    loadCoaches();
    checkHealth();
  });
})();
