import { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, Loader2 } from 'lucide-react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

const DataTable = <T,>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) => {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: 'ascending' | 'descending' | null;
  }>({ key: null, direction: null });

  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return data;
    const sortableColumn = columns.find((col) => col.key === sortConfig.key);
    if (!sortableColumn || !sortableColumn.sortable) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];
      if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig, columns]);

  const handleRowSelect = (row: T) => {
    if (!selectable) return;
    let newSelectedRows: T[];
    if (selectedRows.includes(row)) {
      newSelectedRows = selectedRows.filter((r) => r !== row);
    } else {
      newSelectedRows = [...selectedRows, row];
    }
    setSelectedRows(newSelectedRows);
    if (onRowSelect) {
      onRowSelect(newSelectedRows);
    }
  };

  const handleSort = (key: keyof T, sortable?: boolean) => {
    if (!sortable) return;
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === 'ascending' ? 'descending' : 'ascending',
    }));
  };

  return (
    <div className="w-full max-w-4xl overflow-x-auto">
      <table className="min-w-full border-collapse bg-white dark:bg-gray-800 rounded-lg shadow-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            {selectable && (
              <th className="px-4 py-2 text-left">
                <span className="sr-only">Select</span>
              </th>
            )}
            {columns.map((column) => (
              <th
                key={column.key}
                className={`px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300 ${
                  column.sortable ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700' : ''
                }`}
                onClick={() => handleSort(column.dataIndex, column.sortable)}
                aria-sort={
                  sortConfig.key === column.dataIndex && sortConfig.direction
                    ? sortConfig.direction
                    : 'none'
                }
              >
                <div className="flex items-center gap-2">
                  {column.title}
                  {column.sortable && sortConfig.key === column.dataIndex && (
                    sortConfig.direction === 'ascending' ? (
                      <ArrowUp size={16} />
                    ) : (
                      <ArrowDown size={16} />
                    )
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={selectable ? columns.length + 1 : columns.length}
                className="text-center py-4"
              >
                <div
                  className="flex justify-center items-center gap-2 text-gray-500 dark:text-gray-400"
                  role="status"
                  aria-label="Loading"
                >
                  <Loader2 className="animate-spin" size={24} />
                  <span>Loading...</span>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={selectable ? columns.length + 1 : columns.length}
                className="text-center py-4 text-gray-500 dark:text-gray-400"
              >
                No data available
              </td>
            </tr>
          ) : (
            sortedData.map((row, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 dark:border-gray-700 ${
                  selectedRows.includes(row)
                    ? 'bg-blue-50 dark:bg-blue-900/20'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row)}
                      onChange={() => handleRowSelect(row)}
                      aria-label={`Select row ${index + 1}`}
                      className="h-4 w-4 text-blue-600 dark:text-blue-400"
                    />
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-2 text-sm text-gray-900 dark:text-gray-100"
                  >
                    {String(row[column.dataIndex])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;