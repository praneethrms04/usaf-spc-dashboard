import { memo } from 'react';
import type { StudentStatus } from '../types';
import './StatusPill.css';

// Maps each status to a tone class. The pill colors mirror the source design.
const TONE: Record<StudentStatus, string> = {
  'Out-Processing Initiated': 'pink',
  'Pending Assignment': 'amber',
  'Waiting for Short Sheet QC': 'blue',
  'Short Sheet QC Completed': 'purple',
};

const StatusPill = ({ status }: { status: StudentStatus }) => {
  return <span className={`status-pill tone-${TONE[status]}`}>{status}</span>;
};

export default memo(StatusPill);
