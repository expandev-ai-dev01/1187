/**
 * @summary
 * CRUD controller middleware for standardized request handling.
 * Provides validation, security, and response formatting utilities.
 *
 * @module middleware/crud
 */

/**
 * @interface SuccessResponse
 * @description Standard success response format
 */
export interface SuccessResponse<T> {
  success: true;
  data: T;
  metadata?: {
    page?: number;
    pageSize?: number;
    total?: number;
    timestamp: string;
  };
}

/**
 * @interface ErrorResponse
 * @description Standard error response format
 */
export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

/**
 * @function successResponse
 * @description Creates standardized success response
 *
 * @param {T} data - Response data
 * @param {object} metadata - Optional metadata
 * @returns {SuccessResponse<T>} Formatted success response
 */
export function successResponse<T>(data: T, metadata?: any): SuccessResponse<T> {
  return {
    success: true,
    data,
    metadata: {
      ...metadata,
      timestamp: new Date().toISOString(),
    },
  };
}

/**
 * @function errorResponse
 * @description Creates standardized error response
 *
 * @param {string} message - Error message
 * @param {string} code - Error code
 * @param {any} details - Additional error details
 * @returns {ErrorResponse} Formatted error response
 */
export function errorResponse(
  message: string,
  code: string = 'ERROR',
  details?: any
): ErrorResponse {
  return {
    success: false,
    error: {
      code,
      message,
      details,
    },
    timestamp: new Date().toISOString(),
  };
}

/**
 * @class CrudController
 * @description Base controller for CRUD operations with security and validation
 */
export class CrudController {
  private permissions: Array<{ securable: string; permission: string }>;

  constructor(permissions: Array<{ securable: string; permission: string }>) {
    this.permissions = permissions;
  }

  /**
   * @method validateRequest
   * @description Validates request parameters against schema
   *
   * @param {any} req - Express request
   * @param {any} schema - Zod validation schema
   * @returns {Promise<[any, any]>} Validation result tuple
   */
  async validateRequest(req: any, schema: any): Promise<[any, any]> {
    try {
      const validated = await schema.parseAsync({
        ...req.params,
        ...req.query,
        ...req.body,
      });
      return [{ params: validated, credential: {} }, null];
    } catch (error) {
      return [null, error];
    }
  }

  /**
   * @method create
   * @description Validates CREATE operation request
   */
  async create(req: any, schema: any): Promise<[any, any]> {
    return this.validateRequest(req, schema);
  }

  /**
   * @method read
   * @description Validates READ operation request
   */
  async read(req: any, schema: any): Promise<[any, any]> {
    return this.validateRequest(req, schema);
  }

  /**
   * @method update
   * @description Validates UPDATE operation request
   */
  async update(req: any, schema: any): Promise<[any, any]> {
    return this.validateRequest(req, schema);
  }

  /**
   * @method delete
   * @description Validates DELETE operation request
   */
  async delete(req: any, schema: any): Promise<[any, any]> {
    return this.validateRequest(req, schema);
  }
}

/**
 * @constant StatusGeneralError
 * @description Standard general error object
 */
export const StatusGeneralError = {
  statusCode: 500,
  code: 'INTERNAL_SERVER_ERROR',
  message: 'An unexpected error occurred',
};
