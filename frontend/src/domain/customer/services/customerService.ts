/**
 * @service customerService
 * @summary Customer management service for authenticated endpoints
 * @domain customer
 * @type rest-service
 * @apiContext internal
 */

import { authenticatedClient } from '@/core/lib/api';
import type { Customer, CreateCustomerDto, UpdateCustomerDto, CustomerListParams } from '../types';

export const customerService = {
  /**
   * @endpoint GET /api/v1/internal/customer
   * @summary Fetches list of customers with filters
   */
  async list(params?: CustomerListParams): Promise<Customer[]> {
    const response = await authenticatedClient.get('/customer', { params });
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/internal/customer/:id
   * @summary Fetches single customer by ID
   */
  async getById(id: number): Promise<Customer> {
    const response = await authenticatedClient.get(`/customer/${id}`);
    return response.data.data;
  },

  /**
   * @endpoint POST /api/v1/internal/customer
   * @summary Creates new customer
   */
  async create(data: CreateCustomerDto): Promise<{ idCustomer: number }> {
    const response = await authenticatedClient.post('/customer', data);
    return response.data.data;
  },

  /**
   * @endpoint PUT /api/v1/internal/customer/:id
   * @summary Updates existing customer
   */
  async update(id: number, data: UpdateCustomerDto): Promise<void> {
    await authenticatedClient.put(`/customer/${id}`, data);
  },

  /**
   * @endpoint DELETE /api/v1/internal/customer/:id
   * @summary Soft deletes customer
   */
  async delete(id: number, reason: string): Promise<void> {
    await authenticatedClient.delete(`/customer/${id}`, { data: { reason } });
  },
};
