/**
 * @module domain/customer/hooks/useCepLookup/types
 * @summary Type definitions for CEP lookup hook
 * @domain customer
 * @category hooks
 */

import type { AddressData } from '../../types';

export interface UseCepLookupReturn {
  lookup: (cep: string) => Promise<AddressData>;
  isLoading: boolean;
  error: Error | null;
}
