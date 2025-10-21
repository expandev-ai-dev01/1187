/**
 * @summary
 * Updates the status of a customer notification after send attempt.
 *
 * @procedure spCustomerNotificationUpdateStatus
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - PATCH /api/v1/internal/customer-notification/:id/status
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} idCustomerNotification
 *   - Required: Yes
 *   - Description: Notification identifier
 *
 * @param {INT} sendStatus
 *   - Required: Yes
 *   - Description: Send status (0=Pending, 1=Sent, 2=Failed)
 *
 * @param {NVARCHAR(500)} errorMessage
 *   - Required: No
 *   - Description: Error message if failed
 *
 * @testScenarios
 * - Update to sent status
 * - Update to failed status with error message
 * - Notification not found
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerNotificationUpdateStatus]
  @idAccount INTEGER,
  @idCustomerNotification INTEGER,
  @sendStatus INTEGER,
  @errorMessage NVARCHAR(500) = NULL
AS
BEGIN
  SET NOCOUNT ON;

  /**
   * @validation Required parameters
   * @throw {parameterRequired}
   */
  IF (@idAccount IS NULL)
  BEGIN
    ;THROW 51000, 'idAccountRequired', 1;
  END;

  IF (@idCustomerNotification IS NULL)
  BEGIN
    ;THROW 51000, 'idCustomerNotificationRequired', 1;
  END;

  IF (@sendStatus IS NULL OR @sendStatus NOT BETWEEN 0 AND 2)
  BEGIN
    ;THROW 51000, 'sendStatusInvalid', 1;
  END;

  /**
   * @validation Notification exists
   * @throw {notificationNotFound}
   */
  IF NOT EXISTS (
    SELECT 1
    FROM [functional].[customerNotification] cstNtf
    WHERE (cstNtf.[idAccount] = @idAccount)
      AND (cstNtf.[idCustomerNotification] = @idCustomerNotification)
  )
  BEGIN
    ;THROW 51000, 'notificationNotFound', 1;
  END;

  /**
   * @rule {fn-notification-status-update} Update notification status and timestamp
   */
  UPDATE [functional].[customerNotification]
  SET
    [sendStatus] = @sendStatus,
    [dateSent] = CASE WHEN @sendStatus IN (1, 2) THEN GETUTCDATE() ELSE [dateSent] END,
    [errorMessage] = @errorMessage
  WHERE ([idAccount] = @idAccount)
    AND ([idCustomerNotification] = @idCustomerNotification);
END;
GO