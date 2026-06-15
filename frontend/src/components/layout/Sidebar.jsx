import { useLMS } from '../../store/context';
import { C } from '../../constants/tokens';
import { Svg } from '../ui/Svg';

// ── SIDEBAR ──────────────────────────────────────────────────
export function Sidebar() {
  const { state, dispatch, progress } = useLMS();

  const navItems = [
    { id: 'dashboard',     label: 'Dashboard',    badgeVal: 0 },
    { id: 'course',        label: 'My Course',     badgeVal: 0 },
    { id: 'resources',     label: 'Resources',     badgeVal: state.resources.length },
    { id: 'announcements', label: 'Announcements', badgeVal: state.announcements.length },
  ];

  const icons = {
    dashboard:     <Svg size={17}><path d="M3 12L12 3L21 12V20a1 1 0 01-1 1H5a1 1 0 01-1-1z"/><polyline points="9 21 9 12 15 12 15 21"/></Svg>,
    course:        <Svg size={17}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></Svg>,
    resources:     <Svg size={17}><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></Svg>,
    announcements: <Svg size={17}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></Svg>,
  };

  return (
    <aside style={{
      width: 256, background: '#fff', borderRight: `1px solid ${C.borderLight}`,
      display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 50,
      boxShadow: '2px 0 24px oklch(0.50 0.15 280 / 0.05)',
    }}>
      {/* Logo */}
      <div
        onClick={() => dispatch({ type: 'SET_VIEW', view: 'dashboard' })}
        style={{ padding: '18px 18px 15px', borderBottom: `1px solid ${C.borderLight}`, cursor: 'pointer', flexShrink: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, overflow: 'hidden',
            background: C.p50, display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, boxShadow: `0 2px 8px oklch(0.50 0.15 280 / 0.10)`,
          }}>
            <img src="uploads/LOGO-ICON.png" style={{ width: 34, height: 34, objectFit: 'contain' }} alt="DVein" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.p800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>DVein</div>
            <div style={{ fontSize: 8.5, fontWeight: 700, color: C.p500, letterSpacing: '0.11em', textTransform: 'uppercase' }}>Innovations LMS</div>
          </div>
        </div>
      </div>

      {/* Active course chip */}
      <div style={{
        margin: '12px 12px 6px', padding: '12px 14px',
        background: `linear-gradient(135deg, ${C.p100}, oklch(0.90 0.09 287))`,
        borderRadius: 12, flexShrink: 0,
      }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: C.p500, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 4 }}>Active Course</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.p800, lineHeight: 1.4, marginBottom: 9, textWrap: 'pretty' }}>{state.course.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div style={{ height: 4, flex: 1, background: C.p200, borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress.pct}%`, background: C.p600, borderRadius: 2, transition: 'width 1.2s ease' }}></div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 800, color: C.p700 }}>{progress.pct}%</span>
        </div>
      </div>

      <div style={{ padding: '12px 20px 4px', fontSize: 9, fontWeight: 700, color: C.txtMut, textTransform: 'uppercase', letterSpacing: '0.11em', flexShrink: 0 }}>Navigation</div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '0 8px 12px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {navItems.map(item => {
          const active = state.currentView === item.id;
          return (
            <div
              key={item.id}
              onClick={() => dispatch({ type: 'SET_VIEW', view: item.id })}
              className="lms-nav-item"
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 13px', borderRadius: 11, cursor: 'pointer',
                background: active ? C.p100 : 'transparent',
                color:      active ? C.p700 : C.txtSub,
                fontWeight: active ? 700   : 500,
                fontSize: 14,
              }}
            >
              <span style={{ color: active ? C.p600 : C.txtMut }}>{icons[item.id]}</span>
              <span style={{ flex: 1, whiteSpace: 'nowrap' }}>{item.label}</span>
              {item.badgeVal > 0 && (
                <span style={{
                  background: active ? C.p600 : C.p200,
                  color: active ? '#fff' : C.p700,
                  fontSize: 10, fontWeight: 700, borderRadius: 20,
                  padding: '1px 7px', lineHeight: 1.5, minWidth: 20, textAlign: 'center',
                }}>{item.badgeVal}</span>
              )}
            </div>
          );
        })}
      </nav>

      <div style={{ height: 1, background: C.borderLight, margin: '0 16px', flexShrink: 0 }}></div>

      {/* User footer */}
      <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: `linear-gradient(135deg, ${C.p600}, oklch(0.58 0.28 298))`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 12, fontWeight: 700, flexShrink: 0,
          boxShadow: `0 2px 8px oklch(0.50 0.22 280 / 0.28)`,
        }}>AR</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.p800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{state.course.mentor}</div>
          <div style={{ fontSize: 11, color: C.txtSub, fontWeight: 500 }}>Lead Mentor</div>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'oklch(0.55 0.20 152)', flexShrink: 0 }} title="Online"></div>
      </div>
    </aside>
  );
}
