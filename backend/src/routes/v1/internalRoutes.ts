import { Router } from 'express';
import * as customerController from '@/api/v1/internal/customer/controller';
import * as customerReferenceController from '@/api/v1/internal/customer-reference/controller';
import * as customerHistoryController from '@/api/v1/internal/customer-history/controller';
import * as customerNotificationController from '@/api/v1/internal/customer-notification/controller';

/**
 * @summary
 * Internal (authenticated) API routes configuration.
 * Handles business feature endpoints requiring authentication.
 *
 * @module routes/v1/internalRoutes
 */

const router = Router();

// Customer routes
router.get('/customer', customerController.listHandler);
router.post('/customer', customerController.postHandler);
router.get('/customer/:id', customerController.getHandler);
router.put('/customer/:id', customerController.putHandler);
router.delete('/customer/:id', customerController.deleteHandler);

// Customer reference routes
router.get('/customer-reference', customerReferenceController.listHandler);
router.post('/customer-reference', customerReferenceController.postHandler);
router.get('/customer-reference/:id', customerReferenceController.getHandler);
router.put('/customer-reference/:id', customerReferenceController.putHandler);
router.delete('/customer-reference/:id', customerReferenceController.deleteHandler);

// Customer history routes
router.get('/customer-history', customerHistoryController.listHandler);

// Customer notification routes
router.get('/customer-notification', customerNotificationController.listHandler);
router.post('/customer-notification', customerNotificationController.postHandler);
router.patch('/customer-notification/:id/status', customerNotificationController.patchHandler);

export default router;
