"use client";

import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'simple';
  showTotal?: boolean;
  totalItems?: number;
  itemsPerPage?: number;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  size = 'md',
  variant = 'default',
  showTotal = false,
  totalItems,
  itemsPerPage,
  className = ''
}: PaginationProps) {
  const range = (start: number, end: number) => {
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const getPageNumbers = () => {
    const totalNumbers = siblingCount * 2 + 3; // siblings + current + first + last
    const totalBlocks = totalNumbers + 2; // +2 for dots blocks

    if (totalPages <= totalBlocks) {
      return range(1, totalPages);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      return [...range(1, leftItemCount), -1, totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      return [1, -2, ...range(totalPages - rightItemCount + 1, totalPages)];
    }

    return [
      1,
      -2,
      ...range(leftSiblingIndex, rightSiblingIndex),
      -1,
      totalPages
    ];
  };

  const pages = variant === 'simple' ? [] : getPageNumbers();

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const renderPageInfo = () => {
    if (!showTotal || !totalItems) return null;

    const start = (currentPage - 1) * (itemsPerPage || 0) + 1;
    const end = Math.min(currentPage * (itemsPerPage || 0), totalItems);

    return (
      <div className="pagination-info">
        {`${start}-${end} of ${totalItems} items`}
      </div>
    );
  };

  return (
    <div className={`pagination pagination-${size} ${className}`}>
      {renderPageInfo()}
      <div className="pagination-controls">
        <button
          className="pagination-button"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          ←
        </button>

        {variant === 'default' && (
          <div className="pagination-pages">
            {pages.map((page, index) => {
              if (page < 0) {
                return (
                  <span key={index} className="pagination-ellipsis">
                    …
                  </span>
                );
              }

              return (
                <button
                  key={index}
                  className={`pagination-button ${
                    page === currentPage ? 'pagination-button-active' : ''
                  }`}
                  onClick={() => handlePageChange(page)}
                  aria-current={page === currentPage ? 'page' : undefined}
                >
                  {page}
                </button>
              );
            })}
          </div>
        )}

        {variant === 'simple' && (
          <span className="pagination-simple-info">
            Page {currentPage} of {totalPages}
          </span>
        )}

        <button
          className="pagination-button"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          →
        </button>
      </div>
    </div>
  );
}

// Mini Pagination component for compact spaces
interface MiniPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  size?: 'sm' | 'md';
  className?: string;
}

export function MiniPagination({
  currentPage,
  totalPages,
  onPageChange,
  size = 'sm',
  className = ''
}: MiniPaginationProps) {
  return (
    <div className={`mini-pagination mini-pagination-${size} ${className}`}>
      <button
        className="mini-pagination-button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ←
      </button>
      <span className="mini-pagination-info">
        {currentPage}/{totalPages}
      </span>
      <button
        className="mini-pagination-button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        →
      </button>
    </div>
  );
}
