/**
 * @hook useCustomerList
 * @summary Manages customer list with filters and operations
 * @domain customer
 * @type domain-hook
 * @category data
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { customerService } from '../../services';
import type { UseCustomerListOptions, UseCustomerListReturn } from './types';

export const useCustomerList = (options: UseCustomerListOptions = {}): UseCustomerListReturn => {
  const { filters, autoLoad = true } = options;
  const queryClient = useQueryClient();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['customers', filters],
    queryFn: () => customerService.list(filters),
    enabled: autoLoad,
  });

  const deleteMutation = useMutation({
    mutationFn: ({ id, reason }: { id: number; reason: string }) =>
      customerService.delete(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });

  const deleteCustomer = async (id: number, reason: string) => {
    await deleteMutation.mutateAsync({ id, reason });
  };

  return {
    customers: data || [],
    isLoading,
    error: error as Error | null,
    refetch,
    deleteCustomer,
    isDeleting: deleteMutation.isPending,
  };
};
