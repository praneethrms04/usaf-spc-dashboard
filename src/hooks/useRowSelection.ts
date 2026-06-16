import { useState } from "react";

interface RowSelection {
  selectedIds: Set<string>;
  selectedCount: number;
  isSelected: (id: string) => boolean;
  /** Toggle a single row in/out of the selection. */
  toggle: (id: string) => void;
  /** Select all visible rows, or clear them if all are already selected. */
  toggleVisible: () => void;
  /** True when every visible row is selected. */
  allVisibleSelected: boolean;
  /** True when at least one visible row is selected. */
  someVisibleSelected: boolean;
  clear: () => void;
}

/**
 * Tracks a set of selected row ids. `visibleIds` (typically the current page)
 * drives the "select all" header checkbox and its indeterminate state.
 */
export const useRowSelection = (visibleIds: string[]): RowSelection => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));
  const someVisibleSelected = visibleIds.some((id) => selectedIds.has(id));

  const toggle = (id: string) =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleVisible = () =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) visibleIds.forEach((id) => next.delete(id));
      else visibleIds.forEach((id) => next.add(id));
      return next;
    });

  return {
    selectedIds,
    selectedCount: selectedIds.size,
    isSelected: (id) => selectedIds.has(id),
    toggle,
    toggleVisible,
    allVisibleSelected,
    someVisibleSelected,
    clear: () => setSelectedIds(new Set()),
  };
};
