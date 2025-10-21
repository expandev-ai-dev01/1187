import { clsx } from 'clsx';

interface CardVariantsProps {
  padding?: 'none' | 'small' | 'medium' | 'large';
  shadow?: 'none' | 'small' | 'medium' | 'large';
  className?: string;
}

export const cardVariants = ({
  padding = 'medium',
  shadow = 'medium',
  className = '',
}: CardVariantsProps) => {
  const baseStyles = 'rounded-lg bg-white';

  const paddingStyles = {
    none: '',
    small: 'p-3',
    medium: 'p-6',
    large: 'p-8',
  };

  const shadowStyles = {
    none: '',
    small: 'shadow-sm',
    medium: 'shadow-md',
    large: 'shadow-lg',
  };

  return clsx(baseStyles, paddingStyles[padding], shadowStyles[shadow], className);
};
