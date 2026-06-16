// Domain types for the Digital Student Processing dashboard.

// The set of processing statuses shown as colored pills in the table and as
// stat cards in the filters drawer. Keeping them as a const tuple lets us
// derive both a union type and an iterable list.

export const STUDENT_STATUSES = [
  'Out-Processing Initiated',
  'Pending Assignment',
  'Waiting for Short Sheet QC',
  'Short Sheet QC Completed',
] as const;

export type StudentStatus = (typeof STUDENT_STATUSES)[number];

export interface Student {
  studentId: string;
  firstName: string;
  lastName: string;
  trs: string;
  rank: string;
  afsc: string;
  gradDate: string; // MM/DD/YYYY
  gainingLocation: string;
  gainingPascode: string;
  rnltd: string; // MM/DD/YYYY
  status: StudentStatus;
}

// Columns are described by data so the table header and sorting logic stay
// in sync without duplicating field names.
export interface ColumnDef {
  key: keyof Student | 'name';
  label: string;
  sortable: boolean;
}

export type SortDirection = 'asc' | 'desc';

export interface SortState {
  key: ColumnDef['key'];
  direction: SortDirection;
}

// Active filter selections. Each dropdown narrows the visible student list.
export interface FilterState {
  calendarYear: string;
  rnltdMonth: string;
  branch: string;
  trs: string;
  mtl: string;
  rank: string;
  afsc: string;
  gainingLocation: string;
  gainingPascode: string;
  ppc: string;
  rnltd: string;
  status: string;
}
