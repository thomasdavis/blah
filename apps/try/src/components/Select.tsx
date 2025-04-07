"use client";

import React from 'react';

interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'error' | 'success' | 'warning';
  disabled?: boolean;
  loading?: boolean;
  clearable?: boolean;
  searchable?: boolean;
  multiple?: boolean;
  label?: string;
  helpText?: string;
  error?: string;
  required?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  size = 'md',
  status,
  disabled = false,
  loading = false,
  clearable = false,
  searchable = false,
  multiple = false,
  label,
  helpText,
  error,
  required,
  fullWidth = false,
  className = ''
}: SelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const selectRef = React.useRef<HTMLDivElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const selectedOption = options.find(opt => opt.value === value);
  const filteredOptions = searchable
    ? options.filter(opt =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : options;

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  React.useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, searchable]);

  const handleSelect = (option: SelectOption) => {
    if (!option.disabled) {
      onChange?.(option.value);
      if (!multiple) {
        setIsOpen(false);
      }
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(multiple ? [] : '');
  };

  const selectClasses = [
    'select',
    `select-${size}`,
    status && `select-${status}`,
    disabled && 'select-disabled',
    isOpen && 'select-open',
    fullWidth && 'select-full',
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={selectRef}
      className={`select-container ${fullWidth ? 'w-full' : ''}`}
    >
      {label && (
        <label className="select-label">
          {label}
          {required && <span className="select-required">*</span>}
        </label>
      )}
      <div
        className={selectClasses}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <div className="select-value">
          {selectedOption ? (
            selectedOption.label
          ) : (
            <span className="select-placeholder">{placeholder}</span>
          )}
        </div>
        <div className="select-indicators">
          {clearable && value && !disabled && (
            <button
              type="button"
              className="select-clear-button"
              onClick={handleClear}
              aria-label="Clear selection"
            >
              ×
            </button>
          )}
          {loading ? (
            <div className="select-spinner" />
          ) : (
            <span className={`select-arrow ${isOpen ? 'select-arrow-up' : ''}`}>
              ▼
            </span>
          )}
        </div>
      </div>
      {isOpen && (
        <div className="select-dropdown">
          {searchable && (
            <div className="select-search">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="select-search-input"
                onClick={e => e.stopPropagation()}
              />
            </div>
          )}
          <div className="select-options">
            {filteredOptions.map(option => (
              <div
                key={option.value}
                className={`select-option ${
                  option.value === value ? 'select-option-selected' : ''
                } ${option.disabled ? 'select-option-disabled' : ''}`}
                onClick={() => handleSelect(option)}
              >
                {option.label}
              </div>
            ))}
            {filteredOptions.length === 0 && (
              <div className="select-no-options">No options available</div>
            )}
          </div>
        </div>
      )}
      {helpText && !error && (
        <span className="select-help-text">{helpText}</span>
      )}
      {error && <span className="select-error">{error}</span>}
    </div>
  );
}
