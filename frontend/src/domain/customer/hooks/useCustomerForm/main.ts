/**
 * @hook useCustomerForm
 * @summary Manages customer form state and submission
 * @domain customer
 * @type domain-hook
 * @category form
 */

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { customerService } from '../../services';
import type { UseCustomerFormOptions, UseCustomerFormReturn } from './types';
import type { CreateCustomerDto, UpdateCustomerDto } from '../../types';

export const useCustomerForm = (options: UseCustomerFormOptions = {}): UseCustomerFormReturn => {
  const { customerId, onSuccess, onError } = options;
  const queryClient = useQueryClient();
  const [error, setError] = useState<Error | null>(null);

  const { data: customer, isLoading } = useQuery({
    queryKey: ['customer', customerId],
    queryFn: () => customerService.getById(customerId!),
    enabled: !!customerId,
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateCustomerDto) => customerService.create(data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      onSuccess?.(data);
    },
    onError: (err: Error) => {
      setError(err);
      onError?.(err);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCustomerDto }) =>
      customerService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customer', customerId] });
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      if (customer) {
        onSuccess?.(customer);
      }
    },
    onError: (err: Error) => {
      setError(err);
      onError?.(err);
    },
  });

  const submitForm = async (data: any) => {
    setError(null);

    if (customerId) {
      await updateMutation.mutateAsync({ id: customerId, data });
    } else {
      await createMutation.mutateAsync(data);
    }
  };

  return {
    isLoading,
    isSubmitting: createMutation.isPending || updateMutation.isPending,
    error,
    customer: customer || null,
    submitForm,
  };
};
