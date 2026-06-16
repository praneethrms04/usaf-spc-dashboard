// Summary figures shown in the filters drawer. These are static dashboard
// metrics in the source design (they don't recompute from the table rows).

export type StatTone =
  | 'blue'
  | 'amber'
  | 'purple'
  | 'pink'
  | 'green'
  | 'teal'
  | 'red'
  | 'orange';

export interface StatCard {
  label: string;
  count: number;
  tone: StatTone;
}

// The grid of pipeline-stage cards under the "Total Students" banner.
export const PIPELINE_STATS: StatCard[] = [
  { label: 'In-Processing Completed', count: 500, tone: 'blue' },
  { label: 'Pending Assignment', count: 600, tone: 'amber' },
  { label: 'Pending Short Sheet', count: 300, tone: 'teal' },
  { label: 'Waiting for Short Sheet QC', count: 200, tone: 'purple' },
  { label: 'Short Sheet QC Completed', count: 400, tone: 'purple' },
  { label: 'Out-Processing Initiated', count: 820, tone: 'pink' },
  { label: 'Pending Out-Processing Docs', count: 220, tone: 'purple' },
  { label: 'Waiting for Out-Processing QC', count: 690, tone: 'teal' },
  { label: 'Ready for PCS Orders', count: 780, tone: 'green' },
  { label: 'PCS Orders Pending Approval', count: 600, tone: 'blue' },
  { label: 'PCS Orders Pending Authentication', count: 270, tone: 'amber' },
  { label: 'Pending Out-Processing Actions Requiring Orders', count: 925, tone: 'orange' },
  { label: 'Pending Final Out-Processing', count: 470, tone: 'blue' },
];

// The full-width flagged-action rows at the bottom of the drawer.
export const FLAG_STATS: StatCard[] = [
  { label: 'Assignment Diversion Pending', count: 10, tone: 'red' },
  { label: 'Pending Action', count: 23, tone: 'red' },
  { label: 'Pending Student Sign', count: 23, tone: 'blue' },
  { label: 'Admin Hold', count: 11, tone: 'green' },
  { label: 'CWAIP', count: 10, tone: 'orange' },
  { label: 'MyVector Dependent Medical Clearance', count: 11, tone: 'red' },
  { label: 'Polygraph', count: 15, tone: 'amber' },
  { label: 'PRP', count: 16, tone: 'blue' },
  { label: 'Projected PASCODE Changed', count: 13, tone: 'purple' },
  { label: 'Reclass', count: 14, tone: 'red' },
];
