/* =====================================================================
   EnterIGC — Live Game Launcher & MongoDB Playtime Tracker
   Persists active timer across tab switches and game launches
   ===================================================================== */

const GameTracker = (() => {
  const STORAGE_KEY = 'enterigc_active_timer';
  const PENDING_KEY = 'enterigc_pending_logs';
  let intervalId = null;
  let onSavedCallback = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveState(state) {
    if (!state) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }

  function getElapsedSeconds(state) {
    if (!state) return 0;
    const base = state.accumulatedSec || 0;
    if (state.paused) return base;
    return base + Math.max(0, Math.floor((Date.now() - state.startedAtMs) / 1000));
  }

  function formatClock(totalSec) {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
  }

  function ensureBar() {
    let bar = document.getElementById('liveTrackerBar');
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'liveTrackerBar';
    bar.className = 'live-tracker-bar hidden';
    bar.innerHTML = `
      <span class="tracker-dot" id="trackerDot"></span>
      <div>
        <div class="tracker-game" id="trackerGameName">Game</div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--text-muted);" id="trackerActivity">Game Practice</div>
      </div>
      <div class="tracker-clock" id="trackerClock">00:00:00</div>
      <button type="button" class="btn btn-secondary btn-sm" id="trackerPauseBtn">Pause</button>
      <button type="button" class="btn btn-primary btn-sm" id="trackerSaveBtn">Stop &amp; Save</button>
      <button type="button" class="btn btn-ghost btn-sm" id="trackerCancelBtn" title="Discard session">✕</button>
    `;
    document.body.appendChild(bar);

    bar.querySelector('#trackerPauseBtn').addEventListener('click', togglePause);
    bar.querySelector('#trackerSaveBtn').addEventListener('click', stopAndSave);
    bar.querySelector('#trackerCancelBtn').addEventListener('click', discard);
    return bar;
  }

  function renderBar() {
    const state = loadState();
    const bar = ensureBar();
    if (!state) {
      bar.classList.add('hidden');
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      return;
    }

    bar.classList.remove('hidden');
    bar.querySelector('#trackerGameName').textContent = state.gameName;
    bar.querySelector('#trackerActivity').textContent = state.paused ? `${state.activityType} · PAUSED` : `${state.activityType} · LIVE`;
    bar.querySelector('#trackerClock').textContent = formatClock(getElapsedSeconds(state));
    bar.querySelector('#trackerPauseBtn').textContent = state.paused ? 'Resume' : 'Pause';
    bar.querySelector('#trackerDot').style.background = state.paused ? '#ffb020' : '#13e28c';

    if (!intervalId) {
      intervalId = setInterval(() => {
        const current = loadState();
        if (!current) {
          clearInterval(intervalId);
          intervalId = null;
          bar.classList.add('hidden');
          return;
        }
        const clockEl = document.getElementById('trackerClock');
        if (clockEl) clockEl.textContent = formatClock(getElapsedSeconds(current));
      }, 1000);
    }
  }

  function start(gameSlug, gameName, activityType = 'Game Practice', launchUrl = '') {
    const state = {
      gameSlug,
      gameName,
      activityType,
      startedAtMs: Date.now(),
      initialStartedAtIso: new Date().toISOString(),
      accumulatedSec: 0,
      paused: false
    };
    saveState(state);
    renderBar();

    if (launchUrl && (launchUrl.startsWith('https://') || launchUrl.startsWith('http://') || launchUrl.startsWith('steam://'))) {
      window.open(launchUrl, '_blank', 'noopener,noreferrer');
      EHPP.toast(`Launched ${gameName} — Live timer running! Come back & click Stop & Save.`);
    } else {
      EHPP.toast(`Live session timer started for ${gameName}!`);
    }
  }

  function togglePause() {
    const state = loadState();
    if (!state) return;
    if (state.paused) {
      state.startedAtMs = Date.now();
      state.paused = false;
    } else {
      state.accumulatedSec = getElapsedSeconds(state);
      state.paused = true;
    }
    saveState(state);
    renderBar();
  }

  function discard() {
    saveState(null);
    renderBar();
    EHPP.toast('Active timer discarded.');
  }

  function queuePendingLog(payload) {
    try {
      const existing = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
      existing.push(payload);
      localStorage.setItem(PENDING_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }
  }

  async function flushPendingLogs() {
    if (!EHPP.getToken()) return 0;
    let pending = [];
    try {
      pending = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
    } catch {
      pending = [];
    }
    if (!pending.length) return 0;

    let synced = 0;
    for (const item of pending) {
      try {
        await EHPP.request('/api/gametime/log', {
          method: 'POST',
          body: JSON.stringify(item)
        });
        synced += 1;
      } catch {
        // Leave failed items safely
      }
    }
    if (synced > 0) {
      localStorage.removeItem(PENDING_KEY);
      EHPP.toast(`Synced ${synced} pending playtime session(s) to MongoDB!`);
    }
    return synced;
  }

  async function stopAndSave() {
    const state = loadState();
    if (!state) return;

    const seconds = getElapsedSeconds(state);
    if (seconds < 10) {
      EHPP.toast('Play for at least 10 seconds to save a session.', 'error');
      return;
    }

    const payload = {
      gameSlug: state.gameSlug,
      gameName: state.gameName,
      activityType: state.activityType,
      durationSeconds: seconds,
      startedAt: state.initialStartedAtIso,
      endedAt: new Date().toISOString(),
      notes: 'Tracked via EnterIGC Live Launcher'
    };

    if (!EHPP.getToken()) {
      queuePendingLog(payload);
      saveState(null);
      renderBar();
      EHPP.toast(`Saved ${formatClock(seconds)} locally! Sign in to sync to MongoDB.`);
      const authModal = document.getElementById('authModal');
      if (authModal) authModal.classList.add('open');
      return;
    }

    try {
      const res = await EHPP.request('/api/gametime/log', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      saveState(null);
      renderBar();
      EHPP.toast(res.message || 'Session saved to MongoDB!');
      if (typeof onSavedCallback === 'function') {
        onSavedCallback(res);
      }
    } catch (err) {
      EHPP.toast(err.message, 'error');
    }
  }

  function init({ onSaved } = {}) {
    onSavedCallback = onSaved || null;
    ensureBar();
    renderBar();
    if (EHPP.getToken()) {
      flushPendingLogs().then((count) => {
        if (count > 0 && typeof onSavedCallback === 'function') onSavedCallback();
      });
    }
  }

  return { init, start, stopAndSave, togglePause, discard, formatClock, flushPendingLogs };
})();
