/**
 * @summary
 * Customer business logic and database operations.
 * Handles all customer-related CRUD operations and validations.
 *
 * @module services/customer/customerRules
 */

import { dbRequest, ExpectedReturn } from '@/utils/database';
import type {
  CustomerCreateRequest,
  CustomerEntity,
  CustomerListItem,
  CustomerUpdateRequest,
  CustomerReferenceCreateRequest,
  CustomerReferenceEntity,
  CustomerHistoryEntity,
  CustomerNotificationEntity,
} from './customerTypes';

/**
 * @function customerCreate
 * @description Creates a new customer
 *
 * @param {CustomerCreateRequest} params - Customer creation parameters
 * @returns {Promise<{ idCustomer: number }>} Created customer ID
 *
 * @throws {Error} When validation fails or CPF already exists
 */
export async function customerCreate(
  params: CustomerCreateRequest
): Promise<{ idCustomer: number }> {
  const result = await dbRequest('[functional].[spCustomerCreate]', params, ExpectedReturn.Single);

  return result;
}

/**
 * @function customerGet
 * @description Retrieves customer by ID
 *
 * @param {object} params - Query parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @returns {Promise<CustomerEntity>} Customer data
 *
 * @throws {Error} When customer not found
 */
export async function customerGet(params: {
  idAccount: number;
  idCustomer: number;
}): Promise<CustomerEntity> {
  const result = await dbRequest('[functional].[spCustomerGet]', params, ExpectedReturn.Single);

  return result;
}

/**
 * @function customerList
 * @description Lists customers with optional filters
 *
 * @param {object} params - Query parameters
 * @param {number} params.idAccount - Account identifier
 * @param {string} params.searchText - Optional search text
 * @param {number} params.status - Optional status filter
 * @param {Date} params.dateStart - Optional start date
 * @param {Date} params.dateEnd - Optional end date
 * @returns {Promise<CustomerListItem[]>} List of customers
 */
export async function customerList(params: {
  idAccount: number;
  searchText?: string;
  status?: number;
  dateStart?: Date;
  dateEnd?: Date;
}): Promise<CustomerListItem[]> {
  const result = await dbRequest('[functional].[spCustomerList]', params, ExpectedReturn.Multi);

  return result;
}

/**
 * @function customerUpdate
 * @description Updates customer information
 *
 * @param {CustomerUpdateRequest} params - Customer update parameters
 * @returns {Promise<void>}
 *
 * @throws {Error} When customer not found or validation fails
 */
export async function customerUpdate(params: CustomerUpdateRequest): Promise<void> {
  await dbRequest('[functional].[spCustomerUpdate]', params, ExpectedReturn.None);
}

/**
 * @function customerDelete
 * @description Soft deletes a customer
 *
 * @param {object} params - Delete parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @param {number} params.idUser - User performing deletion
 * @param {string} params.reason - Deletion reason
 * @returns {Promise<void>}
 *
 * @throws {Error} When customer not found
 */
export async function customerDelete(params: {
  idAccount: number;
  idCustomer: number;
  idUser: number;
  reason: string;
}): Promise<void> {
  await dbRequest('[functional].[spCustomerDelete]', params, ExpectedReturn.None);
}

/**
 * @function customerUpdateStatus
 * @description Updates customer status
 *
 * @param {object} params - Status update parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @param {number} params.idUser - User performing update
 * @param {number} params.status - New status
 * @param {string} params.reason - Status change reason
 * @returns {Promise<void>}
 *
 * @throws {Error} When customer not found or validation fails
 */
export async function customerUpdateStatus(params: {
  idAccount: number;
  idCustomer: number;
  idUser: number;
  status: number;
  reason?: string;
}): Promise<void> {
  await dbRequest('[functional].[spCustomerUpdateStatus]', params, ExpectedReturn.None);
}

/**
 * @function customerReferenceCreate
 * @description Creates a customer reference contact
 *
 * @param {CustomerReferenceCreateRequest} params - Reference creation parameters
 * @returns {Promise<{ idCustomerReference: number }>} Created reference ID
 *
 * @throws {Error} When validation fails or maximum references reached
 */
export async function customerReferenceCreate(
  params: CustomerReferenceCreateRequest
): Promise<{ idCustomerReference: number }> {
  const result = await dbRequest(
    '[functional].[spCustomerReferenceCreate]',
    params,
    ExpectedReturn.Single
  );

  return result;
}

