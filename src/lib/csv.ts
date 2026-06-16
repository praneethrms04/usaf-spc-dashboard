type CsvValue = string | number;

// Quote a value and escape embedded quotes, per RFC 4180.
const escapeCell = (value: CsvValue): string =>
  `"${String(value).replace(/"/g, '""')}"`;

/**
 * Build a CSV from headers + rows and trigger a browser download.
 *   downloadCsv("students.csv", ["ID", "Name"], [[1, "Ada"]])
 */
export const downloadCsv = (
  filename: string,
  headers: string[],
  rows: CsvValue[][],
): void => {
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCell).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
