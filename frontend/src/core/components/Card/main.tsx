/**
 * @component Card
 * @summary Reusable card container component
 * @domain core
 * @type ui-component
 * @category display
 */

import { ReactNode } from 'react';
import { cardVariants } from './variants';
import type { CardProps } from './types';

export const Card = ({
  children,
  padding = 'medium',
  shadow = 'medium',
  className = '',
}: CardProps) => {
  return <div className={cardVariants({ padding, shadow, className })}>{children}</div>;
};

export const CardHeader = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`border-b border-gray-200 pb-4 ${className}`}>{children}</div>;
};

export const CardContent = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`py-4 ${className}`}>{children}</div>;
};

export const CardFooter = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`border-t border-gray-200 pt-4 ${className}`}>{children}</div>;
};
