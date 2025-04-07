"use client";

import React from 'react';

type InputSize = 'sm' | 'md' | 'lg';
type InputStatus = 'error' | 'success' | 'warning';

interface BaseInputProps {
  size?: InputSize;
  status?: InputStatus;
  disabled?: boolean;
  readOnly?: boolean;
  className?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  label?: string;
  helpText?: string;
  error?: string;
  required?: boolean;
  fullWidth?: boolean;
}

// Text Input
interface TextInputProps extends BaseInputProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {}

export function TextInput({
  size = 'md',
  status,
  disabled = false,
  readOnly = false,
  className = '',
  prefix,
  suffix,
  label,
  helpText,
  error,
  required,
  fullWidth = false,
  ...props
}: TextInputProps) {
  const inputClasses = [
    'input',
    `input-${size}`,
    status && `input-${status}`,
    disabled && 'input-disabled',
    readOnly && 'input-readonly',
    fullWidth && 'input-full',
    className
  ].filter(Boolean).join(' ');

  const inputWrapperClasses = [
    'input-wrapper',
    prefix && 'has-prefix',
    suffix && 'has-suffix'
  ].filter(Boolean).join(' ');

  return (
    <div className={`input-container ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <div className={inputWrapperClasses}>
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          {...props}
          disabled={disabled}
          readOnly={readOnly}
          className={inputClasses}
          aria-invalid={!!error}
          aria-describedby={helpText ? 'help-text' : undefined}
          required={required}
        />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {helpText && !error && (
        <span id="help-text" className="input-help-text">
          {helpText}
        </span>
      )}
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}

// Textarea
interface TextareaProps extends BaseInputProps, Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size' | 'prefix'> {
  autoSize?: boolean;
  maxRows?: number;
}

export function Textarea({
  size = 'md',
  status,
  disabled = false,
  readOnly = false,
  className = '',
  label,
  helpText,
  error,
  required,
  fullWidth = false,
  autoSize = false,
  maxRows = 6,
  ...props
}: TextareaProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    if (autoSize && textareaRef.current) {
      const textarea = textareaRef.current;
      const computedStyle = window.getComputedStyle(textarea);
      const lineHeight = parseInt(computedStyle.lineHeight);
      
      const adjustHeight = () => {
        textarea.style.height = 'auto';
        const newHeight = Math.min(
          textarea.scrollHeight,
          lineHeight * maxRows
        );
        textarea.style.height = `${newHeight}px`;
      };

      textarea.addEventListener('input', adjustHeight);
      adjustHeight();

      return () => textarea.removeEventListener('input', adjustHeight);
    }
  }, [autoSize, maxRows]);

  const textareaClasses = [
    'textarea',
    `textarea-${size}`,
    status && `textarea-${status}`,
    disabled && 'textarea-disabled',
    readOnly && 'textarea-readonly',
    fullWidth && 'textarea-full',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={`textarea-container ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="textarea-label">
          {label}
          {required && <span className="textarea-required">*</span>}
        </label>
      )}
      <textarea
        {...props}
        ref={textareaRef}
        disabled={disabled}
        readOnly={readOnly}
        className={textareaClasses}
        aria-invalid={!!error}
        aria-describedby={helpText ? 'help-text' : undefined}
        required={required}
      />
      {helpText && !error && (
        <span id="help-text" className="textarea-help-text">
          {helpText}
        </span>
      )}
      {error && <span className="textarea-error">{error}</span>}
    </div>
  );
}

// Search Input with clear button and loading state
interface SearchInputProps extends Omit<TextInputProps, 'type'> {
  onClear?: () => void;
  loading?: boolean;
}

export function SearchInput({
  onClear,
  loading = false,
  value,
  onChange,
  className = '',
  ...props
}: SearchInputProps) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      const event = {
        target: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  const searchSuffix = (
    <>
      {value && !loading && (
        <button
          type="button"
          onClick={handleClear}
          className="search-clear-button"
          aria-label="Clear search"
        >
          ×
        </button>
      )}
      {loading && <div className="search-spinner" />}
    </>
  );

  return (
    <TextInput
      type="search"
      value={value}
      onChange={onChange}
      className={`search-input ${className}`}
      suffix={searchSuffix}
      {...props}
    />
  );
}

// Number Input with increment/decrement buttons
interface NumberInputProps extends Omit<TextInputProps, 'type' | 'value' | 'onChange'> {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
}

export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  precision = 0,
  size = 'md',
  disabled = false,
  className = '',
  ...props
}: NumberInputProps) {
  const [localValue, setLocalValue] = React.useState<string>(
    value?.toString() || ''
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    
    const numValue = parseFloat(newValue);
    if (!isNaN(numValue)) {
      onChange?.(Number(numValue.toFixed(precision)));
    }
  };

  const handleStep = (direction: 'up' | 'down') => {
    const currentValue = parseFloat(localValue) || 0;
    const newValue = direction === 'up' ? currentValue + step : currentValue - step;
    
    if (
      (min === undefined || newValue >= min) &&
      (max === undefined || newValue <= max)
    ) {
      const roundedValue = Number(newValue.toFixed(precision));
      setLocalValue(roundedValue.toString());
      onChange?.(roundedValue);
    }
  };

  const numberControls = (
    <div className="number-input-controls">
      <button
        type="button"
        className="number-input-up"
        onClick={() => handleStep('up')}
        disabled={disabled || (max !== undefined && (parseFloat(localValue) || 0) >= max)}
        aria-label="Increment"
      >
        ▲
      </button>
      <button
        type="button"
        className="number-input-down"
        onClick={() => handleStep('down')}
        disabled={disabled || (min !== undefined && (parseFloat(localValue) || 0) <= min)}
        aria-label="Decrement"
      >
        ▼
      </button>
    </div>
  );

  return (
    <TextInput
      type="number"
      value={localValue}
      onChange={handleChange}
      className={`number-input ${className}`}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      suffix={numberControls}
      {...props}
    />
  );
}
