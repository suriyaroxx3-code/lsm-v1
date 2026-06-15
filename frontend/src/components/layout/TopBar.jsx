import { useLMS } from '../../store/context';
import { C } from '../../constants/tokens';
import { Svg } from '../ui/Svg';

// ── TOP BAR ──────────────────────────────────────────────────
export function TopBar() {
  const { state, dispatch } = useLMS();
  const titles = {
    dashboard: 'Dashboard',
    course: 'Course Overview',
    resources: 'Resource Library',
    announcements: 'Announcements',
  };
  const showBack = state.currentView !== 'dashboard';

  return (
    <header style={{
      height: 64, background: '#fff', borderBottom: `1px solid ${C.borderLight}`,
      display: 'flex', alignItems: 'center', padding: '0 30px',
      position: 'sticky', top: 0, zIndex: 40, gap: 14, flexShrink: 0,
      boxShadow: '0 2px 12px oklch(0.50 0.15 280 / 0.06)',
    }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10 }}>
        {showBack && (
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'dashboard' })}
            className="lms-btn-ghost"
            style={{
              display: 'flex', alignItems: 'center', gap: 5, fontSize: 13,
              color: C.p500, cursor: 'pointer', padding: '5px 10px', borderRadius: 8,
              border: 'none', background: 'transparent', fontFamily: 'inherit',
              transition: 'all 0.2s', fontWeight: 500,
            }}
          >
            <Svg size={15}><polyline points="15 18 9 12 15 6"/></Svg>
            Home
          </button>
        )}
        <h1 style={{ fontSize: 18, fontWeight: 700, color: C.txt }}>{titles[state.currentView] || 'Dashboard'}</h1>
      </div>

      {/* Search bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: C.p50, border: `1.5px solid ${C.border}`,
        borderRadius: 10, padding: '0 13px', height: 38, width: 230, cursor: 'text',
      }}>
        <Svg size={14} color={C.txtMut}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></Svg>
        <span style={{ fontSize: 13, color: C.txtMut }}>Search content...</span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div
          onClick={() => dispatch({ type: 'SET_VIEW', view: 'announcements' })}
          style={{
            width: 38, height: 38, borderRadius: 10,
            background: C.p50, border: `1.5px solid ${C.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', position: 'relative', transition: 'all 0.2s',
          }}
        >
          <Svg size={17} color={C.p500}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></Svg>
          <div style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%', background: 'oklch(0.55 0.28 10)', border: '2px solid #fff' }}></div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: `linear-gradient(135deg, ${C.p600}, oklch(0.58 0.28 298))`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
          boxShadow: `0 2px 8px oklch(0.50 0.22 280 / 0.28)`,
        }}>AR</div>
      </div>
    </header>
  );
}