/**
 * @function customerReferenceGet
 * @description Retrieves a specific customer reference contact
 *
 * @param {object} params - Query parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomerReference - Reference identifier
 * @returns {Promise<CustomerReferenceEntity>} Reference data
 *
 * @throws {Error} When reference not found
 */
export async function customerReferenceGet(params: {
  idAccount: number;
  idCustomerReference: number;
}): Promise<CustomerReferenceEntity> {
  const result = await dbRequest(
    '[functional].[spCustomerReferenceGet]',
    params,
    ExpectedReturn.Single
  );

  return result;
}

/**
 * @function customerReferenceList
 * @description Lists customer reference contacts
 *
 * @param {object} params - Query parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @returns {Promise<CustomerReferenceEntity[]>} List of references
 */
export async function customerReferenceList(params: {
  idAccount: number;
  idCustomer: number;
}): Promise<CustomerReferenceEntity[]> {
  const result = await dbRequest(
    '[functional].[spCustomerReferenceList]',
    params,
    ExpectedReturn.Multi
  );

  return result;
}

/**
 * @function customerReferenceUpdate
 * @description Updates a customer reference contact
 *
 * @param {object} params - Update parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomerReference - Reference identifier
 * @param {string} params.name - Reference name
 * @param {string} params.phone - Reference phone
 * @param {number} params.relationship - Relationship type
 * @param {string} params.observation - Observations
 * @returns {Promise<void>}
 *
 * @throws {Error} When reference not found or validation fails
 */
export async function customerReferenceUpdate(params: {
  idAccount: number;
  idCustomerReference: number;
  name: string;
  phone: string;
  relationship: number;
  observation: string | null;
}): Promise<void> {
  await dbRequest('[functional].[spCustomerReferenceUpdate]', params, ExpectedReturn.None);
}

/**
 * @function customerReferenceDelete
 * @description Deletes a customer reference contact
 *
 * @param {object} params - Delete parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomerReference - Reference identifier
 * @returns {Promise<void>}
 *
 * @throws {Error} When reference not found
 */
export async function customerReferenceDelete(params: {
  idAccount: number;
  idCustomerReference: number;
}): Promise<void> {
  await dbRequest('[functional].[spCustomerReferenceDelete]', params, ExpectedReturn.None);
}

/**
 * @function customerHistoryList
 * @description Lists customer history records
 *
 * @param {object} params - Query parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @returns {Promise<CustomerHistoryEntity[]>} List of history records
 */
export async function customerHistoryList(params: {
  idAccount: number;
  idCustomer: number;
}): Promise<CustomerHistoryEntity[]> {
  const result = await dbRequest(
    '[functional].[spCustomerHistoryList]',
    params,
    ExpectedReturn.Multi
  );

  return result;
}

/**
 * @function customerNotificationCreate
 * @description Creates a customer notification
 *
 * @param {object} params - Notification creation parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @param {number} params.notificationType - Notification type
 * @param {string} params.message - Notification message
 * @returns {Promise<{ idCustomerNotification: number }>} Created notification ID
 *
 * @throws {Error} When validation fails
 */
export async function customerNotificationCreate(params: {
  idAccount: number;
  idCustomer: number;
  notificationType: number;
  message: string;
}): Promise<{ idCustomerNotification: number }> {
  const result = await dbRequest(
    '[functional].[spCustomerNotificationCreate]',
    params,
    ExpectedReturn.Single
  );

  return result;
}

/**
 * @function customerNotificationList
 * @description Lists customer notifications
 *
 * @param {object} params - Query parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomer - Customer identifier
 * @returns {Promise<CustomerNotificationEntity[]>} List of notifications
 */
export async function customerNotificationList(params: {
  idAccount: number;
  idCustomer: number;
}): Promise<CustomerNotificationEntity[]> {
  const result = await dbRequest(
    '[functional].[spCustomerNotificationList]',
    params,
    ExpectedReturn.Multi
  );

  return result;
}

/**
 * @function customerNotificationUpdateStatus
 * @description Updates notification send status
 *
 * @param {object} params - Status update parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idCustomerNotification - Notification identifier
 * @param {number} params.sendStatus - Send status
 * @param {string} params.errorMessage - Error message if failed
 * @returns {Promise<void>}
 *
 * @throws {Error} When notification not found
 */
export async function customerNotificationUpdateStatus(params: {
  idAccount: number;
  idCustomerNotification: number;
  sendStatus: number;
  errorMessage: string | null;
}): Promise<void> {
  await dbRequest('[functional].[spCustomerNotificationUpdateStatus]', params, ExpectedReturn.None);
}
