import { useLMS } from '../../store/context';
import { C, STATUS } from '../../constants/tokens';
import { fmtRel } from '../../utils/formatters';
import { Svg } from '../ui/Svg';
import { StatusBadge } from '../ui/StatusBadge';
import { Btn } from '../ui/Btn';

// ── DASHBOARD VIEW ───────────────────────────────────────────
export function Dashboard() {
  const { state, dispatch, progress } = useLMS();

  const stats = [
    {
      label: 'Total Days', value: 30,
      icon: <Svg size={22} color={C.p500}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></Svg>,
      accent: C.p100, hl: false,
    },
    {
      label: 'Days Filled', value: progress.filled,
      icon: <Svg size={22} color="oklch(0.48 0.18 152)"><polyline points="20 6 9 17 4 12"/></Svg>,
      accent: 'oklch(0.93 0.07 152)', hl: false,
    },
    {
      label: 'Total Weeks', value: 6,
      icon: <Svg size={22} color="oklch(0.52 0.20 30)"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></Svg>,
      accent: 'oklch(0.93 0.07 30)', hl: false,
    },
    {
      label: 'Completion', value: `${progress.pct}%`,
      icon: <Svg size={22} color="#fff"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></Svg>,
      accent: null, hl: true,
    },
  ];

  return (
    <div className="lms-page" style={{ padding: 30 }}>

      {/* Hero Banner */}
      <div style={{
        background: C.grad, backgroundSize: '200% 200%',
        animation: 'gradMove 8s ease infinite',
        borderRadius: 22, padding: '36px 44px',
        position: 'relative', overflow: 'hidden',
        marginBottom: 22, boxShadow: '0 16px 50px oklch(0.35 0.22 280 / 0.28)',
      }}>
        <div style={{ position: 'absolute', top: -70, right: -70, width: 280, height: 280, borderRadius: '50%', background: 'oklch(0.72 0.15 285 / 0.16)' }}></div>
        <div style={{ position: 'absolute', bottom: -55, right: 130, width: 190, height: 190, borderRadius: '50%', background: 'oklch(0.76 0.18 300 / 0.10)' }}></div>
        <div style={{ position: 'absolute', top: 30, right: 280, width: 75, height: 75, borderRadius: '50%', background: 'oklch(0.82 0.15 272 / 0.08)' }}></div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 560 }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: 'oklch(0.80 0.12 280)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 9 }}>Welcome back, Mentor</div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 9, lineHeight: 1.2, letterSpacing: '-0.02em', textWrap: 'pretty' }}>{state.course.name}</h2>
          <p style={{ fontSize: 13.5, color: 'oklch(0.84 0.10 280)', marginBottom: 22, lineHeight: 1.65, maxWidth: 450, textWrap: 'pretty' }}>{state.course.desc}</p>
          <div style={{ maxWidth: 320 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'oklch(0.82 0.10 280)', fontWeight: 500 }}>Course Progress</span>
              <span style={{ fontSize: 13, color: '#fff', fontWeight: 800 }}>{progress.pct}%</span>
            </div>
            <div style={{ height: 8, background: 'oklch(0.50 0.20 280 / 0.30)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress.pct}%`, background: 'linear-gradient(90deg, oklch(0.84 0.14 280), white)', borderRadius: 4, transition: 'width 1s ease' }}></div>
            </div>
            <div style={{ fontSize: 12, color: 'oklch(0.78 0.10 280)', marginTop: 5 }}>{progress.filled} of 30 days have content</div>
          </div>
        </div>

        <div style={{ position: 'absolute', right: 40, top: '50%', transform: 'translateY(-50%)', zIndex: 2, textAlign: 'center' }}>
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'course' })}
            className="lms-btn-pri"
            style={{
              background: '#fff', color: C.p700, border: 'none', borderRadius: 13,
              padding: '12px 24px', fontSize: 14, fontWeight: 700, cursor: 'pointer',
              display: 'block', marginBottom: 8, fontFamily: 'inherit',
              boxShadow: '0 4px 16px rgba(0,0,0,0.12)', transition: 'all 0.25s',
            }}
          >Manage Course →</button>
          <div style={{ fontSize: 11, color: 'oklch(0.80 0.12 280)', fontWeight: 600 }}>{state.course.domain}</div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 13, marginBottom: 22 }}>
        {stats.map((s, i) => (
          <div key={i}
            className="lms-stat-card lms-card"
            style={{
              background: s.hl ? C.gradBtn : '#fff',
              borderRadius: 16, padding: '17px 19px',
              display: 'flex', alignItems: 'center', gap: 12,
              boxShadow: s.hl ? `0 4px 20px oklch(0.50 0.25 280 / 0.22)` : `0 2px 14px oklch(0.50 0.15 280 / 0.06)`,
              border: s.hl ? 'none' : `1.5px solid ${C.borderLight}`,
              transition: 'all 0.2s',
            }}
          >
            <div style={{
              width: 45, height: 45, borderRadius: 13,
              background: s.hl ? 'oklch(1 0 0 / 0.14)' : s.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 27, fontWeight: 800, color: s.hl ? '#fff' : C.p800, lineHeight: 1, letterSpacing: '-0.03em' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: s.hl ? 'oklch(0.88 0.10 280)' : C.txtSub, fontWeight: 500, marginTop: 3 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Two column: weeks + announcements */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 370px', gap: 20, alignItems: 'start' }}>

        {/* Week overview */}
        <div style={{ background: '#fff', borderRadius: 18, padding: 22, boxShadow: `0 2px 16px oklch(0.50 0.15 280 / 0.06)`, border: `1.5px solid ${C.borderLight}` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.p800 }}>Week Overview</h3>
            <button onClick={() => dispatch({ type: 'SET_VIEW', view: 'course' })} className="lms-btn-ghost" style={{ fontSize: 12, fontWeight: 600, color: C.p500, background: C.p50, border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}>
              View All →
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 11 }}>
            {state.weeks.map((w, i) => (
              <div key={i}
                onClick={() => { dispatch({ type: 'SET_VIEW', view: 'course' }); dispatch({ type: 'TOGGLE_WEEK', i }); }}
                className="lms-card"
                style={{
                  borderRadius: 12, padding: '13px 12px', cursor: 'pointer', transition: 'all 0.25s',
                  border: `1.5px solid ${w.status === 'Published' ? C.p200 : C.borderLight}`,
                  background: w.status === 'Published' ? C.p50 : '#fff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.p500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Wk {i + 1}</span>
                  <StatusBadge status={w.status} small />
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: C.p700, lineHeight: 1.3, marginBottom: 9, minHeight: 28, textWrap: 'pretty' }}>{w.topic}</div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {w.days.map((d, di) => {
                    const ds = STATUS[d.status] || STATUS['Draft'];
                    return <div key={di} style={{ width: 7, height: 7, borderRadius: '50%', background: (d.topic || d.video || d.notes || d.ppt) ? ds.dot : '#e5e7eb' }}></div>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements panel */}
        <div style={{ background: '#fff', borderRadius: 18, boxShadow: `0 2px 16px oklch(0.50 0.15 280 / 0.06)`, border: `1.5px solid ${C.borderLight}`, overflow: 'hidden' }}>
          <div style={{ padding: '15px 17px 12px', borderBottom: `1px solid ${C.borderLight}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 30, height: 30, borderRadius: 9, background: 'oklch(0.92 0.08 310)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Svg size={14} color="oklch(0.50 0.22 310)"><polyline points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 010 7.07"/></Svg>
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: C.p800 }}>Announcements</h3>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.p500, background: C.p100, padding: '2px 8px', borderRadius: 20 }}>{state.announcements.length}</span>
          </div>

          <div style={{ padding: '12px 15px', borderBottom: `1px solid ${C.borderLight}` }}>
            <textarea
              value={state.announceDraft}
              onChange={e => dispatch({ type: 'SET_ANN_DRAFT', v: e.target.value })}
              placeholder="Post an announcement..."
              className="lms-input"
              style={{ width: '100%', border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '9px 11px', fontSize: 13, resize: 'none', height: 58, background: C.p50, lineHeight: 1.5, display: 'block', color: C.txt }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 7 }}>
              <Btn onClick={() => dispatch({ type: 'POST_ANN' })} size="sm">Post</Btn>
            </div>
          </div>

          <div style={{ maxHeight: 280, overflowY: 'auto' }}>
            {state.announcements.slice(0, 4).map(ann => (
              <div key={ann.id} style={{ padding: '11px 15px', borderBottom: `1px solid ${C.borderLight}`, display: 'flex', gap: 10, transition: 'background 0.15s' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'oklch(0.92 0.07 310)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                  <Svg size={11} color="oklch(0.50 0.22 310)"><path d="M3 11l19-9-9 19-2-8-8-2z"/></Svg>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, color: C.txt, lineHeight: 1.5, marginBottom: 3, textWrap: 'pretty' }}>{ann.msg}</p>
                  <span style={{ fontSize: 11, color: C.txtMut, fontWeight: 500 }}>{fmtRel(ann.ts)}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: '9px 15px', textAlign: 'center' }}>
            <span onClick={() => dispatch({ type: 'SET_VIEW', view: 'announcements' })} style={{ fontSize: 12, fontWeight: 600, color: C.p500, cursor: 'pointer' }}>View all →</span>
          </div>
        </div>

      </div>
    </div>
  );
}
