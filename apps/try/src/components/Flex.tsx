"use client";

import React from 'react';

type FlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';
type FlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse';
type FlexJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
type FlexAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
type FlexGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface FlexProps {
  children: React.ReactNode;
  direction?: FlexDirection | { [key: string]: FlexDirection };
  wrap?: FlexWrap;
  justify?: FlexJustify;
  align?: FlexAlign;
  gap?: FlexGap | { x?: FlexGap; y?: FlexGap };
  grow?: boolean;
  shrink?: boolean;
  className?: string;
}

interface FlexItemProps {
  children: React.ReactNode;
  grow?: boolean | number;
  shrink?: boolean | number;
  basis?: string;
  order?: number;
  align?: FlexAlign;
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

export function Flex({
  children,
  direction = 'row',
  wrap = 'nowrap',
  justify = 'start',
  align = 'stretch',
  gap = 'none',
  grow = false,
  shrink = true,
  className = '',
}: FlexProps) {
  const getDirectionStyle = (dirValue: FlexDirection | { [key: string]: FlexDirection }) => {
    if (typeof dirValue === 'string') {
      return { flexDirection: dirValue };
    }

    const breakpoints = {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    };

    return Object.entries(dirValue)
      .sort(([a], [b]) => {
        const order = ['base', 'sm', 'md', 'lg', 'xl', '2xl'];
        return order.indexOf(a) - order.indexOf(b);
      })
      .map(([breakpoint, dir]) => {
        if (breakpoint === 'base') {
          return `flex-direction: ${dir};`;
        }
        return `@media (min-width: ${breakpoints[breakpoint]}) {
          flex-direction: ${dir};
        }`;
      })
      .join('\n');
  };

  const getGapStyle = (gapValue: FlexGap | { x?: FlexGap; y?: FlexGap }) => {
    if (typeof gapValue === 'string') {
      return { gap: gapMap[gapValue] };
    }
    return {
      columnGap: gapValue.x ? gapMap[gapValue.x] : undefined,
      rowGap: gapValue.y ? gapMap[gapValue.y] : undefined,
    };
  };

  const flexStyle = {
    display: 'flex',
    flexWrap: wrap,
    justifyContent: justify === 'start' ? 'flex-start' 
      : justify === 'end' ? 'flex-end'
      : justify === 'between' ? 'space-between'
      : justify === 'around' ? 'space-around'
      : justify === 'evenly' ? 'space-evenly'
      : justify,
    alignItems: align === 'start' ? 'flex-start'
      : align === 'end' ? 'flex-end'
      : align,
    flexGrow: grow ? 1 : undefined,
    flexShrink: shrink ? 1 : 0,
    ...getGapStyle(gap),
    ...(typeof direction === 'string' ? { flexDirection: direction } : {}),
  };

  const dynamicStyles = typeof direction === 'object' ? `
    <style>
      .flex-dynamic {
        ${getDirectionStyle(direction)}
      }
    </style>
  ` : '';

  return (
    <>
      {dynamicStyles && <div dangerouslySetInnerHTML={{ __html: dynamicStyles }} />}
      <div
        className={`flex ${typeof direction === 'object' ? 'flex-dynamic' : ''} ${className}`}
        style={flexStyle}
      >
        {children}
      </div>
    </>
  );
}

export function FlexItem({
  children,
  grow = false,
  shrink = true,
  basis,
  order,
  align,
  className = '',
}: FlexItemProps) {
  const itemStyle = {
    flexGrow: typeof grow === 'number' ? grow : grow ? 1 : 0,
    flexShrink: typeof shrink === 'number' ? shrink : shrink ? 1 : 0,
    flexBasis: basis,
    order,
    alignSelf: align === 'start' ? 'flex-start'
      : align === 'end' ? 'flex-end'
      : align,
  };

  return (
    <div className={`flex-item ${className}`} style={itemStyle}>
      {children}
    </div>
  );
}
