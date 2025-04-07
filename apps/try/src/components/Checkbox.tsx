"use client";

import React from 'react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  indeterminate?: boolean;
}

export function Checkbox({
  label,
  description,
  error,
  size = 'md',
  indeterminate = false,
  className = '',
  ...props
}: CheckboxProps) {
  const checkboxRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const checkboxClasses = [
    'checkbox',
    `checkbox-${size}`,
    props.disabled && 'checkbox-disabled',
    error && 'checkbox-error',
    className
  ].filter(Boolean).join(' ');

  return (
    <label className={`checkbox-container ${props.disabled ? 'checkbox-container-disabled' : ''}`}>
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          ref={checkboxRef}
          className={checkboxClasses}
          {...props}
        />
        <span className="checkbox-checkmark" />
      </div>
      {(label || description) && (
        <div className="checkbox-content">
          {label && <span className="checkbox-label">{label}</span>}
          {description && (
            <span className="checkbox-description">{description}</span>
          )}
        </div>
      )}
      {error && <span className="checkbox-error-text">{error}</span>}
    </label>
  );
}

// Checkbox Group
interface CheckboxGroupProps {
  options: Array<{
    label: string;
    value: string;
    description?: string;
    disabled?: boolean;
  }>;
  value?: string[];
  onChange?: (values: string[]) => void;
  size?: 'sm' | 'md' | 'lg';
  direction?: 'horizontal' | 'vertical';
  error?: string;
  className?: string;
}

export function CheckboxGroup({
  options,
  value = [],
  onChange,
  size = 'md',
  direction = 'vertical',
  error,
  className = ''
}: CheckboxGroupProps) {
  const handleChange = (optionValue: string, checked: boolean) => {
    if (!onChange) return;

    if (checked) {
      onChange([...value, optionValue]);
    } else {
      onChange(value.filter(v => v !== optionValue));
    }
  };

  return (
    <div
      className={`checkbox-group checkbox-group-${direction} ${className}`}
      role="group"
    >
      {options.map(option => (
        <Checkbox
          key={option.value}
          size={size}
          label={option.label}
          description={option.description}
          checked={value.includes(option.value)}
          disabled={option.disabled}
          onChange={e => handleChange(option.value, e.target.checked)}
        />
      ))}
      {error && <span className="checkbox-group-error">{error}</span>}
    </div>
  );
}

// Radio Component
interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Radio({
  label,
  description,
  error,
  size = 'md',
  className = '',
  ...props
}: RadioProps) {
  const radioClasses = [
    'radio',
    `radio-${size}`,
    props.disabled && 'radio-disabled',
    error && 'radio-error',
    className
  ].filter(Boolean).join(' ');

  return (
    <label className={`radio-container ${props.disabled ? 'radio-container-disabled' : ''}`}>
      <div className="radio-wrapper">
        <input type="radio" className={radioClasses} {...props} />
        <span className="radio-checkmark" />
      </div>
      {(label || description) && (
        <div className="radio-content">
          {label && <span className="radio-label">{label}</span>}
          {description && (
            <span className="radio-description">{description}</span>
          )}
        </div>
      )}
      {error && <span className="radio-error-text">{error}</span>}
    </label>
  );
}

// Radio Group
interface RadioGroupProps {
  options: Array<{
    label: string;
    value: string;
    description?: string;
    disabled?: boolean;
  }>;
  value?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  direction?: 'horizontal' | 'vertical';
  error?: string;
  name: string;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  size = 'md',
  direction = 'vertical',
  error,
  name,
  className = ''
}: RadioGroupProps) {
  return (
    <div
      className={`radio-group radio-group-${direction} ${className}`}
      role="radiogroup"
    >
      {options.map(option => (
        <Radio
          key={option.value}
          size={size}
          name={name}
          label={option.label}
          description={option.description}
          value={option.value}
          checked={value === option.value}
          disabled={option.disabled}
          onChange={e => onChange?.(e.target.value)}
        />
      ))}
      {error && <span className="radio-group-error">{error}</span>}
    </div>
  );
}
