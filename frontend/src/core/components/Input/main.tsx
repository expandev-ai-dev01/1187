/**
 * @component Input
 * @summary Reusable input component with validation support
 * @domain core
 * @type ui-component
 * @category form
 */

import { forwardRef, InputHTMLAttributes } from 'react';
import { inputVariants } from './variants';
import type { InputProps } from './types';

export const Input = forwardRef<
  HTMLInputElement,
  InputProps & InputHTMLAttributes<HTMLInputElement>
>(({ label, error, helperText, fullWidth = false, className = '', ...props }, ref) => {
  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && <label className="mb-1 block text-sm font-medium text-gray-700">{label}</label>}
      <input
        ref={ref}
        className={inputVariants({ error: !!error, fullWidth, className })}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helperText && !error && <p className="mt-1 text-sm text-gray-500">{helperText}</p>}
    </div>
  );
});
