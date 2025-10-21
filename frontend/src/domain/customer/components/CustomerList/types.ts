/**
 * @module domain/customer/components/CustomerList/types
 * @summary Type definitions for customer list component
 * @domain customer
 * @category components
 */

import type { Customer } from '../../types';

export interface CustomerListProps {
  onEdit?: (customer: Customer) => void;
  onView?: (customer: Customer) => void;
}
