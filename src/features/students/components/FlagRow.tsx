import { memo, type ReactNode } from 'react';
import type { StatTone } from '../data';
import './FlagRow.css';

interface FlagRowProps {
  label: string;
  count: number;
  tone: StatTone;
  /** Optional leading icon (e.g. a pause glyph for "Admin Hold"). */
  icon?: ReactNode;
}

// A full-width flagged-action row: label on the left, tone-colored count chip
// on the right, with a matching colored left border (via the tone-* class).
const FlagRow = ({ label, count, tone, icon }: FlagRowProps) => {
  return (
    <div className={`flag-row tone-${tone}`}>
      <span className="flag-label">
        {icon}
        {label}
      </span>
      <span className="flag-count">{count}</span>
    </div>
  );
};

export default memo(FlagRow);
