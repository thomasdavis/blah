"use client";

import React from 'react';
import Image from 'next/image';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type AvatarShape = 'circle' | 'square';
type AvatarStatus = 'online' | 'offline' | 'away' | 'busy';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: AvatarStatus;
  text?: string;
  className?: string;
  onClick?: () => void;
}

const sizeMap = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 56,
};

export function Avatar({
  src,
  alt = '',
  size = 'md',
  shape = 'circle',
  status,
  text,
  className = '',
  onClick,
}: AvatarProps) {
  const dimension = sizeMap[size];
  const fontSize = dimension * 0.4;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const renderContent = () => {
    if (src) {
      return (
        <Image
          src={src}
          alt={alt}
          width={dimension}
          height={dimension}
          className="avatar-image"
        />
      );
    }

    if (text) {
      return (
        <span className="avatar-text" style={{ fontSize }}>
          {getInitials(text)}
        </span>
      );
    }

    return (
      <svg
        className="avatar-placeholder"
        width={dimension}
        height={dimension}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    );
  };

  return (
    <div
      className={`avatar avatar-${size} avatar-${shape} ${
        onClick ? 'avatar-clickable' : ''
      } ${className}`}
      onClick={onClick}
      style={{
        width: dimension,
        height: dimension,
      }}
    >
      {renderContent()}
      {status && <span className={`avatar-status avatar-status-${status}`} />}
    </div>
  );
}

// Avatar Group component for displaying multiple avatars
interface AvatarGroupProps {
  avatars: Array<Omit<AvatarProps, 'size' | 'shape'>>;
  size?: AvatarSize;
  shape?: AvatarShape;
  max?: number;
  className?: string;
}

export function AvatarGroup({
  avatars,
  size = 'md',
  shape = 'circle',
  max = 5,
  className = '',
}: AvatarGroupProps) {
  const displayAvatars = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className={`avatar-group ${className}`}>
      {displayAvatars.map((avatar, index) => (
        <Avatar
          key={index}
          {...avatar}
          size={size}
          shape={shape}
          className="avatar-group-item"
        />
      ))}
      {remaining > 0 && (
        <Avatar
          text={`+${remaining}`}
          size={size}
          shape={shape}
          className="avatar-group-item avatar-group-remainder"
        />
      )}
    </div>
  );
}
