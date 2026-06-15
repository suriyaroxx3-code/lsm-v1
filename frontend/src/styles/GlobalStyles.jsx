import { useEffect } from 'react';
import { C } from '../constants/tokens';

// ── GLOBAL STYLES (injected into <head>) ─────────────────────
export function GlobalStyles() {
  useEffect(() => {
    const existing = document.getElementById('__lms-css');
    if (existing) existing.remove();
    const el = document.createElement('style');
    el.id = '__lms-css';
    el.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Outfit', sans-serif; }
      input, textarea, select, button { font-family: 'Outfit', sans-serif; }

      @keyframes fadeUp   { from { transform:translateY(14px); } to { transform:translateY(0); } }
      @keyframes gradMove { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
      @keyframes modalIn  { from{opacity:0;transform:translate(-50%,-50%) scale(0.95) translateY(18px)} to{opacity:1;transform:translate(-50%,-50%) scale(1) translateY(0)} }
      @keyframes bdIn     { from{opacity:0} to{opacity:1} }
      @keyframes tagPop   { from{transform:scale(0.75);opacity:0} to{transform:scale(1);opacity:1} }
      @keyframes slideDown{ from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }

      .lms-page       { animation: fadeUp 0.38s ease; }
      .lms-modal      { animation: modalIn 0.38s cubic-bezier(0.32,0.72,0,1) both; }
      .lms-backdrop   { animation: bdIn 0.25s ease both; }
      .lms-tag        { animation: tagPop 0.2s ease both; }
      .lms-week-detail{ animation: slideDown 0.35s ease both; }

      .lms-nav-item   { transition: background 0.15s, color 0.15s; }
      .lms-nav-item:hover { background: ${C.p100} !important; color: ${C.p700} !important; }

      .lms-card:hover       { transform: translateY(-2px); box-shadow: 0 8px 24px oklch(0.50 0.15 280 / 0.12) !important; }
      .lms-week-card:hover  { transform: translateY(-3px); box-shadow: 0 12px 36px oklch(0.50 0.18 280 / 0.15) !important; }
      .lms-day-cell:hover   { transform: translateY(-3px); box-shadow: 0 8px 22px oklch(0.50 0.18 280 / 0.13) !important; }
      .lms-stat-card:hover  { transform: translateY(-2px); }
      .lms-btn-pri:hover    { filter: brightness(0.90); transform: translateY(-1px); box-shadow: 0 7px 22px oklch(0.50 0.22 280 / 0.40) !important; }
      .lms-btn-ghost:hover  { background: ${C.p100} !important; color: ${C.p700} !important; }
      .lms-btn-outline:hover{ background: ${C.p50} !important; border-color: ${C.p300} !important; }
      .lms-btn-danger:hover { background: #fee2e2 !important; }

      .lms-input:focus { border-color: ${C.p400} !important; box-shadow: 0 0 0 3px ${C.p100}; outline: none; background: #fff !important; }

      ::-webkit-scrollbar       { width: 5px; height: 5px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: ${C.p300}; border-radius: 6px; }
    `;
    document.head.appendChild(el);
    return () => { const s = document.getElementById('__lms-css'); if (s) s.remove(); };
  }, []);
  return null;
}
