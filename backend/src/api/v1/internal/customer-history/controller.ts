/**
 * @summary
 * Customer history API controller.
 * Handles HTTP requests for customer history operations.
 *
 * @module api/v1/internal/customer-history/controller
 */

import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  CrudController,
  errorResponse,
  StatusGeneralError,
  successResponse,
} from '@/middleware/crud';
import { customerHistoryList } from '@/services/customer';
import { zFK } from '@/utils/zodValidation';

const securable = 'CUSTOMER';

/**
 * @api {get} /api/v1/internal/customer-history List History
 * @apiName ListCustomerHistory
 * @apiGroup CustomerHistory
 * @apiVersion 1.0.0
 *
 * @apiDescription Lists customer history records
 *
 * @apiParam {Number} idCustomer Customer identifier
 *
 * @apiSuccess {Array} history List of history records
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
    const data = await customerHistoryList({
      idAccount: 1,
      idCustomer: validated.params.idCustomer,
    });

    res.json(successResponse(data));
  } catch (error: any) {
    next(StatusGeneralError);
  }
}
