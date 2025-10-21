/**
 * @service customerReferenceService
 * @summary Customer reference contacts service
 * @domain customer
 * @type rest-service
 * @apiContext internal
 */

import { authenticatedClient } from '@/core/lib/api';
import type {
  CustomerReference,
  CreateCustomerReferenceDto,
  UpdateCustomerReferenceDto,
} from '../types';

export const customerReferenceService = {
  /**
   * @endpoint GET /api/v1/internal/customer-reference
   * @summary Fetches list of customer references
   */
  async list(idCustomer: number): Promise<CustomerReference[]> {
    const response = await authenticatedClient.get('/customer-reference', {
      params: { idCustomer },
    });
    return response.data.data;
  },

  /**
   * @endpoint GET /api/v1/internal/customer-reference/:id
   * @summary Fetches single reference by ID
   */
  async getById(id: number): Promise<CustomerReference> {
    const response = await authenticatedClient.get(`/customer-reference/${id}`);
    return response.data.data;
  },

  /**
   * @endpoint POST /api/v1/internal/customer-reference
   * @summary Creates new customer reference
   */
  async create(data: CreateCustomerReferenceDto): Promise<{ idCustomerReference: number }> {
    const response = await authenticatedClient.post('/customer-reference', data);
    return response.data.data;
  },

  /**
   * @endpoint PUT /api/v1/internal/customer-reference/:id
   * @summary Updates existing reference
   */
  async update(id: number, data: UpdateCustomerReferenceDto): Promise<void> {
    await authenticatedClient.put(`/customer-reference/${id}`, data);
  },

  /**
   * @endpoint DELETE /api/v1/internal/customer-reference/:id
   * @summary Deletes customer reference
   */
  async delete(id: number): Promise<void> {
    await authenticatedClient.delete(`/customer-reference/${id}`);
  },
};
