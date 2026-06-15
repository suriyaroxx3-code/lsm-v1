import { useLMS } from '../../store/context';
import { C, STATUS, DAYS, DSHORT } from '../../constants/tokens';
import { fmtDate } from '../../utils/formatters';
import { Svg } from '../ui/Svg';
import { Btn } from '../ui/Btn';
import { ContentCard } from '../ui/ContentCard';

// ── DAY MODAL ────────────────────────────────────────────────
export function DayModal() {
  const { state, dispatch } = useLMS();
  const sw  = state.selectedWeek;
  const sd  = state.selectedDay;
  const cw  = state.weeks[sw];
  const day = cw ? cw.days[sd] : null;

  if (!day || !cw) return null;

  const dst   = STATUS[day.status] || STATUS['Draft'];
  const isWed = sd === 2;
  const isFri = sd === 4;

  const upd  = (f, v) => dispatch({ type: 'UPD_DAY', f, v });
  const updN = (sec, f, v) => dispatch({ type: 'UPD_DAY_NESTED', sec, f, v });

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => dispatch({ type: 'CLOSE_DAY' })}
        className="lms-backdrop"
        style={{ position: 'fixed', inset: 0, background: 'oklch(0.14 0.10 280 / 0.55)', zIndex: 100, backdropFilter: 'blur(6px)' }}
      ></div>

      {/* Modal */}
      <div
        className="lms-modal"
        style={{
          position: 'fixed', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          zIndex: 101, width: 'calc(100vw - 290px)', maxWidth: 980,
          maxHeight: '88vh', background: '#fff', borderRadius: 22,
          boxShadow: '0 32px 80px oklch(0.24 0.18 280 / 0.34)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ background: C.grad, padding: '16px 21px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'oklch(1 0 0 / 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 800, flexShrink: 0 }}>W{sw + 1}</div>
            <div>
              <div style={{ fontSize: 11, color: 'oklch(0.80 0.10 280)', fontWeight: 600, marginBottom: 2 }}>{cw.topic}</div>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: '-0.01em' }}>{day.name}</h2>
            </div>
          </div>
          <button onClick={() => dispatch({ type: 'CLOSE_DAY' })} style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: 'oklch(1 0 0 / 0.15)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
            <Svg size={15} color="#fff"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Svg>
          </button>
        </div>

        {/* Day tabs */}
        <div style={{ background: C.p50, borderBottom: `1.5px solid ${C.border}`, padding: '9px 20px', display: 'flex', gap: 6, flexShrink: 0, overflowX: 'auto' }}>
          {DAYS.map((name, i) => {
            const ds = STATUS[cw.days[i].status] || STATUS['Draft'];
            const isActive = sd === i;
            return (
              <button key={i}
                onClick={() => dispatch({ type: 'SET_DAY_TAB', di: i })}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 15px', borderRadius: 10,
                  border: `1.5px solid ${isActive ? C.p400 : C.border}`,
                  background: isActive ? '#fff' : 'transparent',
                  color: isActive ? C.p700 : C.txtSub,
                  fontSize: 13, fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap', flexShrink: 0, transition: 'all 0.2s',
                }}
              >
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: ds.dot, flexShrink: 0 }}></div>
                {DSHORT[i]}
                {i === 2 && <span style={{ fontSize: 8.5, fontWeight: 700, color: 'oklch(0.50 0.20 195)', background: 'oklch(0.92 0.07 195)', padding: '1px 5px', borderRadius: 4 }}>QUIZ</span>}
                {i === 4 && <span style={{ fontSize: 8.5, fontWeight: 700, color: 'oklch(0.50 0.22 330)', background: 'oklch(0.92 0.07 330)', padding: '1px 5px', borderRadius: 4 }}>PROJ</span>}
              </button>
            );
          })}
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 22px' }}>

          {/* Status + Topic */}
          <div style={{ display: 'flex', gap: 11, alignItems: 'center', marginBottom: 16 }}>
            <div
              onClick={() => dispatch({ type: 'CYCLE_STATUS' })}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 10, background: dst.bg, border: `1.5px solid ${dst.bd}`, cursor: 'pointer', flexShrink: 0, userSelect: 'none', transition: 'all 0.2s' }}
              title="Click to cycle status"
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: dst.dot }}></div>
              <span style={{ fontSize: 12, fontWeight: 700, color: dst.c, whiteSpace: 'nowrap' }}>{day.status}</span>
              <Svg size={11} color={dst.c}><polyline points="6 9 12 15 18 9"/></Svg>
            </div>
            <input
              type="text"
              value={day.topic}
              onChange={e => upd('topic', e.target.value)}
              placeholder="Day topic / title..."
              className="lms-input"
              style={{ flex: 1, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '9px 13px', fontSize: 14, fontWeight: 600, outline: 'none', color: C.txt, background: C.p50, transition: 'border-color 0.2s' }}
            />
          </div>

          {/* Tags */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 10.5, fontWeight: 700, color: C.p500, textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 7 }}>Skills / Tags</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
              {day.tags.map((tag, ti) => (
                <span key={ti} className="lms-tag" style={{ display: 'flex', alignItems: 'center', gap: 5, background: C.p100, color: C.p700, fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 8 }}>
                  {tag}
                  <span onClick={() => dispatch({ type: 'RM_TAG', ti })} style={{ cursor: 'pointer', opacity: 0.5, fontSize: 15, lineHeight: 1, marginLeft: 1 }}>×</span>
                </span>
              ))}
              <input
                type="text"
                value={day.newTag}
                onChange={e => upd('newTag', e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); dispatch({ type: 'ADD_TAG' }); } }}
                placeholder="+ Add tag"
                style={{ border: `1.5px dashed ${C.p200}`, borderRadius: 8, padding: '4px 10px', fontSize: 12, fontWeight: 600, fontFamily: 'inherit', outline: 'none', background: 'transparent', color: C.p600, width: 90, transition: 'all 0.2s' }}
              />
            </div>
          </div>

          {/* Upload cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 14 }}>
            <ContentCard
              hue="230" label="Video"
              icon={<Svg size={10} fill="white"><polygon points="5 3 19 12 5 21 5 3"/></Svg>}
              hasFile={!!day.video} fileName={day.video && day.video.name}
              link={day.videoLink} onLink={v => upd('videoLink', v)}
              accept="video/*" onUpload={f => upd('video', { name: f.name })}
            />
            <ContentCard
              hue="152" label="Notes / PDF"
              icon={<Svg size={10} color="white"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></Svg>}
              hasFile={!!day.notes} fileName={day.notes && day.notes.name}
              link={day.notesLink} onLink={v => upd('notesLink', v)}
              accept=".pdf,.doc,.docx" onUpload={f => upd('notes', { name: f.name })}
            />
            <ContentCard
              hue="30" label="Presentation"
              icon={<Svg size={10} color="white"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></Svg>}
              hasFile={!!day.ppt} fileName={day.ppt && day.ppt.name}
              link={day.pptLink} onLink={v => upd('pptLink', v)}
              accept=".ppt,.pptx" onUpload={f => upd('ppt', { name: f.name })}
            />
          </div>

          {/* Wednesday — Assessment */}
          {isWed && (
            <div style={{ background: 'oklch(0.96 0.04 195)', borderRadius: 13, padding: '14px 16px', marginBottom: 12, border: '1.5px solid oklch(0.88 0.08 195)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 11 }}>
                <div style={{ width: 25, height: 25, borderRadius: 7, background: 'oklch(0.50 0.20 195)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Svg size={11} color="white"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></Svg>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'oklch(0.27 0.18 195)' }}>Mid-Week Assessment</span>
                {day.assessment.link && <span style={{ fontSize: 9.5, fontWeight: 700, color: '#059669', background: '#ecfdf5', padding: '2px 8px', borderRadius: 8, marginLeft: 'auto' }}>Active</span>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
                <input type="text" value={day.assessment.title} onChange={e => updN('assessment', 'title', e.target.value)} placeholder="Assessment title..." style={{ border: '1.5px solid oklch(0.86 0.08 195)', borderRadius: 9, padding: '8px 11px', fontSize: 13, fontFamily: 'inherit', outline: 'none', color: 'oklch(0.27 0.15 195)', background: '#fff' }} />
                <input type="text" value={day.assessment.link}  onChange={e => updN('assessment', 'link', e.target.value)}  placeholder="Google Forms link..."  style={{ border: '1.5px solid oklch(0.86 0.08 195)', borderRadius: 9, padding: '8px 11px', fontSize: 13, fontFamily: 'inherit', outline: 'none', color: 'oklch(0.27 0.15 195)', background: '#fff' }} />
              </div>
            </div>
          )}

          {/* Friday — Assignment */}
          {isFri && (
            <div style={{ background: 'oklch(0.96 0.04 330)', borderRadius: 13, padding: '14px 16px', marginBottom: 12, border: '1.5px solid oklch(0.88 0.08 330)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 11 }}>
                <div style={{ width: 25, height: 25, borderRadius: 7, background: 'oklch(0.50 0.22 330)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Svg size={11} color="white"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></Svg>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'oklch(0.27 0.18 330)' }}>Weekend Assignment / Mini-Project</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 9 }}>
                <input type="text" value={day.assignment.title}          onChange={e => updN('assignment', 'title', e.target.value)}          placeholder="Assignment title..."  style={{ border: '1.5px solid oklch(0.86 0.08 330)', borderRadius: 9, padding: '8px 11px', fontSize: 13, fontFamily: 'inherit', outline: 'none', color: 'oklch(0.27 0.16 330)', background: '#fff' }} />
                <input type="text" value={day.assignment.submissionLink} onChange={e => updN('assignment', 'submissionLink', e.target.value)} placeholder="Submission link..."   style={{ border: '1.5px solid oklch(0.86 0.08 330)', borderRadius: 9, padding: '8px 11px', fontSize: 13, fontFamily: 'inherit', outline: 'none', color: 'oklch(0.27 0.16 330)', background: '#fff' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 9 }}>
                <textarea value={day.assignment.instructions} onChange={e => updN('assignment', 'instructions', e.target.value)} placeholder="Instructions for students..." style={{ border: '1.5px solid oklch(0.86 0.08 330)', borderRadius: 9, padding: '8px 11px', fontSize: 13, fontFamily: 'inherit', outline: 'none', color: 'oklch(0.27 0.16 330)', background: '#fff', resize: 'none', height: 66, lineHeight: 1.5, display: 'block', width: '100%' }} />
                <div>
                  <label style={{ fontSize: 10, fontWeight: 600, color: 'oklch(0.48 0.18 330)', display: 'block', marginBottom: 4 }}>Due Date</label>
                  <input type="date" value={day.assignment.dueDate} onChange={e => updN('assignment', 'dueDate', e.target.value)} style={{ border: '1.5px solid oklch(0.86 0.08 330)', borderRadius: 9, padding: '8px 10px', fontSize: 12, fontFamily: 'inherit', outline: 'none', color: 'oklch(0.27 0.16 330)', background: '#fff', cursor: 'pointer' }} />
                </div>
              </div>
            </div>
          )}

          {/* Last updated + revision note */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 16, padding: '10px 13px', background: C.p50, borderRadius: 10, border: `1px solid ${C.border}` }}>
            <Svg size={13} color={C.p500}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></Svg>
            <span style={{ fontSize: 12, color: C.txtSub, fontWeight: 500, whiteSpace: 'nowrap', flexShrink: 0 }}>Last updated: {fmtDate(day.lastUpdated)}</span>
            <input type="text" value={day.revisionNote} onChange={e => upd('revisionNote', e.target.value)} placeholder="Add a revision note..." style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 12, fontFamily: 'inherit', outline: 'none', color: C.txtSub, minWidth: 0 }} />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 9 }}>
            <Btn onClick={() => dispatch({ type: 'CLOSE_DAY' })} variant="outline" size="lg">Cancel</Btn>
            <Btn onClick={() => dispatch({ type: 'SAVE_DAY' })} size="lg">
              <Svg size={15} color="white"><polyline points="20 6 9 17 4 12"/></Svg>
              Save Day
            </Btn>
          </div>

        </div>
      </div>
    </>
  );
}
