/**
 * @hook useCepLookup
 * @summary Manages CEP lookup with caching
 * @domain customer
 * @type utility-hook
 * @category data
 */

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { cepService } from '../../services';
import type { UseCepLookupReturn } from './types';

export const useCepLookup = (): UseCepLookupReturn => {
  const [currentCep, setCurrentCep] = useState<string>('');
  const [error, setError] = useState<Error | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['cep', currentCep],
    queryFn: () => cepService.lookup(currentCep),
    enabled: false,
    staleTime: 60 * 60 * 1000,
  });

  const lookup = async (cep: string) => {
    setError(null);
    setCurrentCep(cep);

    try {
      const result = await refetch();
      if (result.data) {
        return result.data;
      }
      throw new Error('CEP não encontrado');
    } catch (err) {
      const error = err as Error;
      setError(error);
      throw error;
    }
  };

  return {
    lookup,
    isLoading,
    error,
  };
};
