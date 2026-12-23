/* =====================================================================
   EnterIGC — Authenticated Athlete, Playtime Tracker & Coach Portal
   ===================================================================== */

(() => {
  let currentUser = null;
  let progressData = null;
  let modulesList = [];
  let sessionsList = [];
  let gamesList = [];
  let gameTimeData = null;

  const { escapeHTML, formatDate, toast, setFormMessage, clearFormMessage } = EHPP;

  function showGate() {
    document.getElementById('authGate').classList.remove('hidden');
    document.getElementById('portalShell').classList.add('hidden');
  }

  function showPortal() {
    document.getElementById('authGate').classList.add('hidden');
    document.getElementById('portalShell').classList.remove('hidden');
  }

  function switchView(viewName) {
    document.querySelectorAll('.portal-view').forEach((v) => v.classList.add('hidden'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.sidebar-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-view') === viewName);
    });

    if (viewName === 'overview' && progressData) {
      renderCharts();
    } else if (viewName === 'gametime' && gameTimeData) {
      EHPPCharts.drawGameTimeBars(document.getElementById('gameTimeBarCanvas'), gameTimeData.summary.byGame);
    } else if (viewName === 'coach') {
      loadCoachApplications();
    }
  }

  function setupNavigation() {
    document.querySelectorAll('.sidebar-btn[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
    });
    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-goto')));
    });
    document.getElementById('logoutBtn').addEventListener('click', () => {
      EHPP.clearSession();
      toast('Signed out.');
      window.location.href = '/';
    });
  }

  function populateUserHeader(user) {
    const tag = user.gamertag || user.name || 'IGC';
    document.getElementById('sidebarAvatar').textContent = tag.slice(0, 2).toUpperCase();
    document.getElementById('sidebarName').textContent = tag;
    document.getElementById('sidebarRole').textContent = `${user.role} · ${user.primaryGame}`;
    document.getElementById('welcomeHeading').textContent = `Welcome back, ${tag}`;
    document.getElementById('welcomeSub').textContent = `${user.name} · ${user.rank || 'Active Player'} · ${user.teamRole || 'Flex'} · EnterIGC`;

    const isStaff = user.role === 'coach' || user.role === 'admin';
    document.getElementById('coachNavBtn').classList.toggle('hidden', !isStaff);
  }

  function renderSkillBars(skills) {
    const labels = [
      ['aim', 'Aim Precision'],
      ['mechanics', 'Mechanics'],
      ['macro', 'Macro IQ'],
      ['comms', 'Team Comms'],
      ['mental', 'Mental Toughness'],
      ['industryIQ', 'Industry IQ']
    ];
    document.getElementById('skillBars').innerHTML = labels
      .map(([key, label]) => {
        const val = Math.round(skills[key] || 0);
        return `
      <div class="skill-bar-row">
        <div class="skill-bar-head"><span>${label}</span><span>${val}/100</span></div>
        <div class="skill-track"><div class="skill-fill" style="width:${val}%;"></div></div>
      </div>`;
      })
      .join('');
  }

  function renderCharts() {
    if (!progressData) return;
    EHPPCharts.drawRadar(document.getElementById('portalRadarCanvas'), progressData.skills);
    EHPPCharts.drawWeeklyBars(document.getElementById('weeklyBarCanvas'), progressData.weeklyHours);
  }

  function renderDrills(logs) {
    const recentBody = document.getElementById('recentDrillsBody');
    const allBody = document.getElementById('allDrillsBody');
    document.getElementById('drillCountBadge').textContent = `${logs.length} ${logs.length === 1 ? 'entry' : 'entries'}`;

    if (!logs.length) {
      recentBody.innerHTML = '<tr><td colspan="4" style="color:var(--text-muted);text-align:center;padding:18px;">Log your first drill to track progress.</td></tr>';
      allBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);text-align:center;padding:20px;">No drills logged yet.</td></tr>';
      return;
    }

    recentBody.innerHTML = logs
      .slice(0, 4)
      .map(
        (d) => `
      <tr>
        <td>${escapeHTML(d.title)}</td>
        <td><span class="badge">${escapeHTML(d.category)}</span></td>
        <td class="mono">${escapeHTML(d.minutes)}m</td>
        <td class="mono" style="color:var(--volt);">${escapeHTML(d.score)}</td>
      </tr>`
      )
      .join('');

    allBody.innerHTML = logs
      .map(
        (d) => `
      <tr>
        <td><strong>${escapeHTML(d.title)}</strong>${d.notes ? `<div class="player-sub">${escapeHTML(d.notes)}</div>` : ''}</td>
        <td><span class="badge badge-cyan">${escapeHTML(d.category)}</span></td>
        <td class="mono">${escapeHTML(d.minutes)} min</td>
        <td class="mono" style="color:var(--volt);">${escapeHTML(d.score)}</td>
        <td class="mono" style="font-size:11.5px;color:var(--text-muted);">${escapeHTML(new Date(d.loggedAt).toLocaleDateString())}</td>
      </tr>`
      )
      .join('');
  }

  function renderOverview() {
    if (!progressData) return;
    document.getElementById('kpiScore').textContent = Number(progressData.performanceScore || 0).toFixed(1);
    document.getElementById('kpiModules').textContent = `${(progressData.completedModules || []).length}/${progressData.totalModules || modulesList.length}`;
    document.getElementById('kpiModulesPct').textContent = `${progressData.completionPct || 0}% of syllabus`;
    document.getElementById('kpiStreak').textContent = `${progressData.streakDays || 0}d`;

    if (gameTimeData && gameTimeData.summary) {
      document.getElementById('kpiTrackedTime').textContent = `${gameTimeData.summary.totalHours}h`;
      document.getElementById('kpiTrackedSessions').textContent = `${gameTimeData.summary.totalSessions} saved sessions`;
    }

    renderSkillBars(progressData.skills || {});
    renderCharts();
    renderDrills(progressData.drillLogs || []);
  }

  function fmtDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m`;
    return `${sec}s`;
  }

  function renderGameTime() {
    if (!gameTimeData) return;
    const { summary, logs } = gameTimeData;

    document.getElementById('gtTotalHours').textContent = `${summary.totalHours}h`;
    document.getElementById('gtWeekHours').textContent = `${summary.weeklyHours}h`;
    document.getElementById('gtTopGame').textContent = summary.byGame.length ? summary.byGame[0].gameName.replace('Battlegrounds Mobile India (BGMI)', 'BGMI') : '--';
    document.getElementById('gtSessionCount').textContent = summary.totalSessions;
    document.getElementById('gtLogsBadge').textContent = `${logs.length} logs`;

    EHPPCharts.drawGameTimeBars(document.getElementById('gameTimeBarCanvas'), summary.byGame);

    // Quick launch buttons
    const launchWrap = document.getElementById('portalQuickLaunch');
    launchWrap.innerHTML = gamesList
      .map((g) => `<button type="button" class="btn btn-secondary btn-sm" data-ql="${escapeHTML(g.slug)}">▶ ${escapeHTML(g.shortName)}</button>`)
      .join('');

    launchWrap.querySelectorAll('[data-ql]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = gamesList.find((x) => x.slug === btn.getAttribute('data-ql'));
        if (!g) return;
        const l = g.launchLinks || {};
        const url = l.pcLaunchUri || l.androidPlayStore || l.directWebUrl || l.officialEsportsPortal || '';
        GameTracker.start(g.slug, g.shortName, 'Game Practice', url);
      });
    });

    // Manual select options
    const selectEl = document.getElementById('mtGame');
    if (selectEl && !selectEl.options.length) {
      selectEl.innerHTML = gamesList
        .map((g) => `<option value="${escapeHTML(g.slug)}">${escapeHTML(g.shortName)} (${escapeHTML(g.platform)})</option>`)
        .join('');
    }

    // Logs table
    const tbody = document.getElementById('gameTimeLogsBody');
    if (!logs.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:20px;">No tracked sessions yet. Click any Quick Launch button above!</td></tr>';
      return;
    }

    tbody.innerHTML = logs
      .map(
        (l) => `
      <tr>
        <td><strong>${escapeHTML(l.gameName)}</strong></td>
        <td><span class="badge badge-cyan">${escapeHTML(l.activityType)}</span></td>
        <td class="mono" style="color:var(--volt);">${escapeHTML(fmtDuration(l.durationSeconds))}</td>
        <td style="font-size:12.5px;color:var(--text-secondary);">${escapeHTML(l.notes || '—')}</td>
        <td class="mono" style="font-size:11.5px;color:var(--text-muted);">${escapeHTML(new Date(l.endedAt).toLocaleDateString())}</td>
      </tr>`
      )
      .join('');
  }

  async function refreshGameTime() {
    const [gtRes, progRes] = await Promise.all([
      EHPP.request('/api/gametime/me'),
      EHPP.request('/api/progress/me')
    ]);
    gameTimeData = gtRes;
    progressData = progRes.progress;
    renderGameTime();
    renderOverview();
  }

  function renderPortalModules() {
    const grid = document.getElementById('portalModulesGrid');
    const completedSet = new Set((progressData && progressData.completedModules) || []);
    const pct = progressData ? progressData.completionPct : 0;

    document.getElementById('curriculumPctLabel').textContent = `${pct}%`;
    document.getElementById('curriculumProgressFill').style.width = `${pct}%`;

    grid.innerHTML = modulesList
      .map((m) => {
        const done = completedSet.has(m._id);
        return `
      <article class="check-card ${done ? 'done' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="module-code">${escapeHTML(m.code)}</span>
          <span class="badge ${m.track === 'Esports Industry' ? 'badge-cyan' : m.track === 'Performance Lab' ? 'badge-amber' : 'badge-volt'}">${escapeHTML(m.track)}</span>
        </div>
        <h3>${escapeHTML(m.title)}</h3>
        <p>${escapeHTML(m.summary)}</p>
        <div class="check-footer">
          <span class="mono" style="font-size:11.5px;color:var(--text-muted);">${escapeHTML(m.weeks)} wks · ${escapeHTML(m.hours)}h</span>
          <button type="button" class="btn ${done ? 'btn-secondary' : 'btn-primary'} btn-sm" data-toggle-mod="${escapeHTML(m._id)}">
            ${done ? 'Completed ✓' : 'Mark Complete'}
          </button>
        </div>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-toggle-mod]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const moduleId = btn.getAttribute('data-toggle-mod');
        try {
          const res = await EHPP.request('/api/progress/me/module', {
            method: 'PATCH',
            body: JSON.stringify({ moduleId })
          });
          progressData.completedModules = res.completedModules;
          progressData.completionPct = res.completionPct;
          progressData.skills = res.skills;
          progressData.performanceScore = res.performanceScore;
          toast(res.completed ? 'Module completed! Skill telemetry updated.' : 'Module unmarked.');
          renderPortalModules();
          renderOverview();
        } catch (err) {
          toast(err.message, 'error');
        }
      });
    });
  }

  function renderPortalSessions() {
    const grid = document.getElementById('portalSessionsGrid');
    if (!sessionsList.length) {
      grid.innerHTML = '<div class="empty-state">No upcoming sessions scheduled.</div>';
      return;
    }

    grid.innerHTML = sessionsList
      .map((s) => {
        const joined = currentUser && (s.attendeeIds || []).includes(currentUser.id);
        const full = s.attendeeCount >= s.capacity && !joined;
        return `
      <article class="session-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge badge-cyan">${escapeHTML(s.category)}</span>
          <span class="badge">${escapeHTML(s.game)}</span>
        </div>
        <div class="session-date">${escapeHTML(formatDate(s.scheduledAt))} · ${escapeHTML(s.durationMin)}m</div>
        <h3>${escapeHTML(s.title)}</h3>
        <p class="session-notes">${escapeHTML(s.notes || 'Coach-led live lobby.')}</p>
        <div class="session-footer">
          <span class="capacity-text">${escapeHTML(s.attendeeCount)}/${escapeHTML(s.capacity)} slots</span>
          <button type="button" class="btn ${joined ? 'btn-secondary' : 'btn-primary'} btn-sm" data-portal-rsvp="${escapeHTML(s._id)}" ${full ? 'disabled' : ''}>
            ${joined ? 'Release Slot' : full ? 'Full' : 'Book Slot'}
          </button>
        </div>
      </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-portal-rsvp]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          const res = await EHPP.request(`/api/sessions/${btn.getAttribute('data-portal-rsvp')}/rsvp`, { method: 'POST' });
          toast(res.joined ? 'Scrim slot booked!' : 'Slot released.');
          await loadSessions();
        } catch (err) {
          toast(err.message, 'error');
        }
      });
    });
  }

  async function loadSessions() {
    const { sessions } = await EHPP.request('/api/sessions?upcoming=true');
    sessionsList = sessions;
    renderPortalSessions();
  }

  async function loadCoachApplications() {
    const body = document.getElementById('coachAppsBody');
    try {
      const { applications } = await EHPP.request('/api/applications');
      document.getElementById('appCountBadge').textContent = `${applications.length} total`;
      body.innerHTML = applications
        .map(
          (app) => `
        <tr>
          <td>
            <div class="player-tag">${escapeHTML(app.gamertag)}</div>
            <div class="player-sub">${escapeHTML(app.fullName)} · ${escapeHTML(app.email)} (${escapeHTML(app.age)})</div>
          </td>
          <td>
            <div>${escapeHTML(app.primaryGame)}</div>
            <div class="player-sub">${escapeHTML(app.currentRank)} · ${escapeHTML(app.weeklyHours)}h/wk</div>
          </td>
          <td><span class="badge badge-cyan">${escapeHTML(app.trackInterest.replace(' Track', ''))}</span></td>
          <td style="max-width:260px;font-size:12.5px;color:var(--text-secondary);">${escapeHTML(app.goals)}</td>
          <td>
            <select class="status-select" data-app-status="${escapeHTML(app._id)}">
              ${['pending', 'reviewing', 'accepted', 'waitlisted']
                .map((st) => `<option value="${st}" ${app.status === st ? 'selected' : ''}>${st}</option>`)
                .join('')}
            </select>
          </td>
        </tr>`
        )
        .join('');

      body.querySelectorAll('[data-app-status]').forEach((sel) => {
        sel.addEventListener('change', async () => {
          try {
            await EHPP.request(`/api/applications/${sel.getAttribute('data-app-status')}`, {
              method: 'PATCH',
              body: JSON.stringify({ status: sel.value })
            });
            toast(`Application updated to "${sel.value}".`);
          } catch (err) {
            toast(err.message, 'error');
          }
        });
      });
    } catch (err) {
      body.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#ff8ca0;padding:20px;">${escapeHTML(err.message)}</td></tr>`;
    }
  }

  function setupForms() {
    // Manual Game Time Log
    document.getElementById('manualGameTimeForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('mtMsg');
      clearFormMessage(msg);
      const slug = document.getElementById('mtGame').value;
      const g = gamesList.find((x) => x.slug === slug);
      const minutes = Number(document.getElementById('mtMinutes').value);

      try {
        const res = await EHPP.request('/api/gametime/log', {
          method: 'POST',
          body: JSON.stringify({
            gameSlug: slug,
            gameName: g ? g.shortName : slug,
            activityType: document.getElementById('mtType').value,
            durationSeconds: minutes * 60,
            notes: document.getElementById('mtNotes').value.trim()
          })
        });
        setFormMessage(msg, res.message, 'success');
        toast(res.message);
        document.getElementById('mtNotes').value = '';
        await refreshGameTime();
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });

    // Drill Form
    document.getElementById('drillForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('drillMsg');
      clearFormMessage(msg);
      try {
        const res = await EHPP.request('/api/progress/log-drill', {
          method: 'POST',
          body: JSON.stringify({
            title: document.getElementById('drillTitle').value.trim(),
            category: document.getElementById('drillCategory').value,
            minutes: Number(document.getElementById('drillMinutes').value),
            score: Number(document.getElementById('drillScore').value),
            notes: document.getElementById('drillNotes').value.trim()
          })
        });
        progressData.skills = res.skills;
        progressData.performanceScore = res.performanceScore;
        progressData.weeklyHours = res.weeklyHours;
        progressData.drillLogs = res.drillLogs;
        setFormMessage(msg, res.message, 'success');
        toast('Drill logged!');
        document.getElementById('drillForm').reset();
        document.getElementById('drillMinutes').value = 45;
        document.getElementById('drillScore').value = 84;
        renderOverview();
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });

    // Coach: Create Session
    document.getElementById('createSessionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('sessMsg');
      clearFormMessage(msg);
      try {
        await EHPP.request('/api/sessions', {
          method: 'POST',
          body: JSON.stringify({
            title: document.getElementById('sessTitle').value.trim(),
            category: document.getElementById('sessCategory').value,
            game: document.getElementById('sessGame').value,
            scheduledAt: document.getElementById('sessDate').value,
            capacity: Number(document.getElementById('sessCapacity').value),
            notes: document.getElementById('sessNotes').value.trim()
          })
        });
        setFormMessage(msg, 'Session published to live calendar!', 'success');
        toast('New scrim session created.');
        document.getElementById('createSessionForm').reset();
        await loadSessions();
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });

    // Coach: Announcement
    document.getElementById('createAnnouncementForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('newsMsg');
      clearFormMessage(msg);
      try {
        await EHPP.request('/api/announcements', {
          method: 'POST',
          body: JSON.stringify({
            title: document.getElementById('newsTitle').value.trim(),
            tag: document.getElementById('newsTag').value,
            excerpt: document.getElementById('newsExcerpt').value.trim()
          })
        });
        setFormMessage(msg, 'Announcement published!', 'success');
        toast('Announcement posted.');
        document.getElementById('createAnnouncementForm').reset();
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });

    // Auth Gate Demo Buttons
    document.getElementById('gateBgmiBtn').addEventListener('click', () => {
      document.getElementById('gateEmail').value = 'aarav.sharma@enterigc.in';
      document.getElementById('gatePassword').value = 'ApexPlayer2026!';
    });
    document.getElementById('gateStudentBtn').addEventListener('click', () => {
      document.getElementById('gateEmail').value = 'maya.chen@ehpp.gg';
      document.getElementById('gatePassword').value = 'ApexPlayer2026!';
    });
    document.getElementById('gateCoachBtn').addEventListener('click', () => {
      document.getElementById('gateEmail').value = 'coach.arjun@enterigc.in';
      document.getElementById('gatePassword').value = 'ApexCoach2026!';
    });

    document.getElementById('portalLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = document.getElementById('gateMsg');
      clearFormMessage(msg);
      try {
        const res = await EHPP.request('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            email: document.getElementById('gateEmail').value.trim(),
            password: document.getElementById('gatePassword').value
          })
        });
        EHPP.setSession(res.token, res.user);
        await GameTracker.flushPendingLogs();
        toast(`Welcome back, ${res.user.gamertag}!`);
        await bootPortal();
      } catch (err) {
        setFormMessage(msg, err.message, 'error');
      }
    });
  }

  async function bootPortal() {
    if (!EHPP.getToken()) {
      showGate();
      return;
    }

    try {
      const [meRes, progRes, modRes, sessRes, gamesRes, gtRes] = await Promise.all([
        EHPP.request('/api/auth/me'),
        EHPP.request('/api/progress/me'),
        EHPP.request('/api/modules'),
        EHPP.request('/api/sessions?upcoming=true'),
        EHPP.request('/api/games'),
        EHPP.request('/api/gametime/me')
      ]);

      currentUser = meRes.user;
      EHPP.setSession(EHPP.getToken(), currentUser);
      progressData = progRes.progress;
      modulesList = modRes.modules;
      sessionsList = sessRes.sessions;
      gamesList = gamesRes.games;
      gameTimeData = gtRes;

      showPortal();
      populateUserHeader(currentUser);
      renderOverview();
      renderGameTime();
      renderPortalModules();
      renderPortalSessions();

      if (currentUser.role === 'coach' || currentUser.role === 'admin') {
        loadCoachApplications();
      }
    } catch {
      EHPP.clearSession();
      showGate();
      toast('Session expired. Please sign in again.', 'error');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupForms();
    GameTracker.init({ onSaved: refreshGameTime });
    bootPortal();
    window.addEventListener('resize', () => {
      if (progressData) renderCharts();
      if (gameTimeData) EHPPCharts.drawGameTimeBars(document.getElementById('gameTimeBarCanvas'), gameTimeData.summary.byGame);
    });
  });
})();
