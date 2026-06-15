import { useLMS } from '../../store/context';
import { C, STATUS, DSHORT } from '../../constants/tokens';
import { StatusBadge } from '../ui/StatusBadge';
import { Svg } from '../ui/Svg';

// ── COURSE VIEW ──────────────────────────────────────────────
export function CourseView() {
  const { state, dispatch, progress } = useLMS();
  const sw = state.selectedWeek;
  const cw = sw !== null ? state.weeks[sw] : null;

  return (
    <div className="lms-page">

      {/* Banner */}
      <div style={{ background: C.grad, padding: '26px 32px 22px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'oklch(0.70 0.15 285 / 0.14)' }}></div>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'oklch(0.78 0.12 280)', textTransform: 'uppercase', letterSpacing: '0.10em', marginBottom: 6 }}>{state.course.domain}</div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 5, letterSpacing: '-0.02em' }}>{state.course.name}</h2>
            <div style={{ fontSize: 13, color: 'oklch(0.82 0.10 280)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>Mentor: {state.course.mentor}</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <span>{progress.filled}/30 days filled</span>
            </div>
          </div>
          <div style={{ background: 'oklch(1 0 0 / 0.12)', borderRadius: 14, padding: '13px 19px', textAlign: 'center', backdropFilter: 'blur(10px)' }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', lineHeight: 1 }}>{progress.pct}%</div>
            <div style={{ fontSize: 11, color: 'oklch(0.82 0.10 280)', marginTop: 3, fontWeight: 500 }}>Complete</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.p800 }}>Course Weeks</h3>
          <div style={{ fontSize: 12, color: C.txtSub, background: '#fff', border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '6px 13px', fontWeight: 600 }}>6 weeks · 30 days</div>
        </div>

        {/* Week cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 18 }}>
          {state.weeks.map((w, i) => {
            const filled = w.days.filter(d => d.topic || d.video || d.notes || d.ppt).length;
            const isSelected = sw === i;
            return (
              <div key={i}
                onClick={() => dispatch({ type: 'TOGGLE_WEEK', i })}
                className="lms-week-card"
                style={{
                  background: '#fff', borderRadius: 16, padding: 18, cursor: 'pointer',
                  border: `2px solid ${isSelected ? C.p400 : C.borderLight}`,
                  boxShadow: isSelected ? `0 8px 32px oklch(0.50 0.20 280 / 0.16)` : `0 2px 14px oklch(0.50 0.15 280 / 0.06)`,
                  transition: 'all 0.3s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', background: C.p600, padding: '3px 9px', borderRadius: 8, textTransform: 'uppercase', letterSpacing: '0.06em', flexShrink: 0 }}>Week {i + 1}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    {w.remarks && (
                      <div style={{ width: 20, height: 20, borderRadius: 6, background: 'oklch(0.93 0.07 60)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Has remarks">
                        <Svg size={10} color="oklch(0.52 0.22 60)"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></Svg>
                      </div>
                    )}
                    <StatusBadge status={w.status} small />
                  </div>
                </div>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: C.p700, marginBottom: 13, lineHeight: 1.4, minHeight: 38, textWrap: 'pretty' }}>{w.topic}</h4>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: 5 }}>
                    {w.days.map((d, di) => {
                      const ds = STATUS[d.status] || STATUS['Draft'];
                      return <div key={di} style={{ width: 9, height: 9, borderRadius: '50%', background: (d.topic || d.video || d.notes || d.ppt) ? ds.dot : '#e5e7eb', transition: 'all 0.2s' }}></div>;
                    })}
                  </div>
                  <span style={{ fontSize: 11, color: C.txtSub, fontWeight: 600 }}>{filled}/5 days</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Week detail panel */}
        <div style={{
          overflow: 'hidden',
          maxHeight: sw !== null ? '700px' : '0px',
          opacity: sw !== null ? 1 : 0,
          transition: 'max-height 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease',
        }}>
          {cw && (
            <div className="lms-week-detail" style={{
              background: '#fff', borderRadius: 18, padding: 22,
              boxShadow: `0 4px 28px oklch(0.50 0.18 280 / 0.10)`,
              border: `2px solid ${C.p200}`, marginBottom: 8,
            }}>
              {/* Week header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 17 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: C.gradBtn, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 800, flexShrink: 0 }}>W{sw + 1}</div>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: C.p800, marginBottom: 4 }}>{cw.topic}</h3>
                    <StatusBadge status={cw.status} />
                  </div>
                </div>
                <button onClick={() => dispatch({ type: 'CLOSE_WEEK' })} style={{ width: 30, height: 30, borderRadius: '50%', border: 'none', background: C.p50, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                  <Svg size={13} color={C.p400}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Svg>
                </button>
              </div>

              {/* Remarks */}
              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 10.5, fontWeight: 700, color: C.p500, textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 6 }}>Mentor Remarks</label>
                <textarea
                  value={cw.remarks}
                  onChange={e => dispatch({ type: 'UPD_WEEK_REMARKS', v: e.target.value })}
                  placeholder="Add week goals, context, or notes for students..."
                  className="lms-input"
                  style={{ width: '100%', border: `1.5px solid ${C.border}`, borderRadius: 11, padding: '11px 13px', fontSize: 13, resize: 'none', height: 70, background: C.p50, lineHeight: 1.6, display: 'block', color: C.txt }}
                />
              </div>

              {/* Day cells */}
              <div>
                <label style={{ fontSize: 10.5, fontWeight: 700, color: C.p500, textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 8 }}>Daily Content</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 9 }}>
                  {cw.days.map((d, di) => {
                    const ds = STATUS[d.status] || STATUS['Draft'];
                    const hasCnt = !!(d.topic || d.video || d.notes || d.ppt);
                    return (
                      <div key={di}
                        onClick={() => dispatch({ type: 'OPEN_DAY', di })}
                        className="lms-day-cell"
                        style={{
                          borderRadius: 13, padding: '13px 10px',
                          border: `1.5px solid ${hasCnt ? ds.bd : C.border}`,
                          background: hasCnt ? ds.bg : '#fff',
                          cursor: 'pointer', textAlign: 'center', position: 'relative', transition: 'all 0.25s',
                        }}
                      >
                        {di === 2 && <div style={{ position: 'absolute', top: -7, right: -4, background: 'oklch(0.50 0.20 195)', color: '#fff', fontSize: 8, fontWeight: 700, borderRadius: 5, padding: '1px 5px' }}>QUIZ</div>}
                        {di === 4 && <div style={{ position: 'absolute', top: -7, right: -4, background: 'oklch(0.50 0.22 330)', color: '#fff', fontSize: 8, fontWeight: 700, borderRadius: 5, padding: '1px 5px' }}>PROJ</div>}
                        <div style={{ fontSize: 12, fontWeight: 700, color: C.p700, marginBottom: 6 }}>{DSHORT[di]}</div>
                        <div style={{ width: 9, height: 9, borderRadius: '50%', background: ds.dot, margin: '0 auto 5px' }}></div>
                        <div style={{ fontSize: 9, color: ds.c, fontWeight: 700, background: ds.bg, padding: '2px 5px', borderRadius: 5, marginBottom: 7, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.status}</div>
                        <div style={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
                          {(d.video || d.videoLink) && <div style={{ width: 14, height: 14, borderRadius: 4, background: 'oklch(0.92 0.07 230)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Svg size={7} fill="oklch(0.50 0.20 230)"><polygon points="5 3 19 12 5 21 5 3"/></Svg></div>}
                          {(d.notes || d.notesLink) && <div style={{ width: 14, height: 14, borderRadius: 4, background: 'oklch(0.92 0.07 152)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Svg size={7} color="oklch(0.48 0.18 152)"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></Svg></div>}
                          {(d.ppt || d.pptLink)    && <div style={{ width: 14, height: 14, borderRadius: 4, background: 'oklch(0.92 0.07 30)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Svg size={7} color="oklch(0.55 0.20 30)"><rect x="2" y="3" width="20" height="14" rx="2"/></Svg></div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
