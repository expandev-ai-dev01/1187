/**
 * @summary
 * Creates a new customer notification record.
 *
 * @procedure spCustomerNotificationCreate
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - POST /api/v1/internal/customer/:id/notification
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
 * @param {INT} notificationType
 *   - Required: Yes
 *   - Description: Notification type (1=SMS, 2=Email, 3=WhatsApp)
 *
 * @param {NVARCHAR(MAX)} message
 *   - Required: Yes
 *   - Description: Notification message content
 *
 * @returns {INT} idCustomerNotification - Created notification identifier
 *
 * @testScenarios
 * - Valid creation with all parameters
 * - Customer not found
 * - Invalid notification type
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerNotificationCreate]
  @idAccount INTEGER,
  @idCustomer INTEGER,
  @notificationType INTEGER,
  @message NVARCHAR(MAX)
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

  IF (@notificationType IS NULL OR @notificationType NOT BETWEEN 1 AND 3)
  BEGIN
    ;THROW 51000, 'notificationTypeInvalid', 1;
  END;

  IF (@message IS NULL OR LEN(LTRIM(RTRIM(@message))) = 0)
  BEGIN
    ;THROW 51000, 'messageRequired', 1;
  END;

  /**
   * @validation Customer exists
   * @throw {customerNotFound}
   */
  IF NOT EXISTS (
    SELECT 1
    FROM [functional].[customer] cst
    WHERE (cst.[idAccount] = @idAccount)
      AND (cst.[idCustomer] = @idCustomer)
      AND (cst.[deleted] = 0)
  )
  BEGIN
    ;THROW 51000, 'customerNotFound', 1;
  END;

  DECLARE @idCustomerNotification INTEGER;

  /**
   * @rule {fn-notification-create} Create notification record with pending status
   */
  INSERT INTO [functional].[customerNotification] (
    [idAccount],
    [idCustomer],
    [notificationType],
    [message],
    [sendStatus]
  )
  VALUES (
    @idAccount,
    @idCustomer,
    @notificationType,
    @message,
    0
  );

  SET @idCustomerNotification = SCOPE_IDENTITY();

  /**
   * @output {NotificationCreated, 1, 1}
   * @column {INT} idCustomerNotification
   * - Description: Created notification identifier
   */
  SELECT @idCustomerNotification AS [idCustomerNotification];
END;
GO