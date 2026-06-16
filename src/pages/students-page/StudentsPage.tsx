import { useMemo, useState } from "react";
import {
  StudentsIcon,
  SearchIcon,
  SlidersIcon,
  SheetIcon,
  ExportIcon,
  ExpandIcon,
  ChevronDownIcon,
  CloseIcon,
} from "@/components/icons";
import { Button, IconButton } from "@/components/ui";
import { useDebouncedValue, usePagination, useRowSelection } from "@/hooks";
import { downloadCsv } from "@/lib";
import {
  StudentsTable,
  COLUMNS,
  FiltersDrawer,
  STUDENTS,
  EMPTY_FILTERS,
  filterStudents,
  sortStudents,
} from "@/features/students";
import type { ColumnDef, FilterState, SortState } from "@/features/students";
import "./StudentsPage.css";

const PAGE_SIZE = 25;

const StudentsPage = () => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 250);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortState>({
    key: "studentId",
    direction: "asc",
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Derive the visible rows: filter -> sort -> paginate.
  const filtered = useMemo(
    () => filterStudents(STUDENTS, filters, debouncedSearch),
    [filters, debouncedSearch],
  );
  const sorted = useMemo(() => sortStudents(filtered, sort), [filtered, sort]);

  const pagination = usePagination(sorted, PAGE_SIZE);
  const selection = useRowSelection(
    pagination.pageRows.map((s) => s.studentId),
  );

  // Number of active dropdown filters — drives the badge + Clear button.
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const handleSort = (key: ColumnDef["key"]) => {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );
  };

  const onSearchChange = (value: string) => {
    setSearch(value);
    pagination.reset();
  };

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    pagination.reset();
  };

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setSearch("");
    pagination.reset();
  };

  // Export the current results (or only the selected rows, if any) to CSV.
  const exportCsv = () => {
    const source = selection.selectedCount
      ? sorted.filter((s) => selection.selectedIds.has(s.studentId))
      : sorted;
    const headers = COLUMNS.map((c) => c.label);
    const rows = source.map((s) => [
      s.studentId,
      `${s.lastName}, ${s.firstName}`,
      s.trs,
      s.rank,
      s.afsc,
      s.gradDate,
      s.gainingLocation,
      s.gainingPascode,
      s.rnltd,
      s.status,
    ]);
    downloadCsv("active-students.csv", headers, rows);
  };

  const generateShortSheet = () => {
    alert(
      selection.selectedCount
        ? `Generating short sheet for ${selection.selectedCount} selected student(s).`
        : "Select one or more students to generate a short sheet.",
    );
  };

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">
          <StudentsIcon size={20} />
          Students
        </h1>

        <div className="page-tools">
          <div className="search-box">
            <SearchIcon size={16} className="search-icon" />
            <input
              type="search"
              placeholder="Search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <div className="filter-control">
            <IconButton
              active={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              aria-label={
                activeFilterCount > 0
                  ? `Open filters (${activeFilterCount} applied)`
                  : "Open filters"
              }
            >
              <SlidersIcon size={18} />
            </IconButton>
            {activeFilterCount > 0 && (
              <button
                type="button"
                className="filter-clear"
                onClick={clearAll}
                title="Clear filters"
                aria-label="Clear filters"
              >
                <CloseIcon size={11} />
              </button>
            )}
          </div>
        </div>
      </header>

      <section className="panel">
        <div className="panel-toolbar">
          <div className="tabs">
            <button type="button" className="tab is-active">
              Active Students ({STUDENTS.length.toLocaleString()})
            </button>
          </div>

          <div className="toolbar-right">
            <Button variant="teal" onClick={generateShortSheet}>
              <SheetIcon size={16} />
              Generate Short Sheet
            </Button>
            <Button variant="green" onClick={exportCsv}>
              <ExportIcon size={16} />
              Export to CSV
            </Button>
            <IconButton variant="ghost" aria-label="Expand">
              <ExpandIcon size={18} />
            </IconButton>
          </div>
        </div>

        <StudentsTable
          rows={pagination.pageRows}
          sort={sort}
          onSort={handleSort}
          selectedIds={selection.selectedIds}
          onToggleRow={selection.toggle}
          onToggleAllOnPage={selection.toggleVisible}
          allOnPageSelected={selection.allVisibleSelected}
          someOnPageSelected={selection.someVisibleSelected}
        />

        <div className="panel-footer">
          <span className="footer-info">
            {selection.selectedCount > 0 && (
              <strong>{selection.selectedCount} selected · </strong>
            )}
            Showing {pagination.rangeStart.toLocaleString()}–
            {pagination.rangeEnd.toLocaleString()} of{" "}
            {sorted.length.toLocaleString()}
          </span>
          <div className="pager">
            <button
              type="button"
              className="pager-btn"
              disabled={pagination.page <= 1}
              onClick={pagination.prev}
            >
              <ChevronDownIcon size={16} className="rot-90" />
              Prev
            </button>
            <span className="pager-page">
              Page {pagination.page} of {pagination.pageCount.toLocaleString()}
            </span>
            <button
              type="button"
              className="pager-btn"
              disabled={pagination.page >= pagination.pageCount}
              onClick={pagination.next}
            >
              Next
              <ChevronDownIcon size={16} className="rot-270" />
            </button>
          </div>
        </div>
      </section>

      <FiltersDrawer
        open={drawerOpen}
        filters={filters}
        totalStudents={sorted.length}
        onChange={updateFilter}
        onClearAll={clearAll}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
};

export default StudentsPage;
