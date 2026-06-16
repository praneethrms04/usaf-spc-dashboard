import { STUDENT_STATUSES, type Student, type StudentStatus } from '../types';

// A tiny seeded PRNG (mulberry32) so the generated data set is identical on
// every reload — important for a demo so sorting/filtering behaves predictably.
const mulberry32 = (seed: number): (() => number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const FIRST_NAMES = [
  'Colton', 'Tatiana', 'Roger', 'Emery', 'Miracle', 'Randy', 'Wilson', 'Paityn',
  'Craig', 'Abram', 'Skylar', 'Ann', 'Makenna', 'Carla', 'Talan', 'Tiana',
  'Alena', 'Jaxson', 'Rayna', 'Gustavo', 'Dulce', 'Marcus', 'Lena', 'Devon',
  'Priya', 'Hassan', 'Brielle', 'Owen', 'Camila', 'Nolan',
];

const LAST_NAMES = [
  'Kruep', 'Bator', 'George', 'Torff', 'Philips', 'Levin', 'Lubin', 'Septimus',
  'Korsgaard', 'Donin', 'Calzoni', 'Bergson', 'Schleifer', 'Westervelt',
  'Culhane', 'Curtis', 'Siphron', 'Vaccaro', 'Holland', 'Marsh', 'Okafor',
  'Nguyen', 'Delgado', 'Stein', 'Whitfield',
];

export const TRS_OPTIONS = ['333 TRS', '336 TRS', '338 TRS'];
export const RANK_OPTIONS = ['AB', 'Amn', 'A1C', 'SP4'];
export const AFSC_OPTIONS = ['1B431', '1C131', '1C5X1', '1C731'];

// Each gaining location maps to a fixed PASCODE, matching the source design.
const LOCATIONS: { location: string; pascode: string }[] = [
  { location: 'JB ANDREWS AFB', pascode: 'AU06F4Q7' },
  { location: 'Eglin AFB', pascode: 'KF6TFLG9' },
  { location: 'Altus AFB', pascode: 'AU6FF6VF' },
];

export const LOCATION_OPTIONS = LOCATIONS.map((l) => l.location);
export const PASCODE_OPTIONS = LOCATIONS.map((l) => l.pascode);

const RNLTD_DATES = [
  '01/29/2026', '02/05/2026', '02/10/2026', '02/11/2026', '02/15/2026',
  '02/18/2026', '02/20/2026', '02/21/2026', '02/25/2026',
];

const RNLTD_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June'];

const pick = <T>(rng: () => number, arr: T[]): T => {
  return arr[Math.floor(rng() * arr.length)];
};

export const TOTAL_STUDENTS = 7000;

// Build the full active-students data set once at module load.
export const STUDENTS: Student[] = (() => {
  const rng = mulberry32(20260615);
  const list: Student[] = [];
  for (let i = 0; i < TOTAL_STUDENTS; i++) {
    const loc = pick(rng, LOCATIONS);
    list.push({
      studentId: String(1002345678 + i),
      firstName: pick(rng, FIRST_NAMES),
      lastName: pick(rng, LAST_NAMES),
      trs: pick(rng, TRS_OPTIONS),
      rank: pick(rng, RANK_OPTIONS),
      afsc: pick(rng, AFSC_OPTIONS),
      gradDate: '01/29/2026',
      gainingLocation: loc.location,
      gainingPascode: loc.pascode,
      rnltd: pick(rng, RNLTD_DATES),
      status: pick(rng, STUDENT_STATUSES as readonly StudentStatus[] as StudentStatus[]),
    });
  }
  return list;
})();

// Month name -> two-digit number, used to filter by RNLTD month.
export const monthOf = (dateMMDDYYYY: string): string => {
  const mm = Number(dateMMDDYYYY.slice(0, 2));
  return RNLTD_MONTHS[mm - 1] ?? '';
};

export const FILTER_OPTIONS = {
  calendarYear: ['2024', '2025', '2026'],
  rnltdMonth: RNLTD_MONTHS,
  branch: ['Active Duty', 'Reserve', 'Guard'],
  trs: TRS_OPTIONS,
  mtl: ['MTL-1', 'MTL-2', 'MTL-3'],
  rank: RANK_OPTIONS,
  afsc: AFSC_OPTIONS,
  gainingLocation: LOCATION_OPTIONS,
  gainingPascode: PASCODE_OPTIONS,
  ppc: ['PPC-A', 'PPC-B', 'PPC-C'],
  rnltd: RNLTD_DATES,
  status: [...STUDENT_STATUSES],
};
