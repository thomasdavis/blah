"use client";

import React from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export function Card({ 
  title, 
  subtitle, 
  children, 
  className = '',
  hoverEffect = false,
  onClick
}: CardProps) {
  return (
    <div 
      className={`card ${hoverEffect ? 'card-hover' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {title && <h3 className="card-title">{title}</h3>}
      {subtitle && <div className="card-subtitle">{subtitle}</div>}
      <div className="card-content">{children}</div>
    </div>
  );
}
