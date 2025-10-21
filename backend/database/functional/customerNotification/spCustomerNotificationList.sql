/**
 * @summary
 * Lists all notifications for a specific customer.
 *
 * @procedure spCustomerNotificationList
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/customer/:id/notification
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} idCustomer
 *   - Required: Yes
 *   - Description: Customer identifier
 *
 * @returns {NotificationList} List of customer notifications
 *
 * @testScenarios
 * - List all notifications for customer
 * - Empty list when no notifications
 * - Ordered by date descending
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerNotificationList]
  @idAccount INTEGER,
  @idCustomer INTEGER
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

  IF (@idCustomer IS NULL)
  BEGIN
    ;THROW 51000, 'idCustomerRequired', 1;
  END;

  /**
   * @output {NotificationList, n, n}
   * @column {INT} idCustomerNotification - Notification identifier
   * @column {INT} notificationType - Notification type
   * @column {NVARCHAR} message - Notification message
   * @column {INT} sendStatus - Send status
   * @column {DATETIME2} dateSent - Send date
   * @column {NVARCHAR} errorMessage - Error message if failed
   */
  SELECT
    cstNtf.[idCustomerNotification],
    cstNtf.[notificationType],
    cstNtf.[message],
    cstNtf.[sendStatus],
    cstNtf.[dateSent],
    cstNtf.[errorMessage]
  FROM [functional].[customerNotification] cstNtf
  WHERE (cstNtf.[idAccount] = @idAccount)
    AND (cstNtf.[idCustomer] = @idCustomer)
  ORDER BY cstNtf.[dateSent] DESC;
END;
GO