/**
 * @module domain/customer/hooks/useCustomerForm/types
 * @summary Type definitions for customer form hook
 * @domain customer
 * @category hooks
 */

import type { Customer } from '../../types';

export interface UseCustomerFormOptions {
  customerId?: number;
  onSuccess?: (customer: Customer | { idCustomer: number }) => void;
  onError?: (error: Error) => void;
}

export interface UseCustomerFormReturn {
  isLoading: boolean;
  isSubmitting: boolean;
  error: Error | null;
  customer: Customer | null;
  submitForm: (data: any) => Promise<void>;
}
