import { monthOf } from "../data";
import type { ColumnDef, FilterState, SortState, Student } from "../types";

export const EMPTY_FILTERS: FilterState = {
  calendarYear: "",
  rnltdMonth: "",
  branch: "",
  trs: "",
  mtl: "",
  rank: "",
  afsc: "",
  gainingLocation: "",
  gainingPascode: "",
  ppc: "",
  rnltd: "",
  status: "",
};

// ---- Filtering ----

// Does a student satisfy every active dropdown filter?
const matchesFilters = (s: Student, f: FilterState): boolean => {
  if (f.trs && s.trs !== f.trs) return false;
  if (f.rank && s.rank !== f.rank) return false;
  if (f.afsc && s.afsc !== f.afsc) return false;
  if (f.gainingLocation && s.gainingLocation !== f.gainingLocation)
    return false;
  if (f.gainingPascode && s.gainingPascode !== f.gainingPascode) return false;
  if (f.rnltd && s.rnltd !== f.rnltd) return false;
  if (f.status && s.status !== f.status) return false;
  if (f.rnltdMonth && monthOf(s.rnltd) !== f.rnltdMonth) return false;
  if (f.calendarYear && !s.rnltd.endsWith(f.calendarYear)) return false;
  return true;
};

// Does a student match the free-text search query (already lower-cased)?
const matchesSearch = (s: Student, query: string): boolean => {
  if (!query) return true;
  const haystack =
    `${s.studentId} ${s.firstName} ${s.lastName} ${s.trs} ${s.rank} ${s.afsc} ${s.gainingLocation} ${s.gainingPascode} ${s.status}`.toLowerCase();
  return haystack.includes(query);
};

export const filterStudents = (
  students: Student[],
  filters: FilterState,
  search: string,
): Student[] => {
  const query = search.trim().toLowerCase();
  return students.filter(
    (s) => matchesFilters(s, filters) && matchesSearch(s, query),
  );
};

// ---- Sorting ----

// The comparable value a column sorts by (dates collapse to a sortable number).
const sortValue = (s: Student, key: ColumnDef["key"]): string | number => {
  if (key === "name") return `${s.lastName}, ${s.firstName}`.toLowerCase();
  if (key === "studentId") return Number(s.studentId);
  if (key === "gradDate" || key === "rnltd") {
    const [m, d, y] = s[key].split("/").map(Number);
    return y * 10000 + m * 100 + d;
  }
  return String(s[key]).toLowerCase();
};

export const sortStudents = (
  students: Student[],
  sort: SortState,
): Student[] => {
  const dir = sort.direction === "asc" ? 1 : -1;
  return [...students].sort((a, b) => {
    const av = sortValue(a, sort.key);
    const bv = sortValue(b, sort.key);
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
};
