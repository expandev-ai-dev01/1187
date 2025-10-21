/**
 * @summary
 * Updates customer status (Active, Inactive, Blocked) with reason tracking.
 *
 * @procedure spCustomerUpdateStatus
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - PATCH /api/v1/internal/customer/:id/status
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
 * @param {INT} idUser
 *   - Required: Yes
 *   - Description: User performing the status change
 *
 * @param {INT} status
 *   - Required: Yes
 *   - Description: New status (1=Active, 2=Inactive, 3=Blocked)
 *
 * @param {NVARCHAR(500)} reason
 *   - Required: Yes for Inactive/Blocked
 *   - Description: Reason for status change
 *
 * @testScenarios
 * - Change to inactive with reason
 * - Change to blocked with reason
 * - Reactivate customer
 * - Missing reason for inactive/blocked
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerUpdateStatus]
  @idAccount INTEGER,
  @idCustomer INTEGER,
  @idUser INTEGER,
  @status INTEGER,
  @reason NVARCHAR(500) = NULL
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

  IF (@idUser IS NULL)
  BEGIN
    ;THROW 51000, 'idUserRequired', 1;
  END;

  IF (@status IS NULL OR @status NOT BETWEEN 1 AND 3)
  BEGIN
    ;THROW 51000, 'statusInvalid', 1;
  END;

  /**
   * @validation Reason required for inactive/blocked
   * @throw {reasonRequired}
   */
  IF (@status IN (2, 3) AND (@reason IS NULL OR LEN(LTRIM(RTRIM(@reason))) < 10))
  BEGIN
    ;THROW 51000, 'reasonRequiredForInactiveOrBlocked', 1;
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

  BEGIN TRY
    /**
     * @rule {fn-status-management} Update status with audit trail
     */
    BEGIN TRAN;

      DECLARE @changeType INTEGER;

      SET @changeType = CASE
        WHEN @status = 2 THEN 3
        WHEN @status = 3 THEN 4
        WHEN @status = 1 THEN 5
        ELSE 2
      END;

      UPDATE [functional].[customer]
      SET
        [status] = @status,
        [dateModified] = GETUTCDATE()
      WHERE ([idAccount] = @idAccount)
        AND ([idCustomer] = @idCustomer);

      INSERT INTO [functional].[customerHistory] (
        [idAccount],
        [idCustomer],
        [changeType],
        [reason],
        [idUserChanged]
      )
      VALUES (
        @idAccount,
        @idCustomer,
        @changeType,
        @reason,
        @idUser
      );

    COMMIT TRAN;
  END TRY
  BEGIN CATCH
    ROLLBACK TRAN;
    THROW;
  END CATCH;
END;
GO