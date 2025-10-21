/**
 * @summary
 * Deletes a customer reference contact (hard delete).
 *
 * @procedure spCustomerReferenceDelete
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - DELETE /api/v1/internal/customer/:id/reference/:idReference
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} idCustomerReference
 *   - Required: Yes
 *   - Description: Reference identifier
 *
 * @testScenarios
 * - Valid deletion
 * - Reference not found
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerReferenceDelete]
  @idAccount INTEGER,
  @idCustomerReference INTEGER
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

  IF (@idCustomerReference IS NULL)
  BEGIN
    ;THROW 51000, 'idCustomerReferenceRequired', 1;
  END;

  /**
   * @validation Reference exists
   * @throw {referenceNotFound}
   */
  IF NOT EXISTS (
    SELECT 1
    FROM [functional].[customerReference] cstRef
    WHERE (cstRef.[idAccount] = @idAccount)
      AND (cstRef.[idCustomerReference] = @idCustomerReference)
  )
  BEGIN
    ;THROW 51000, 'referenceNotFound', 1;
  END;

  /**
   * @rule {fn-hard-delete} Hard delete for reference data
   */
  DELETE FROM [functional].[customerReference]
  WHERE ([idAccount] = @idAccount)
    AND ([idCustomerReference] = @idCustomerReference);
END;
GO