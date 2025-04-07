"use client";

import React from 'react';

type LoadingSize = 'small' | 'medium' | 'large';
type LoadingType = 'spinner' | 'dots' | 'pulse';

interface LoadingProps {
  size?: LoadingSize;
  type?: LoadingType;
  text?: string;
  className?: string;
  fullScreen?: boolean;
}

export function Loading({
  size = 'medium',
  type = 'spinner',
  text,
  className = '',
  fullScreen = false
}: LoadingProps) {
  const renderLoadingIndicator = () => {
    switch (type) {
      case 'dots':
        return (
          <div className={`loading-dots loading-${size}`}>
            <div></div>
            <div></div>
            <div></div>
          </div>
        );
      case 'pulse':
        return (
          <div className={`loading-pulse loading-${size}`}>
            <div></div>
          </div>
        );
      case 'spinner':
      default:
        return (
          <div className={`loading-spinner loading-${size}`}>
            <div className="spinner-ring"></div>
          </div>
        );
    }
  };

  const content = (
    <div className={`loading ${className}`} role="status">
      {renderLoadingIndicator()}
      {text && <div className="loading-text">{text}</div>}
      <span className="sr-only">Loading...</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="loading-overlay">
        {content}
      </div>
    );
  }

  return content;
}

// Skeleton Loading component for content placeholders
interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'circular' | 'rectangular';
  animation?: 'pulse' | 'wave' | 'none';
  className?: string;
}

export function Skeleton({
  width,
  height,
  variant = 'text',
  animation = 'pulse',
  className = ''
}: SkeletonProps) {
  const style = {
    width: width || '100%',
    height: height || (variant === 'text' ? '1em' : '100%')
  };

  return (
    <div 
      className={`skeleton skeleton-${variant} skeleton-${animation} ${className}`}
      style={style}
      role="presentation"
    />
  );
}

// Progress component for determinate loading states
interface ProgressProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'success' | 'warning' | 'error';
  className?: string;
}

export function Progress({
  value,
  max = 100,
  showLabel = false,
  size = 'medium',
  variant = 'primary',
  className = ''
}: ProgressProps) {
  const percentage = Math.round((value / max) * 100);

  return (
    <div className={`progress-container progress-${size} ${className}`}>
      <div 
        className={`progress-bar progress-${variant}`}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        style={{ width: `${percentage}%` }}
      >
        {showLabel && <span className="progress-label">{percentage}%</span>}
      </div>
    </div>
  );
}
