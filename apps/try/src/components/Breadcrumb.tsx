"use client";

import React from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
  className?: string;
}

export function Breadcrumb({
  items,
  separator = '/',
  maxItems,
  className = ''
}: BreadcrumbProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(true);
  const shouldCollapse = maxItems && items.length > maxItems;

  const renderItems = () => {
    if (!shouldCollapse || !isCollapsed) {
      return items;
    }

    const start = items.slice(0, Math.ceil(maxItems / 2));
    const end = items.slice(-Math.floor(maxItems / 2));

    return [
      ...start,
      { label: '...', href: undefined },
      ...end
    ];
  };

  const displayItems = renderItems();

  return (
    <nav
      className={`breadcrumb ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="breadcrumb-list">
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isCollapsedItem = item.label === '...';

          return (
            <li
              key={index}
              className={`breadcrumb-item ${isLast ? 'breadcrumb-item-active' : ''}`}
            >
              {isCollapsedItem ? (
                <button
                  className="breadcrumb-collapse-trigger"
                  onClick={() => setIsCollapsed(false)}
                  aria-label="Show all breadcrumbs"
                >
                  ...
                </button>
              ) : item.href ? (
                <Link href={item.href} className="breadcrumb-link">
                  {item.icon && (
                    <span className="breadcrumb-icon">{item.icon}</span>
                  )}
                  {item.label}
                </Link>
              ) : (
                <span className="breadcrumb-text">
                  {item.icon && (
                    <span className="breadcrumb-icon">{item.icon}</span>
                  )}
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="breadcrumb-separator" aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
