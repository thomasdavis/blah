"use client";

import React from 'react';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'danger'
  | 'success';

type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  rounded?: boolean;
  active?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  rounded = false,
  active = false,
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const buttonClasses = [
    'button',
    `button-${variant}`,
    `button-${size}`,
    fullWidth && 'button-full',
    rounded && 'button-rounded',
    active && 'button-active',
    loading && 'button-loading',
    icon && !children && 'button-icon-only',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const renderIcon = () => {
    if (!icon) return null;
    return <span className="button-icon">{icon}</span>;
  };

  const renderContent = () => {
    if (loading) {
      return (
        <>
          <span className="button-spinner" />
          {children && <span className="button-text">{children}</span>}
        </>
      );
    }

    return (
      <>
        {iconPosition === 'left' && renderIcon()}
        {children && <span className="button-text">{children}</span>}
        {iconPosition === 'right' && renderIcon()}
      </>
    );
  };

  return (
    <button
      className={buttonClasses}
      disabled={disabled || loading}
      {...props}
    >
      {renderContent()}
    </button>
  );
}

// Button Group component for grouped buttons
interface ButtonGroupProps {
  children: React.ReactNode;
  vertical?: boolean;
  attached?: boolean;
  className?: string;
}

export function ButtonGroup({
  children,
  vertical = false,
  attached = false,
  className = '',
}: ButtonGroupProps) {
  return (
    <div
      className={`button-group ${vertical ? 'button-group-vertical' : ''} ${
        attached ? 'button-group-attached' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Icon Button component for circular icon buttons
interface IconButtonProps extends Omit<ButtonProps, 'icon' | 'iconPosition'> {
  icon: React.ReactNode;
}

export function IconButton({ icon, ...props }: IconButtonProps) {
  return (
    <Button {...props} icon={icon} className={`icon-button ${props.className || ''}`}>
      {props.children}
    </Button>
  );
}

// Loading Button component with automatic loading state management
interface LoadingButtonProps extends Omit<ButtonProps, 'loading'> {
  onClick: () => Promise<any>;
  loadingText?: string;
}

export function LoadingButton({
  onClick,
  loadingText,
  children,
  ...props
}: LoadingButtonProps) {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      setIsLoading(true);
      await onClick();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button {...props} loading={isLoading} onClick={handleClick}>
      {isLoading ? loadingText || children : children}
    </Button>
  );
}
