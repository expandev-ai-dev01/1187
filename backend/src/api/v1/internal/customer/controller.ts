/**
 * @summary
 * Customer API controller.
 * Handles HTTP requests for customer CRUD operations.
 *
 * @module api/v1/internal/customer/controller
 */

import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  CrudController,
  errorResponse,
  StatusGeneralError,
  successResponse,
} from '@/middleware/crud';
import {
  customerCreate,
  customerGet,
  customerList,
  customerUpdate,
  customerDelete,
  customerUpdateStatus,
} from '@/services/customer';
import { zString, zFK, zCPF, zPhone, zCEP } from '@/utils/zodValidation';

const securable = 'CUSTOMER';

/**
 * @api {post} /api/v1/internal/customer Create Customer
 * @apiName CreateCustomer
 * @apiGroup Customer
 * @apiVersion 1.0.0
 *
 * @apiDescription Creates a new customer with complete registration data
 *
 * @apiParam {String} name Customer full name
 * @apiParam {String} phone Customer phone (11 digits)
 * @apiParam {String} cpf Customer CPF (11 digits)
 * @apiParam {String} residentialZipCode Residential ZIP code
 * @apiParam {String} residentialStreet Residential street
 * @apiParam {String} residentialNumber Residential number
 * @apiParam {String} residentialComplement Residential complement
 * @apiParam {String} residentialNeighborhood Residential neighborhood
 * @apiParam {String} residentialCity Residential city
 * @apiParam {String} residentialState Residential state
 * @apiParam {String} workZipCode Work ZIP code
 * @apiParam {String} workStreet Work street
 * @apiParam {String} workNumber Work number
 * @apiParam {String} workComplement Work complement
 * @apiParam {String} workNeighborhood Work neighborhood
 * @apiParam {String} workCity Work city
 * @apiParam {String} workState Work state
 * @apiParam {String} incomeProofUrl Income proof document URL
 * @apiParam {String} observations Additional observations
 * @apiParam {String} referredBy Person who referred
 * @apiParam {Number} pixKeyType PIX key type (1-4)
 * @apiParam {String} pixKey PIX key value
 *
 * @apiSuccess {Number} idCustomer Created customer ID
 *
 * @apiError {String} ValidationError Invalid parameters
 * @apiError {String} cpfAlreadyExists CPF already registered
 */
export async function postHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'CREATE' }]);

  const bodySchema = z.object({
    name: zString.min(5, 'nameMinimumLength').max(150, 'nameMaximumLength'),
    phone: zPhone,
    cpf: zCPF,
    residentialZipCode: zCEP,
    residentialStreet: zString.max(150),
    residentialNumber: zString.max(10),
    residentialComplement: z.string().max(50).nullable(),
    residentialNeighborhood: zString.max(100),
    residentialCity: zString.max(100),
    residentialState: zString.length(2),
    workZipCode: zCEP,
    workStreet: zString.max(150),
    workNumber: zString.max(10),
    workComplement: z.string().max(50).nullable(),
    workNeighborhood: zString.max(100),
    workCity: zString.max(100),
    workState: zString.length(2),
    incomeProofUrl: zString.max(500),
    observations: z.string().max(500).default(''),
    referredBy: z.string().max(150).nullable(),
    pixKeyType: z.coerce.number().int().min(1).max(4),
    pixKey: zString.max(100),
  });

  const [validated, error] = await operation.create(req, bodySchema);

  if (!validated) {
    return next(error);
  }

  try {
    const data = await customerCreate({
      idAccount: 1,
      idUser: 1,
      ...validated.params,
    });

    res.json(successResponse(data));
  } catch (error: any) {
    if (error.number === 51000) {
      res.status(400).json(errorResponse(error.message));
    } else {
      next(StatusGeneralError);
    }
  }
}

/**
 * @api {get} /api/v1/internal/customer/:id Get Customer
 * @apiName GetCustomer
 * @apiGroup Customer
 * @apiVersion 1.0.0
 *
 * @apiDescription Retrieves complete customer information
 *
 * @apiParam {Number} id Customer identifier
 *
 * @apiSuccess {Object} customer Complete customer data
 */
