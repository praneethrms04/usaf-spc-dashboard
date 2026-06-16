import { useMemo, useState } from "react";

interface Pagination<T> {
  /** Current page, clamped to a valid range. */
  page: number;
  pageCount: number;
  /** Items belonging to the current page. */
  pageRows: T[];
  /** 1-based index of the first row shown (0 when empty). */
  rangeStart: number;
  /** 1-based index of the last row shown. */
  rangeEnd: number;
  next: () => void;
  prev: () => void;
  /** Jump back to the first page (e.g. after filters change). */
  reset: () => void;
}

/**
 * Client-side pagination over an in-memory array. The page is clamped so it
 * stays valid even when `items` shrinks (e.g. after filtering).
 */
export const usePagination = <T>(items: T[], pageSize: number): Pagination<T> => {
  const [page, setPage] = useState(1);

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, pageCount);

  const pageRows = useMemo(
    () => items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [items, currentPage, pageSize],
  );

  return {
    page: currentPage,
    pageCount,
    pageRows,
    rangeStart: items.length === 0 ? 0 : (currentPage - 1) * pageSize + 1,
    rangeEnd: Math.min(currentPage * pageSize, items.length),
    next: () => setPage(() => Math.min(pageCount, currentPage + 1)),
    prev: () => setPage(() => Math.max(1, currentPage - 1)),
    reset: () => setPage(1),
  };
};
