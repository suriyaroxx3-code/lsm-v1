// ── LMS REDUCER ──────────────────────────────────────────────
export function lmsReducer(state, action) {
  const sw = state.selectedWeek;
  const sd = state.selectedDay;

  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.view, selectedWeek: null, dayModalOpen: false };

    case 'TOGGLE_WEEK':
      return { ...state, selectedWeek: state.selectedWeek === action.i ? null : action.i };

    case 'CLOSE_WEEK':
      return { ...state, selectedWeek: null };

    case 'OPEN_DAY':
      return { ...state, dayModalOpen: true, selectedDay: action.di };

    case 'CLOSE_DAY':
      return { ...state, dayModalOpen: false };

    case 'SET_DAY_TAB':
      return { ...state, selectedDay: action.di };

    case 'UPD_WEEK_REMARKS':
      return {
        ...state,
        weeks: state.weeks.map((w, i) => i === sw ? { ...w, remarks: action.v } : w),
      };

    case 'UPD_DAY':
      return {
        ...state,
        weeks: state.weeks.map((w, i) => i !== sw ? w : {
          ...w,
          days: w.days.map((d, di) => di !== sd ? d : { ...d, [action.f]: action.v }),
        }),
      };

    case 'UPD_DAY_NESTED':
      return {
        ...state,
        weeks: state.weeks.map((w, i) => i !== sw ? w : {
          ...w,
          days: w.days.map((d, di) => di !== sd ? d : {
            ...d,
            [action.sec]: { ...d[action.sec], [action.f]: action.v },
          }),
        }),
      };

    case 'CYCLE_STATUS': {
      const order = ['Draft', 'Needs Review', 'Final'];
      const cur = state.weeks[sw].days[sd].status;
      const next = order[(order.indexOf(cur) + 1) % order.length];
      return {
        ...state,
        weeks: state.weeks.map((w, i) => i !== sw ? w : {
          ...w,
          days: w.days.map((d, di) => di !== sd ? d : { ...d, status: next }),
        }),
      };
    }

    case 'ADD_TAG': {
      const day = state.weeks[sw].days[sd];
      const tag = (day.newTag || '').trim();
      if (!tag || day.tags.includes(tag)) return state;
      return {
        ...state,
        weeks: state.weeks.map((w, i) => i !== sw ? w : {
          ...w,
          days: w.days.map((d, di) => di !== sd ? d : {
            ...d, tags: [...d.tags, tag], newTag: '',
          }),
        }),
      };
    }

    case 'RM_TAG':
      return {
        ...state,
        weeks: state.weeks.map((w, i) => i !== sw ? w : {
          ...w,
          days: w.days.map((d, di) => di !== sd ? d : {
            ...d, tags: d.tags.filter((_, ti) => ti !== action.ti),
          }),
        }),
      };

    case 'SAVE_DAY':
      return {
        ...state,
        dayModalOpen: false,
        weeks: state.weeks.map((w, i) => i !== sw ? w : {
          ...w,
          days: w.days.map((d, di) => di !== sd ? d : { ...d, lastUpdated: Date.now() }),
        }),
      };

    case 'SET_ANN_DRAFT':
      return { ...state, announceDraft: action.v };

    case 'POST_ANN': {
      const msg = (state.announceDraft || '').trim();
      if (!msg) return state;
      return {
        ...state, announceDraft: '',
        announcements: [{ id: Date.now(), msg, ts: Date.now() }, ...state.announcements],
      };
    }

    case 'SET_RES_TITLE': return { ...state, newResTitle: action.v };
    case 'SET_RES_TYPE':  return { ...state, newResType:  action.v };
    case 'SET_RES_LINK':  return { ...state, newResLink:  action.v };

    case 'ADD_RES': {
      const title = (state.newResTitle || '').trim();
      if (!title) return state;
      return {
        ...state, newResTitle: '', newResLink: '',
        resources: [...state.resources, { id: Date.now(), title, type: state.newResType, link: state.newResLink }],
      };
    }

    case 'RM_RES':
      return { ...state, resources: state.resources.filter(r => r.id !== action.id) };

    case 'UPD_RES_LINK':
      return { ...state, resources: state.resources.map(r => r.id === action.id ? { ...r, link: action.v } : r) };

    default:
      return state;
  }
}