export async function getHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'READ' }]);

  const paramsSchema = z.object({
    id: zFK,
  });

  const [validated, error] = await operation.read(req, paramsSchema);

  if (!validated) {
    return next(error);
  }

  try {
    const data = await customerGet({
      idAccount: 1,
      idCustomer: validated.params.id,
    });

    res.json(successResponse(data));
  } catch (error: any) {
    if (error.number === 51000) {
      res.status(404).json(errorResponse(error.message));
    } else {
      next(StatusGeneralError);
    }
  }
}

/**
 * @api {get} /api/v1/internal/customer List Customers
 * @apiName ListCustomers
 * @apiGroup Customer
 * @apiVersion 1.0.0
 *
 * @apiDescription Lists customers with optional filters
 *
 * @apiParam {String} searchText Optional search text
 * @apiParam {Number} status Optional status filter
 * @apiParam {Date} dateStart Optional start date
 * @apiParam {Date} dateEnd Optional end date
 *
 * @apiSuccess {Array} customers List of customers
 */
export async function listHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'READ' }]);

  const querySchema = z.object({
    searchText: z.string().optional(),
    status: z.coerce.number().int().min(1).max(3).optional(),
    dateStart: z.coerce.date().optional(),
    dateEnd: z.coerce.date().optional(),
  });

  const [validated, error] = await operation.read(req, querySchema);

  if (!validated) {
    return next(error);
  }

  try {
    const data = await customerList({
      idAccount: 1,
      ...validated.params,
    });

    res.json(successResponse(data));
  } catch (error: any) {
    next(StatusGeneralError);
  }
}

/**
 * @api {put} /api/v1/internal/customer/:id Update Customer
 * @apiName UpdateCustomer
 * @apiGroup Customer
 * @apiVersion 1.0.0
 *
 * @apiDescription Updates customer information
 *
 * @apiParam {Number} id Customer identifier
 * @apiParam {Object} data Customer data to update
 */
export async function putHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'UPDATE' }]);

  const paramsSchema = z.object({
    id: zFK,
  });

  const bodySchema = z.object({
    name: zString.min(5).max(150),
    phone: zPhone,
    residentialZipCode: zCEP,
    residentialStreet: zString.max(150),
    residentialNumber: zString.max(10),
    residentialComplement: z.string().max(50).nullable(),
    residentialNeighborhood: zString.max(100),
    residentialCity: zString.max(100),
    residentialState: zString.length(2),
    workZipCode: zCEP,
    workStreet: zString.max(150),
    workNumber: zString.max(10),
    workComplement: z.string().max(50).nullable(),
    workNeighborhood: zString.max(100),
    workCity: zString.max(100),
    workState: zString.length(2),
    observations: z.string().max(500),
    referredBy: z.string().max(150).nullable(),
    pixKeyType: z.coerce.number().int().min(1).max(4),
    pixKey: zString.max(100),
  });

  const [validated, error] = await operation.update(req, {
    ...paramsSchema.shape,
    ...bodySchema.shape,
  });

  if (!validated) {
    return next(error);
  }

  try {
    await customerUpdate({
      idAccount: 1,
      idCustomer: validated.params.id,
      idUser: 1,
      ...validated.params,
    });

    res.json(successResponse({ success: true }));
  } catch (error: any) {
    if (error.number === 51000) {
      res.status(400).json(errorResponse(error.message));
    } else {
      next(StatusGeneralError);
    }
  }
}

/**
 * @api {delete} /api/v1/internal/customer/:id Delete Customer
 * @apiName DeleteCustomer
 * @apiGroup Customer
 * @apiVersion 1.0.0
 *
 * @apiDescription Soft deletes a customer
 *
 * @apiParam {Number} id Customer identifier
 * @apiParam {String} reason Deletion reason
 */
export async function deleteHandler(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'DELETE' }]);

  const paramsSchema = z.object({
    id: zFK,
  });

  const bodySchema = z.object({
    reason: zString.min(10, 'reasonMinimumLength').max(500),
  });

  const [validated, error] = await operation.delete(req, {
    ...paramsSchema.shape,
    ...bodySchema.shape,
  });

  if (!validated) {
    return next(error);
  }

  try {
    await customerDelete({
      idAccount: 1,
      idCustomer: validated.params.id,
      idUser: 1,
      reason: validated.params.reason,
    });

    res.json(successResponse({ success: true }));
  } catch (error: any) {
    if (error.number === 51000) {
      res.status(400).json(errorResponse(error.message));
    } else {
      next(StatusGeneralError);
    }
  }
}
