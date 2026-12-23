/* =====================================================================
   Native HTML5 Canvas Charts (Skill Radar + Weekly Training Bar Chart)
   ===================================================================== */

const EHPPCharts = (() => {
  function drawRadar(canvas, skills) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.getAttribute('width') ? Number(canvas.getAttribute('width')) : 320;
    const height = canvas.getAttribute('height') ? Number(canvas.getAttribute('height')) : 270;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2 + 4;
    const radius = Math.min(width, height) * 0.34;

    const axes = [
      { key: 'aim', label: 'AIM' },
      { key: 'mechanics', label: 'MECH' },
      { key: 'macro', label: 'MACRO' },
      { key: 'comms', label: 'COMMS' },
      { key: 'mental', label: 'MENTAL' },
      { key: 'industryIQ', label: 'INDUSTRY' }
    ];
    const count = axes.length;
    const angleStep = (Math.PI * 2) / count;
    const startAngle = -Math.PI / 2;

    // Grid rings
    const rings = [25, 50, 75, 100];
    rings.forEach((pct, rIdx) => {
      const r = (pct / 100) * radius;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const a = startAngle + i * angleStep;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = rIdx === rings.length - 1 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Spokes + labels
    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    axes.forEach((axis, i) => {
      const a = startAngle + i * angleStep;
      const x = cx + Math.cos(a) * radius;
      const y = cy + Math.sin(a) * radius;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.stroke();

      const lx = cx + Math.cos(a) * (radius + 28);
      const ly = cy + Math.sin(a) * (radius + 22);
      const val = Math.round(skills[axis.key] || 0);

      ctx.fillStyle = '#9aa5ba';
      ctx.fillText(axis.label, lx, ly - 6);
      ctx.fillStyle = '#c8ff00';
      ctx.fillText(`${val}`, lx, ly + 7);
    });

    // Data polygon
    ctx.beginPath();
    axes.forEach((axis, i) => {
      const val = Math.max(0, Math.min(100, skills[axis.key] || 0));
      const r = (val / 100) * radius;
      const a = startAngle + i * angleStep;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();

    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius);
    grad.addColorStop(0, 'rgba(0, 229, 255, 0.22)');
    grad.addColorStop(1, 'rgba(200, 255, 0, 0.28)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = '#c8ff00';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Vertex nodes
    axes.forEach((axis, i) => {
      const val = Math.max(0, Math.min(100, skills[axis.key] || 0));
      const r = (val / 100) * radius;
      const a = startAngle + i * angleStep;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#06080d';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#c8ff00';
      ctx.stroke();
    });
  }

  function drawWeeklyBars(canvas, hoursArray) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.parentElement ? Math.max(280, Math.min(500, canvas.parentElement.clientWidth)) : 420;
    const height = 210;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    const data = Array.isArray(hoursArray) && hoursArray.length === 7 ? hoursArray : [0, 0, 0, 0, 0, 0, 0];
    const maxVal = Math.max(4, ...data, 1);

    const padLeft = 32;
    const padRight = 14;
    const padTop = 24;
    const padBottom = 30;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    // Horizontal guide lines
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const y = padTop + (chartH / steps) * i;
      const val = (maxVal * (steps - i)) / steps;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(width - padRight, y);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.stroke();
      ctx.fillStyle = '#6c768a';
      ctx.fillText(`${val.toFixed(0)}h`, padLeft - 7, y);
    }

    const slotW = chartW / days.length;
    const barW = Math.min(30, slotW * 0.54);

    data.forEach((hours, i) => {
      const h = (hours / maxVal) * chartH;
      const x = padLeft + i * slotW + (slotW - barW) / 2;
      const y = padTop + chartH - h;

      // Bar background track
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.fillRect(x, padTop, barW, chartH);

      // Filled bar
      const grad = ctx.createLinearGradient(0, y, 0, padTop + chartH);
      grad.addColorStop(0, '#c8ff00');
      grad.addColorStop(1, 'rgba(0, 229, 255, 0.55)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barW, Math.max(0, h));

      // Value above bar
      if (hours > 0) {
        ctx.fillStyle = '#f3f5f9';
        ctx.textAlign = 'center';
        ctx.fillText(`${hours.toFixed(1)}`, x + barW / 2, Math.max(10, y - 9));
      }

      // Day label
      ctx.fillStyle = '#8b96ab';
      ctx.textAlign = 'center';
      ctx.fillText(days[i], x + barW / 2, height - 12);
    });
  }

  function drawGameTimeBars(canvas, byGame) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const items = Array.isArray(byGame) ? byGame.slice(0, 6) : [];
    const width = canvas.parentElement ? Math.max(280, Math.min(540, canvas.parentElement.clientWidth)) : 440;
    const rowH = 34;
    const height = Math.max(140, items.length * rowH + 26);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    if (!items.length) {
      ctx.fillStyle = '#6c768a';
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('No game sessions logged yet — launch a game to track!', width / 2, height / 2);
      return;
    }

    const maxSec = Math.max(...items.map((x) => x.totalSeconds), 60);
    const labelW = 128;
    const rightPad = 62;
    const barW = Math.max(80, width - labelW - rightPad);

    items.forEach((item, i) => {
      const y = 18 + i * rowH;
      const pct = Math.max(0.03, item.totalSeconds / maxSec);
      const shortName = item.gameName.length > 16 ? `${item.gameName.slice(0, 15)}…` : item.gameName;

      ctx.fillStyle = '#c8d1e2';
      ctx.font = '600 11.5px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(shortName, 4, y + 10);

      // track
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(labelW, y + 3, barW, 14);

      // bar
      const grad = ctx.createLinearGradient(labelW, 0, labelW + barW, 0);
      grad.addColorStop(0, '#ff9933');
      grad.addColorStop(0.5, '#c8ff00');
      grad.addColorStop(1, '#13e28c');
      ctx.fillStyle = grad;
      ctx.fillRect(labelW, y + 3, barW * pct, 14);

      // time label
      const hrs = item.totalSeconds / 3600;
      const txt = hrs >= 1 ? `${hrs.toFixed(1)}h` : `${Math.round(item.totalSeconds / 60)}m`;
      ctx.fillStyle = '#c8ff00';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(txt, width - 4, y + 10);
    });
  }

  return { drawRadar, drawWeeklyBars, drawGameTimeBars };
})();
