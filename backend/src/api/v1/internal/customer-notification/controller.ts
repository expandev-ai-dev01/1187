/**
 * @summary
 * Customer notification API controller.
 * Handles HTTP requests for customer notification operations.
 *
 * @module api/v1/internal/customer-notification/controller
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
  customerNotificationCreate,
  customerNotificationList,
  customerNotificationUpdateStatus,
} from '@/services/customer';
import { zString, zFK } from '@/utils/zodValidation';

const securable = 'CUSTOMER';

/**
 * @api {post} /api/v1/internal/customer-notification Create Notification
 * @apiName CreateCustomerNotification
 * @apiGroup CustomerNotification
 * @apiVersion 1.0.0
 *
 * @apiDescription Creates a new customer notification
 *
 * @apiParam {Number} idCustomer Customer identifier
 * @apiParam {Number} notificationType Notification type (1-3)
 * @apiParam {String} message Notification message
 *
 * @apiSuccess {Number} idCustomerNotification Created notification ID
 */
export async function postHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'CREATE' }]);

  const bodySchema = z.object({
    idCustomer: zFK,
    notificationType: z.coerce.number().int().min(1).max(3),
    message: zString,
  });

  const [validated, error] = await operation.create(req, bodySchema);

  if (!validated) {
    return next(error);
  }

  try {
    const data = await customerNotificationCreate({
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
 * @api {get} /api/v1/internal/customer-notification List Notifications
 * @apiName ListCustomerNotifications
 * @apiGroup CustomerNotification
 * @apiVersion 1.0.0
 *
 * @apiDescription Lists customer notifications
 *
 * @apiParam {Number} idCustomer Customer identifier
 *
 * @apiSuccess {Array} notifications List of notifications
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
    const data = await customerNotificationList({
      idAccount: 1,
      idCustomer: validated.params.idCustomer,
    });

    res.json(successResponse(data));
  } catch (error: any) {
    next(StatusGeneralError);
  }
}

/**
 * @api {patch} /api/v1/internal/customer-notification/:id/status Update Status
 * @apiName UpdateNotificationStatus
 * @apiGroup CustomerNotification
 * @apiVersion 1.0.0
 *
 * @apiDescription Updates notification send status
 *
 * @apiParam {Number} id Notification identifier
 * @apiParam {Number} sendStatus Send status (0-2)
 * @apiParam {String} errorMessage Error message if failed
 */
export async function patchHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  const operation = new CrudController([{ securable, permission: 'UPDATE' }]);

  const paramsSchema = z.object({
    id: zFK,
  });

  const bodySchema = z.object({
    sendStatus: z.coerce.number().int().min(0).max(2),
    errorMessage: z.string().max(500).nullable(),
  });

  const [validated, error] = await operation.update(req, {
    ...paramsSchema.shape,
    ...bodySchema.shape,
  });

  if (!validated) {
    return next(error);
  }

  try {
    await customerNotificationUpdateStatus({
      idAccount: 1,
      idCustomerNotification: validated.params.id,
      sendStatus: validated.params.sendStatus,
      errorMessage: validated.params.errorMessage,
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
