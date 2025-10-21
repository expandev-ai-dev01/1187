/**
 * @summary
 * Lists all reference contacts for a customer.
 *
 * @procedure spCustomerReferenceList
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/customer/:id/reference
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
 * @returns {ReferenceList} List of customer references
 *
 * @testScenarios
 * - List all references for customer
 * - Empty list when no references
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerReferenceList]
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
   * @output {ReferenceList, n, n}
   * @column {INT} idCustomerReference - Reference identifier
   * @column {NVARCHAR} name - Reference name
   * @column {VARCHAR} phone - Reference phone
   * @column {INT} relationship - Relationship type
   * @column {NVARCHAR} observation - Observations
   * @column {DATETIME2} dateCreated - Creation date
   */
  SELECT
    cstRef.[idCustomerReference],
    cstRef.[name],
    cstRef.[phone],
    cstRef.[relationship],
    cstRef.[observation],
    cstRef.[dateCreated]
  FROM [functional].[customerReference] cstRef
  WHERE (cstRef.[idAccount] = @idAccount)
    AND (cstRef.[idCustomer] = @idCustomer)
  ORDER BY cstRef.[dateCreated];
END;
GO