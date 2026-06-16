// Public API of the students feature. The route-level page (in src/pages)
// composes these building blocks; consumers import from here, not from deep
// paths inside the feature.
export { StudentsTable, COLUMNS, FiltersDrawer } from "./components";
export { STUDENTS } from "./data";
export { EMPTY_FILTERS, filterStudents, sortStudents } from "./lib/queries";
export type {
  Student,
  StudentStatus,
  FilterState,
  SortState,
  ColumnDef,
} from "./types";
