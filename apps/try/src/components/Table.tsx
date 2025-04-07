"use client";

import React, { useState } from 'react';

interface Column<T> {
  key: string;
  header: React.ReactNode;
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
  width?: string | number;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  className?: string;
  onRowClick?: (item: T) => void;
  sortable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  rowKey?: (item: T) => string;
  hoverable?: boolean;
  compact?: boolean;
  striped?: boolean;
  bordered?: boolean;
}

type SortDirection = 'asc' | 'desc' | null;

export function Table<T extends Record<string, any>>({
  data,
  columns,
  className = '',
  onRowClick,
  sortable = false,
  loading = false,
  emptyMessage = 'No data available',
  rowKey = (item: T) => item.id?.toString() || Math.random().toString(),
  hoverable = true,
  compact = false,
  striped = true,
  bordered = false
}: TableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: SortDirection;
  }>({ key: '', direction: null });

  const handleSort = (key: string) => {
    if (!sortable) return;

    let direction: SortDirection = 'asc';
    if (sortConfig.key === key) {
      if (sortConfig.direction === 'asc') direction = 'desc';
      else if (sortConfig.direction === 'desc') direction = null;
    }

    setSortConfig({ key, direction });
  };

  const getSortedData = () => {
    if (!sortConfig.direction) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue === bValue) return 0;
      
      const modifier = sortConfig.direction === 'asc' ? 1 : -1;
      
      return aValue > bValue ? modifier : -modifier;
    });
  };

  const sortedData = getSortedData();

  const getSortIcon = (key: string) => {
    if (!sortable) return null;
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const tableClasses = [
    'table',
    hoverable && 'table-hover',
    compact && 'table-compact',
    striped && 'table-striped',
    bordered && 'table-bordered',
    className
  ].filter(Boolean).join(' ');

  if (loading) {
    return (
      <div className="table-loading">
        <div className="loading-spinner" />
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className={tableClasses}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                style={{ width: column.width }}
                className={column.sortable && sortable ? 'sortable' : ''}
                onClick={() => column.sortable && sortable && handleSort(column.key)}
              >
                <div className="th-content">
                  {column.header}
                  {column.sortable && sortable && (
                    <span className="sort-icon">{getSortIcon(column.key)}</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty-message">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((item) => (
              <tr
                key={rowKey(item)}
                onClick={() => onRowClick?.(item)}
                className={onRowClick ? 'clickable' : ''}
              >
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render ? column.render(item) : item[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
