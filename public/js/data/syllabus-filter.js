// Shared Syllabus Focus Selector — controls which tracks are visible across the app
export const SYLLABUS_TRACKS = [
  { id: 'h2math', label: 'H2 Mathematics (9758)', short: 'H2 Math', group: 'A-Level' },
  { id: 'h2fm', label: 'H2 Further Mathematics (9649)', short: 'H2 FM', group: 'A-Level' },
  { id: 'h3math', label: 'H3 Mathematics (9820)', short: 'H3 Math', group: 'A-Level' },
  { id: 'physics', label: 'H2 Physics (9478)', short: 'H2 Physics', group: 'A-Level' },
  { id: 'olympiad', label: 'Olympiad (SMO / IMO)', short: 'Olympiad', group: 'Extension' },
  { id: 'math', label: 'NUS Mathematics', short: 'NUS Math', group: 'University' },
  { id: 'finance', label: 'NUS Quantitative Finance', short: 'NUS QF', group: 'University' },
  { id: 'computing', label: 'NUS Computing & Numerical', short: 'Computing', group: 'University' }
];

export const ALL_SYLLABUS_IDS = SYLLABUS_TRACKS.map((t) => t.id);

export const SYLLABUS_PRESETS = [
  { id: 'h2-fm', label: 'H2 Math + FM', ids: ['h2math', 'h2fm'] },
  { id: 'alevel-math', label: 'A-Level Math (H2 + FM + H3)', ids: ['h2math', 'h2fm', 'h3math'] },
  { id: 'alevel-all', label: 'All A-Levels (+ Physics)', ids: ['h2math', 'h2fm', 'h3math', 'physics'] },
  { id: 'all', label: 'Show All Tracks', ids: ALL_SYLLABUS_IDS }
];

const VALID_SET = new Set(ALL_SYLLABUS_IDS);

export function sanitizeEnabledSyllabuses(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return ALL_SYLLABUS_IDS.slice();
  const clean = [...new Set(raw.filter((id) => VALID_SET.has(id)))];
  return clean.length > 0 ? clean : ALL_SYLLABUS_IDS.slice();
}

export function getEnabledSyllabusSet(state) {
  const arr = state?.enabledSyllabuses;
  if (!Array.isArray(arr) || arr.length === 0) return new Set(ALL_SYLLABUS_IDS);
  return new Set(arr.filter((id) => VALID_SET.has(id)));
}

export function isPillarEnabled(state, pillar) {
  const set = getEnabledSyllabusSet(state);
  if (set.size === 0) return true;
  if (pillar === 'nus') {
    return set.has('math') || set.has('finance') || set.has('computing');
  }
  return set.has(pillar);
}
