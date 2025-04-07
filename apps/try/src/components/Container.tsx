"use client";

import React from 'react';

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'fluid';
type ContainerPadding = 'none' | 'sm' | 'md' | 'lg';

interface ContainerProps {
  children: React.ReactNode;
  size?: ContainerSize;
  padding?: ContainerPadding;
  center?: boolean;
  className?: string;
}

const sizeMap = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  fluid: '100%',
};

const paddingMap = {
  none: '0',
  sm: '1rem',
  md: '2rem',
  lg: '4rem',
};

export function Container({
  children,
  size = 'lg',
  padding = 'md',
  center = true,
  className = '',
}: ContainerProps) {
  const containerStyle = {
    width: '100%',
    maxWidth: sizeMap[size],
    padding: `0 ${paddingMap[padding]}`,
    margin: center ? '0 auto' : undefined,
  };

  return (
    <div className={`container ${className}`} style={containerStyle}>
      {children}
    </div>
  );
}

interface SectionProps extends ContainerProps {
  background?: 'primary' | 'secondary' | 'accent' | 'none';
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
}

const spacingMap = {
  sm: '2rem',
  md: '4rem',
  lg: '6rem',
  xl: '8rem',
};

export function Section({
  children,
  size = 'lg',
  padding = 'md',
  center = true,
  background = 'none',
  spacing = 'md',
  className = '',
}: SectionProps) {
  const sectionStyle = {
    padding: `${spacingMap[spacing]} 0`,
  };

  const backgroundClass = background !== 'none' ? `bg-${background}` : '';

  return (
    <section className={`section ${backgroundClass} ${className}`} style={sectionStyle}>
      <Container size={size} padding={padding} center={center}>
        {children}
      </Container>
    </section>
  );
}
