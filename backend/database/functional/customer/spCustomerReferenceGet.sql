/**
 * @summary
 * Retrieves a specific customer reference contact by ID.
 *
 * @procedure spCustomerReferenceGet
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/customer-reference/:id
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
 * @returns {ReferenceData} Complete reference information
 *
 * @testScenarios
 * - Valid retrieval with existing reference
 * - Reference not found scenario
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerReferenceGet]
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
   * @output {ReferenceData, 1, n}
   * @column {INT} idCustomerReference - Reference identifier
   * @column {INT} idCustomer - Customer identifier
   * @column {NVARCHAR} name - Reference name
   * @column {VARCHAR} phone - Reference phone
   * @column {INT} relationship - Relationship type
   * @column {NVARCHAR} observation - Observations
   * @column {DATETIME2} dateCreated - Creation date
   */
  SELECT
    cstRef.[idCustomerReference],
    cstRef.[idCustomer],
    cstRef.[name],
    cstRef.[phone],
    cstRef.[relationship],
    cstRef.[observation],
    cstRef.[dateCreated]
  FROM [functional].[customerReference] cstRef
  WHERE (cstRef.[idAccount] = @idAccount)
    AND (cstRef.[idCustomerReference] = @idCustomerReference);
END;
GO