/**
 * @summary
 * Retrieves complete customer information including addresses and PIX data.
 *
 * @procedure spCustomerGet
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/customer/:id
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
 * @returns {CustomerData} Complete customer information
 *
 * @testScenarios
 * - Valid retrieval with existing customer
 * - Customer not found scenario
 * - Deleted customer not returned
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerGet]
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

  /**
   * @output {CustomerData, 1, n}
   * @column {INT} idCustomer - Customer identifier
   * @column {NVARCHAR} name - Customer name
   * @column {VARCHAR} phone - Customer phone
   * @column {VARCHAR} cpf - Customer CPF
   * @column {VARCHAR} residentialZipCode - Residential ZIP code
   * @column {NVARCHAR} residentialStreet - Residential street
   * @column {VARCHAR} residentialNumber - Residential number
   * @column {NVARCHAR} residentialComplement - Residential complement
   * @column {NVARCHAR} residentialNeighborhood - Residential neighborhood
   * @column {NVARCHAR} residentialCity - Residential city
   * @column {VARCHAR} residentialState - Residential state
   * @column {VARCHAR} workZipCode - Work ZIP code
   * @column {NVARCHAR} workStreet - Work street
   * @column {VARCHAR} workNumber - Work number
   * @column {NVARCHAR} workComplement - Work complement
   * @column {NVARCHAR} workNeighborhood - Work neighborhood
   * @column {NVARCHAR} workCity - Work city
   * @column {VARCHAR} workState - Work state
   * @column {NVARCHAR} incomeProofUrl - Income proof URL
   * @column {NVARCHAR} observations - Observations
   * @column {NVARCHAR} referredBy - Referred by
   * @column {INT} pixKeyType - PIX key type
   * @column {NVARCHAR} pixKey - PIX key
   * @column {INT} status - Customer status
   * @column {DATETIME2} dateCreated - Creation date
   * @column {DATETIME2} dateModified - Modification date
   */
  SELECT
    cst.[idCustomer],
    cst.[name],
    cst.[phone],
    cst.[cpf],
    cst.[residentialZipCode],
    cst.[residentialStreet],
    cst.[residentialNumber],
    cst.[residentialComplement],
    cst.[residentialNeighborhood],
    cst.[residentialCity],
    cst.[residentialState],
    cst.[workZipCode],
    cst.[workStreet],
    cst.[workNumber],
    cst.[workComplement],
    cst.[workNeighborhood],
    cst.[workCity],
    cst.[workState],
    cst.[incomeProofUrl],
    cst.[observations],
    cst.[referredBy],
    cst.[pixKeyType],
    cst.[pixKey],
    cst.[status],
    cst.[dateCreated],
    cst.[dateModified]
  FROM [functional].[customer] cst
  WHERE (cst.[idAccount] = @idAccount)
    AND (cst.[idCustomer] = @idCustomer)
    AND (cst.[deleted] = 0);
END;
GO