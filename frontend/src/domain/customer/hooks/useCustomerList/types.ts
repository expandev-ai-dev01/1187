/**
 * @module domain/customer/hooks/useCustomerList/types
 * @summary Type definitions for customer list hook
 * @domain customer
 * @category hooks
 */

import type { Customer, CustomerListParams } from '../../types';

export interface UseCustomerListOptions {
  filters?: CustomerListParams;
  autoLoad?: boolean;
}

export interface UseCustomerListReturn {
  customers: Customer[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  deleteCustomer: (id: number, reason: string) => Promise<void>;
  isDeleting: boolean;
}
