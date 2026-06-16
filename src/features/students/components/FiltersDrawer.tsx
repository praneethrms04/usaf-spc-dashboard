import { useEffect, useRef } from 'react';
import type { FilterState } from '../types';
import { FILTER_OPTIONS, PIPELINE_STATS, FLAG_STATS } from '../data';
import { CloseIcon, SlidersIcon, RefreshIcon, PauseIcon } from '@/components/icons';
import { Select } from '@/components/ui';
import StatCard from './StatCard';
import FlagRow from './FlagRow';
import './FiltersDrawer.css';

// Order and labels of the dropdown filters, matching the design's two-column grid.
const DROPDOWNS: { key: keyof FilterState; label: string; options: string[] }[] = [
  { key: 'calendarYear', label: 'Calendar Year', options: FILTER_OPTIONS.calendarYear },
  { key: 'rnltdMonth', label: 'RNLTD Month', options: FILTER_OPTIONS.rnltdMonth },
  { key: 'branch', label: 'Branch', options: FILTER_OPTIONS.branch },
  { key: 'trs', label: 'TRS', options: FILTER_OPTIONS.trs },
  { key: 'mtl', label: 'MTL', options: FILTER_OPTIONS.mtl },
  { key: 'rank', label: 'Rank', options: FILTER_OPTIONS.rank },
  { key: 'afsc', label: 'AFSC', options: FILTER_OPTIONS.afsc },
  { key: 'gainingLocation', label: 'Gaining Location', options: FILTER_OPTIONS.gainingLocation },
  { key: 'gainingPascode', label: 'Gaining PASCODE', options: FILTER_OPTIONS.gainingPascode },
  { key: 'ppc', label: 'PPC', options: FILTER_OPTIONS.ppc },
  { key: 'rnltd', label: 'RNLTD', options: FILTER_OPTIONS.rnltd },
];

interface FiltersDrawerProps {
  open: boolean;
  filters: FilterState;
  totalStudents: number;
  onChange: (key: keyof FilterState, value: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

const FiltersDrawer = ({
  open,
  filters,
  totalStudents,
  onChange,
  onClearAll,
  onClose,
}: FiltersDrawerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Drive the native <dialog> from the `open` prop. showModal() gives us a real
  // modal for free: focus trap, inert background, Esc-to-close, and ::backdrop.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="filters-drawer"
      aria-label="Filters"
      onClose={onClose}
      onClick={(e) => {
        // A click landing on the dialog element itself is a ::backdrop click.
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="drawer-inner">
        <div className="drawer-head">
          <div className="drawer-title">
            <span className="drawer-title-icon">
              <SlidersIcon size={18} />
            </span>
            <h2>Filters</h2>
          </div>
          <div className="drawer-head-actions">
            <button type="button" className="clear-all" onClick={onClearAll}>
              <RefreshIcon size={14} />
              Clear All
            </button>
            <button type="button" className="drawer-close" onClick={onClose} aria-label="Close filters">
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <div className="filter-grid">
            {DROPDOWNS.map(({ key, label, options }) => (
              <Select
                key={key}
                label={label}
                options={options}
                value={filters[key]}
                onChange={(value) => onChange(key, value)}
              />
            ))}
          </div>

          <div className="total-banner">
            <span>TOTAL STUDENTS</span>
            <strong>{totalStudents.toLocaleString()}</strong>
          </div>

          <div className="stat-grid">
            {PIPELINE_STATS.map((stat) => (
              <StatCard key={stat.label} label={stat.label} count={stat.count} tone={stat.tone} />
            ))}
          </div>

          <div className="flag-list">
            {FLAG_STATS.map((stat) => (
              <FlagRow
                key={stat.label}
                label={stat.label}
                count={stat.count}
                tone={stat.tone}
                icon={stat.label === 'Admin Hold' ? <PauseIcon size={14} className="flag-icon" /> : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default FiltersDrawer;
