// ── UTILITY / FORMATTER FUNCTIONS ────────────────────────────

export function fmtRel(ts) {
  const d = Date.now() - ts;
  const m = Math.floor(d / 60000), h = Math.floor(d / 3600000), dy = Math.floor(d / 86400000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${dy}d ago`;
}

export function fmtDate(ts) {
  if (!ts) return 'Never saved';
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function calcProgress(weeks) {
  const filled = weeks.reduce((a, w) => a + w.days.filter(d => d.topic || d.video || d.notes || d.ppt).length, 0);
  return { filled, pct: Math.round((filled / 30) * 100) };
}
