"use client";

import React from 'react';

type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
type GridAlign = 'start' | 'center' | 'end' | 'stretch';
type GridJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

interface GridProps {
  children: React.ReactNode;
  cols?: GridCols | { [key: string]: GridCols };
  gap?: GridGap | { x?: GridGap; y?: GridGap };
  align?: GridAlign;
  justify?: GridJustify;
  autoFlow?: 'row' | 'column';
  className?: string;
}

interface GridItemProps {
  children: React.ReactNode;
  span?: number | { [key: string]: number };
  start?: number | { [key: string]: number };
  className?: string;
}

const gapMap = {
  none: '0',
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
};

export function Grid({
  children,
  cols = 12,
  gap = 'md',
  align = 'stretch',
  justify = 'start',
  autoFlow = 'row',
  className = '',
}: GridProps) {
  const getGapStyle = (gapValue: GridGap | { x?: GridGap; y?: GridGap }) => {
    if (typeof gapValue === 'string') {
      return { gap: gapMap[gapValue] };
    }
    return {
      columnGap: gapValue.x ? gapMap[gapValue.x] : undefined,
      rowGap: gapValue.y ? gapMap[gapValue.y] : undefined,
    };
  };

  const getGridTemplateColumns = (colValue: GridCols | { [key: string]: GridCols }) => {
    if (typeof colValue === 'number') {
      return `repeat(${colValue}, minmax(0, 1fr))`;
    }

    const breakpoints = {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    };

    return Object.entries(colValue)
      .sort(([a], [b]) => {
        const order = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];
        return order.indexOf(a) - order.indexOf(b);
      })
      .map(([breakpoint, cols]) => {
        if (breakpoint === 'base') {
          return `grid-template-columns: repeat(${cols}, minmax(0, 1fr));`;
        }
        return `@media (min-width: ${breakpoints[breakpoint]}) {
          grid-template-columns: repeat(${cols}, minmax(0, 1fr));
        }`;
      })
      .join('\n');
  };

  const gridStyle = {
    display: 'grid',
    gridAutoFlow: autoFlow,
    alignItems: align,
    justifyContent: justify,
    ...getGapStyle(gap),
    ...(typeof cols === 'number' ? { gridTemplateColumns: getGridTemplateColumns(cols) } : {}),
  };

  const dynamicStyles = typeof cols === 'object' ? `
    <style>
      .grid-dynamic {
        ${getGridTemplateColumns(cols)}
      }
    </style>
  ` : '';

  return (
    <>
      {dynamicStyles && <div dangerouslySetInnerHTML={{ __html: dynamicStyles }} />}
      <div
        className={`grid ${typeof cols === 'object' ? 'grid-dynamic' : ''} ${className}`}
        style={gridStyle}
      >
        {children}
      </div>
    </>
  );
}

export function GridItem({
  children,
  span = 1,
  start,
  className = '',
}: GridItemProps) {
  const getSpanStyle = (spanValue: number | { [key: string]: number }) => {
    if (typeof spanValue === 'number') {
      return { gridColumn: `span ${spanValue} / span ${spanValue}` };
    }

    const breakpoints = {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    };

    return Object.entries(spanValue)
      .sort(([a], [b]) => {
        const order = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];
        return order.indexOf(a) - order.indexOf(b);
      })
      .map(([breakpoint, span]) => {
        if (breakpoint === 'base') {
          return `grid-column: span ${span} / span ${span};`;
        }
        return `@media (min-width: ${breakpoints[breakpoint]}) {
          grid-column: span ${span} / span ${span};
        }`;
      })
      .join('\n');
  };

  const getStartStyle = (startValue: number | { [key: string]: number }) => {
    if (typeof startValue === 'number') {
      return { gridColumnStart: startValue };
    }

    const breakpoints = {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    };

    return Object.entries(startValue)
      .sort(([a], [b]) => {
        const order = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];
        return order.indexOf(a) - order.indexOf(b);
      })
      .map(([breakpoint, start]) => {
        if (breakpoint === 'base') {
          return `grid-column-start: ${start};`;
        }
        return `@media (min-width: ${breakpoints[breakpoint]}) {
          grid-column-start: ${start};
        }`;
      })
      .join('\n');
  };

  const itemStyle = {
    ...(typeof span === 'number' ? { gridColumn: `span ${span} / span ${span}` } : {}),
    ...(typeof start === 'number' ? { gridColumnStart: start } : {}),
  };

  const dynamicStyles = (typeof span === 'object' || typeof start === 'object') ? `
    <style>
      .grid-item-dynamic {
        ${typeof span === 'object' ? getSpanStyle(span) : ''}
        ${typeof start === 'object' ? getStartStyle(start) : ''}
      }
    </style>
  ` : '';

  return (
    <>
      {dynamicStyles && <div dangerouslySetInnerHTML={{ __html: dynamicStyles }} />}
      <div
        className={`grid-item ${
          typeof span === 'object' || typeof start === 'object' ? 'grid-item-dynamic' : ''
        } ${className}`}
        style={itemStyle}
      >
        {children}
      </div>
    </>
  );
}
