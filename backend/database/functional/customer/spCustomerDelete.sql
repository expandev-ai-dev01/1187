/**
 * @summary
 * Soft deletes a customer by setting deleted flag.
 *
 * @procedure spCustomerDelete
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - DELETE /api/v1/internal/customer/:id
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
 *   - Description: User performing the deletion
 *
 * @param {NVARCHAR(500)} reason
 *   - Required: Yes
 *   - Description: Reason for deletion
 *
 * @testScenarios
 * - Valid deletion with reason
 * - Customer not found
 * - Missing reason
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerDelete]
  @idAccount INTEGER,
  @idCustomer INTEGER,
  @idUser INTEGER,
  @reason NVARCHAR(500)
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

  IF (@reason IS NULL OR LEN(LTRIM(RTRIM(@reason))) < 10)
  BEGIN
    ;THROW 51000, 'reasonRequired', 1;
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
     * @rule {fn-soft-delete} Soft delete with audit trail
     */
    BEGIN TRAN;

      UPDATE [functional].[customer]
      SET
        [deleted] = 1,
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
        3,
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