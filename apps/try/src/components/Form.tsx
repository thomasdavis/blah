"use client";

import React from 'react';

// Form Group Component - Handles layout and spacing of form elements
interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function FormGroup({ children, className = '' }: FormGroupProps) {
  return <div className={`form-group ${className}`}>{children}</div>;
}

// Form Label Component
interface FormLabelProps {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

export function FormLabel({ 
  htmlFor, 
  children,
  required = false,
  className = ''
}: FormLabelProps) {
  return (
    <label htmlFor={htmlFor} className={`form-label ${className}`}>
      {children}
      {required && <span className="required-indicator">*</span>}
    </label>
  );
}

// Text Input Component
interface TextInputProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  error?: string;
}

export function TextInput({
  id,
  name,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  disabled = false,
  required = false,
  className = '',
  error
}: TextInputProps) {
  return (
    <>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`input ${error ? 'input-error' : ''} ${className}`}
        aria-invalid={error ? 'true' : 'false'}
      />
      {error && <div className="form-error">{error}</div>}
    </>
  );
}

// Select Component
interface SelectProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  error?: string;
}

export function Select({
  id,
  name,
  value,
  onChange,
  options,
  disabled = false,
  required = false,
  className = '',
  error
}: SelectProps) {
  return (
    <>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`input select ${error ? 'input-error' : ''} ${className}`}
        aria-invalid={error ? 'true' : 'false'}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <div className="form-error">{error}</div>}
    </>
  );
}

// Checkbox Component
interface CheckboxProps {
  id: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  id,
  name,
  checked,
  onChange,
  label,
  disabled = false,
  className = ''
}: CheckboxProps) {
  return (
    <div className={`checkbox-wrapper ${className}`}>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="checkbox"
      />
      <label htmlFor={id} className="checkbox-label">
        {label}
      </label>
    </div>
  );
}

// Toggle/Switch Component
interface ToggleProps {
  id: string;
  name: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Toggle({
  id,
  name,
  checked,
  onChange,
  label,
  disabled = false,
  className = ''
}: ToggleProps) {
  return (
    <div className={`toggle-wrapper ${className}`}>
      <label htmlFor={id} className="toggle-label">
        {label}
      </label>
      <label className="switch">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
        />
        <span className="slider round"></span>
      </label>
    </div>
  );
}
