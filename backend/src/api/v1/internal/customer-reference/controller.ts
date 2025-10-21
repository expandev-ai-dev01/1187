/**
 * @summary
 * Customer reference API controller.
 * Handles HTTP requests for customer reference contact operations.
 *
 * @module api/v1/internal/customer-reference/controller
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
  customerReferenceCreate,
  customerReferenceGet,
  customerReferenceList,
  customerReferenceUpdate,
  customerReferenceDelete,
} from '@/services/customer';
import { zString, zFK, zPhone } from '@/utils/zodValidation';

const securable = 'CUSTOMER';

/**
 * @api {post} /api/v1/internal/customer-reference Create Reference
 * @apiName CreateCustomerReference
 * @apiGroup CustomerReference
 * @apiVersion 1.0.0
 *
 * @apiDescription Creates a new customer reference contact
 *
 * @apiParam {Number} idCustomer Customer identifier
 * @apiParam {String} name Reference name
 * @apiParam {String} phone Reference phone
 * @apiParam {Number} relationship Relationship type (1-5)
 * @apiParam {String} observation Additional observations
 *
 * @apiSuccess {Number} idCustomerReference Created reference ID
 */
export async function postHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'CREATE' }]);

  const bodySchema = z.object({
    idCustomer: zFK,
    name: zString.min(5, 'nameMinimumLength').max(150, 'nameMaximumLength'),
    phone: zPhone,
    relationship: z.coerce.number().int().min(1).max(5),
    observation: z.string().max(200).nullable(),
  });

  const [validated, error] = await operation.create(req, bodySchema);

  if (!validated) {
    return next(error);
  }

  try {
    const data = await customerReferenceCreate({
      idAccount: 1,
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
 * @api {get} /api/v1/internal/customer-reference/:id Get Reference
 * @apiName GetCustomerReference
 * @apiGroup CustomerReference
 * @apiVersion 1.0.0
 *
 * @apiDescription Retrieves a specific customer reference contact
 *
 * @apiParam {Number} id Reference identifier
 *
 * @apiSuccess {Object} reference Complete reference data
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
    const data = await customerReferenceGet({
      idAccount: 1,
      idCustomerReference: validated.params.id,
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
 * @api {get} /api/v1/internal/customer-reference List References
 * @apiName ListCustomerReferences
 * @apiGroup CustomerReference
 * @apiVersion 1.0.0
 *
 * @apiDescription Lists customer reference contacts
 *
 * @apiParam {Number} idCustomer Customer identifier
 *
 * @apiSuccess {Array} references List of references
 */
export async function listHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'READ' }]);

  const querySchema = z.object({
    idCustomer: zFK,
  });

  const [validated, error] = await operation.read(req, querySchema);

  if (!validated) {
    return next(error);
  }

  try {
    const data = await customerReferenceList({
      idAccount: 1,
      idCustomer: validated.params.idCustomer,
    });

    res.json(successResponse(data));
  } catch (error: any) {
    next(StatusGeneralError);
  }
}

/**
 * @api {put} /api/v1/internal/customer-reference/:id Update Reference
 * @apiName UpdateCustomerReference
 * @apiGroup CustomerReference
 * @apiVersion 1.0.0
 *
 * @apiDescription Updates a customer reference contact
 *
 * @apiParam {Number} id Reference identifier
 * @apiParam {Object} data Reference data to update
 */
export async function putHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'UPDATE' }]);

  const paramsSchema = z.object({
    id: zFK,
  });

  const bodySchema = z.object({
    name: zString.min(5).max(150),
    phone: zPhone,
    relationship: z.coerce.number().int().min(1).max(5),
    observation: z.string().max(200).nullable(),
  });

  const [validated, error] = await operation.update(req, {
    ...paramsSchema.shape,
    ...bodySchema.shape,
  });

  if (!validated) {
    return next(error);
  }

  try {
    await customerReferenceUpdate({
      idAccount: 1,
      idCustomerReference: validated.params.id,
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
 * @api {delete} /api/v1/internal/customer-reference/:id Delete Reference
 * @apiName DeleteCustomerReference
 * @apiGroup CustomerReference
 * @apiVersion 1.0.0
 *
 * @apiDescription Deletes a customer reference contact
 *
 * @apiParam {Number} id Reference identifier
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

  const [validated, error] = await operation.delete(req, paramsSchema);

  if (!validated) {
    return next(error);
  }

  try {
    await customerReferenceDelete({
      idAccount: 1,
      idCustomerReference: validated.params.id,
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
