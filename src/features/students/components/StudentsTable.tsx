import type { ColumnDef, SortState, Student } from '../types';
import { CaretRightIcon } from '@/components/icons';
import StatusPill from './StatusPill';
import './StudentsTable.css';

export const COLUMNS: ColumnDef[] = [
  { key: 'studentId', label: 'Student ID', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'trs', label: 'TRS', sortable: true },
  { key: 'rank', label: 'Rank', sortable: true },
  { key: 'afsc', label: 'AFSC', sortable: true },
  { key: 'gradDate', label: 'Grad Date', sortable: true },
  { key: 'gainingLocation', label: 'Gaining Location', sortable: true },
  { key: 'gainingPascode', label: 'Gaining PASCODE', sortable: true },
  { key: 'rnltd', label: 'RNLTD', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
];

interface SortArrowsProps {
  active: boolean;
  direction: SortState['direction'];
}

// Up/down chevrons; the active sort direction is highlighted.
const SortArrows = ({ active, direction }: SortArrowsProps) => {
  return (
    <span className="sort-arrows" aria-hidden="true">
      <span className={active && direction === 'asc' ? 'on' : ''}>▲</span>
      <span className={active && direction === 'desc' ? 'on' : ''}>▼</span>
    </span>
  );
};

interface StudentsTableProps {
  rows: Student[];
  sort: SortState;
  onSort: (key: ColumnDef['key']) => void;
  selectedIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAllOnPage: () => void;
  allOnPageSelected: boolean;
  someOnPageSelected: boolean;
}

const StudentsTable = ({
  rows,
  sort,
  onSort,
  selectedIds,
  onToggleRow,
  onToggleAllOnPage,
  allOnPageSelected,
  someOnPageSelected,
}: StudentsTableProps) => {
  return (
    <div className="table-scroll">
      <table className="students-table">
        <thead>
          <tr>
            <th className="col-check">
              <input
                type="checkbox"
                checked={allOnPageSelected}
                ref={(el) => {
                  if (el) el.indeterminate = !allOnPageSelected && someOnPageSelected;
                }}
                onChange={onToggleAllOnPage}
                aria-label="Select all rows on this page"
              />
            </th>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={col.sortable ? 'sortable' : ''}
                onClick={col.sortable ? () => onSort(col.key) : undefined}
              >
                <span className="th-inner">
                  {col.label}
                  {col.sortable && (
                    <SortArrows active={sort.key === col.key} direction={sort.direction} />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length + 1} className="empty-row">
                No students match the current filters.
              </td>
            </tr>
          ) : (
            rows.map((s) => {
              const checked = selectedIds.has(s.studentId);
              return (
                <tr key={s.studentId} className={checked ? 'is-selected' : ''}>
                  <td className="col-check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleRow(s.studentId)}
                      aria-label={`Select ${s.firstName} ${s.lastName}`}
                    />
                  </td>
                  <td>
                    <a className="student-id" href="#student">
                      <CaretRightIcon size={11} className="student-id-caret" />
                      {s.studentId}
                    </a>
                  </td>
                  <td className="cell-name">
                    {s.lastName}, {s.firstName}
                  </td>
                  <td>{s.trs}</td>
                  <td>{s.rank}</td>
                  <td>{s.afsc}</td>
                  <td>{s.gradDate}</td>
                  <td>{s.gainingLocation}</td>
                  <td>{s.gainingPascode}</td>
                  <td>{s.rnltd}</td>
                  <td>
                    <StatusPill status={s.status} />
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentsTable;
