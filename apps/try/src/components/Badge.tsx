"use client";

import React from 'react';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
type BadgeSize = 'small' | 'medium' | 'large';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  dot?: boolean;
  count?: number;
  maxCount?: number;
}

export function Badge({
  children,
  variant = 'default',
  size = 'medium',
  className = '',
  dot = false,
  count,
  maxCount = 99
}: BadgeProps) {
  const getContent = () => {
    if (dot) return null;
    if (typeof count === 'number') {
      return count > maxCount ? `${maxCount}+` : count;
    }
    return children;
  };

  return (
    <span className={`badge badge-${variant} badge-${size} ${dot ? 'badge-dot' : ''} ${className}`}>
      {getContent()}
    </span>
  );
}

// Status Badge specific for showing status indicators
interface StatusBadgeProps {
  status: 'active' | 'inactive' | 'pending' | 'error';
  text?: string;
  className?: string;
}

export function StatusBadge({ status, text, className = '' }: StatusBadgeProps) {
  const statusConfig = {
    active: { variant: 'success' as const, defaultText: 'Active' },
    inactive: { variant: 'default' as const, defaultText: 'Inactive' },
    pending: { variant: 'warning' as const, defaultText: 'Pending' },
    error: { variant: 'error' as const, defaultText: 'Error' }
  };

  const { variant, defaultText } = statusConfig[status];
  const displayText = text || defaultText;

  return (
    <Badge variant={variant} size="small" className={`status-badge ${className}`}>
      <span className="status-dot"></span>
      {displayText}
    </Badge>
  );
}

// Counter Badge specific for showing numbers
interface CounterBadgeProps {
  count: number;
  maxCount?: number;
  variant?: BadgeVariant;
  className?: string;
}

export function CounterBadge({
  count,
  maxCount = 99,
  variant = 'primary',
  className = ''
}: CounterBadgeProps) {
  return (
    <Badge
      variant={variant}
      count={count}
      maxCount={maxCount}
      size="small"
      className={`counter-badge ${className}`}
    />
  );
}
