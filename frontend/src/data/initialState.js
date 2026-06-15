import { DAYS } from '../constants/tokens';

// ── PRE-SEEDED DAY DATA ──────────────────────────────────────
const PRE = {
  '0-0':{ t:'HTML Structure & Semantics',  s:'Final',        tags:['HTML5','Semantics'],     vid:'html-structure-intro.mp4', nts:'html-semantics-notes.pdf', ppt:null,                 lu:Date.now()-432e6, rv:'Added accessibility examples', asmt:null, asgn:null },
  '0-1':{ t:'CSS Selectors & Box Model',   s:'Final',        tags:['CSS3','Box Model'],      vid:'css-fundamentals.mp4',     nts:null,                       ppt:'css-box-model.pptx', lu:Date.now()-345e6, rv:'',                           asmt:null, asgn:null },
  '0-2':{ t:'Flexbox & Grid Layout',       s:'Needs Review', tags:['CSS','Flexbox','Grid'],  vid:null,                       nts:'layout-guide.pdf',         ppt:null,                 lu:Date.now()-259e6, rv:'Updated grid examples',      asmt:{title:'CSS Layout Quiz',link:'https://forms.google.com/d/abc123'}, asgn:null },
  '0-3':{ t:'Responsive Design',           s:'Draft',        tags:['CSS','Responsive'],      vid:null,                       nts:null,                       ppt:null,                 lu:null,             rv:'',                           asmt:null, asgn:null },
  '0-4':{ t:'Mini Project: Portfolio',     s:'Final',        tags:['HTML','CSS','Project'],  vid:'portfolio-walkthrough.mp4',nts:null,                       ppt:null,                 lu:Date.now()-172e6, rv:'',                           asmt:null, asgn:{title:'Build Your Portfolio',instructions:'Create a 3-page portfolio using HTML and CSS. Must be fully responsive.',submissionLink:'https://forms.google.com/portfolio',dueDate:'2026-06-22'} },
  '1-0':{ t:'JS Variables & Functions',    s:'Final',        tags:['JavaScript','ES6'],      vid:'js-intro.mp4',             nts:'js-fundamentals.pdf',      ppt:null,                 lu:Date.now()-172e6, rv:'',                           asmt:null, asgn:null },
  '1-1':{ t:'DOM Manipulation & Events',   s:'Final',        tags:['JavaScript','DOM'],      vid:'dom-deep-dive.mp4',        nts:null,                       ppt:'dom-events.pptx',    lu:Date.now()-86e6,  rv:'Added captions',             asmt:null, asgn:null },
  '1-2':{ t:'Async JS & Fetch API',        s:'Needs Review', tags:['JavaScript','Async'],    vid:null,                       nts:null,                       ppt:null,                 lu:Date.now()-28e6,  rv:'',                           asmt:{title:'JS Fundamentals Check-In',link:''}, asgn:null },
  '2-0':{ t:'React Basics & JSX',          s:'Needs Review', tags:['React','JSX'],           vid:'react-intro.mp4',          nts:null,                       ppt:null,                 lu:Date.now()-43e6,  rv:'',                           asmt:null, asgn:null },
  '2-1':{ t:'Props & State Management',    s:'Draft',        tags:['React','State'],         vid:null,                       nts:null,                       ppt:null,                 lu:null,             rv:'',                           asmt:null, asgn:null },
};

export function mkDay(wi, di) {
  const p = PRE[`${wi}-${di}`] || {};
  return {
    id: di, name: DAYS[di],
    topic: p.t || '',  status: p.s || 'Draft',
    tags: p.tags ? [...p.tags] : [],  newTag: '',
    video: p.vid ? { name: p.vid } : null,  videoLink: '',
    notes: p.nts ? { name: p.nts } : null,  notesLink: '',
    ppt:   p.ppt ? { name: p.ppt } : null,  pptLink:   '',
    lastUpdated: p.lu || null,  revisionNote: p.rv || '',
    assessment: p.asmt ? { ...p.asmt } : { title:'', link:'' },
    assignment: p.asgn ? { ...p.asgn } : { title:'', instructions:'', submissionLink:'', dueDate:'' },
  };
}

const WEEKS_CFG = [
  { topic:'HTML & CSS Fundamentals',           status:'Published', remarks:'Focus on semantic HTML and responsive design. Flexbox exercises before Thursday.' },
  { topic:'JavaScript Essentials',             status:'Published', remarks:'Cover ES6+ thoroughly. Async/await needs extra attention — consider live coding.' },
  { topic:'React & Component Design',          status:'Draft',     remarks:'Introduce React gradually. Spend extra time on useEffect lifecycle hooks.' },
  { topic:'Backend & Node.js',                 status:'Draft',     remarks:'' },
  { topic:'Database & REST APIs',              status:'Draft',     remarks:'' },
  { topic:'Full-Stack Integration & Deploy',   status:'Draft',     remarks:'' },
];

export const INITIAL_STATE = {
  currentView: 'dashboard',
  selectedWeek: null,
  dayModalOpen: false,
  selectedDay: 0,
  announceDraft: '',
  newResTitle: '', newResType: 'Document', newResLink: '',
  course: {
    name: 'Full-Stack Web Development Bootcamp',
    domain: 'Web Development',
    desc: 'A comprehensive 30-day program covering modern web technologies — from HTML fundamentals to full-stack deployment with React, Node.js and PostgreSQL.',
    mentor: 'Alex Rivera',
  },
  announcements: [
    { id:1, msg:'Week 3 materials are now live! Please review the React components video before Monday session.', ts:Date.now()-14400000 },
    { id:2, msg:'Office hours moved to Friday 4–6 PM this week. Come with your portfolio project questions!',     ts:Date.now()-93600000 },
    { id:3, msg:'Welcome to the Full-Stack Bootcamp! Check your Week 1 materials and join the Discord community.',ts:Date.now()-259200000 },
  ],
  resources: [
    { id:1, title:'Course Syllabus 2026',      type:'Document', link:'' },
    { id:2, title:'VS Code Setup Guide',       type:'Link',     link:'https://code.visualstudio.com' },
    { id:3, title:'Git & GitHub Cheat Sheet',  type:'Reading',  link:'' },
    { id:4, title:'Figma Design Tool',         type:'Tool',     link:'https://figma.com' },
    { id:5, title:'MDN Web Docs Reference',    type:'Link',     link:'https://developer.mozilla.org' },
  ],
  weeks: WEEKS_CFG.map((cfg, wi) => ({
    id: wi, topic: cfg.topic, status: cfg.status, remarks: cfg.remarks,
    days: DAYS.map((_, di) => mkDay(wi, di)),
  })),
};
