import { memo } from 'react';
import type { StatTone } from '../data';
import './StatCard.css';

interface StatCardProps {
  label: string;
  count: number;
  tone: StatTone;
}

// A single pipeline-stage card in the filters drawer: a big tone-colored count
// over its label, with a matching colored left border (via the tone-* class).
const StatCard = ({ label, count, tone }: StatCardProps) => {
  return (
    <div className={`stat-card tone-${tone}`}>
      <span className="stat-count">{count}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
};

// Static props (label/count/tone) → memo skips re-render when the drawer
// re-renders for an unrelated reason (e.g. a filter change).
export default memo(StatCard);
