import { clsx } from 'clsx';

interface InputVariantsProps {
  error?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export const inputVariants = ({
  error = false,
  fullWidth = false,
  className = '',
}: InputVariantsProps) => {
  const baseStyles =
    'rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';

  const errorStyles = error
    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
    : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500';

  const widthClass = fullWidth ? 'w-full' : '';

  return clsx(baseStyles, errorStyles, widthClass, className);
};
