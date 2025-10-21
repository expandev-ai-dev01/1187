/**
 * @module domain/customer/components/CustomerForm/types
 * @summary Type definitions for customer form component
 * @domain customer
 * @category components
 */

import type { Customer } from '../../types';

export interface CustomerFormProps {
  customerId?: number;
  onSuccess?: (customer: Customer | { idCustomer: number }) => void;
  onCancel?: () => void;
}
