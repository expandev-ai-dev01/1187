/**
 * @summary
 * Lists customers with filtering options by name, CPF, phone, status, and date range.
 *
 * @procedure spCustomerList
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/customer
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {NVARCHAR(150)} searchText
 *   - Required: No
 *   - Description: Text to search in name, CPF, or phone
 *
 * @param {INT} status
 *   - Required: No
 *   - Description: Filter by customer status (1=Active, 2=Inactive, 3=Blocked)
 *
 * @param {DATE} dateStart
 *   - Required: No
 *   - Description: Start date for creation date filter
 *
 * @param {DATE} dateEnd
 *   - Required: No
 *   - Description: End date for creation date filter
 *
 * @returns {CustomerList} List of customers matching filters
 *
 * @testScenarios
 * - List all customers without filters
 * - Filter by name
 * - Filter by CPF
 * - Filter by phone
 * - Filter by status
 * - Filter by date range
 * - Combined filters
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerList]
  @idAccount INTEGER,
  @searchText NVARCHAR(150) = NULL,
  @status INTEGER = NULL,
  @dateStart DATE = NULL,
  @dateEnd DATE = NULL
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

  /**
   * @validation Date range
   * @throw {invalidDateRange}
   */
  IF (@dateStart IS NOT NULL AND @dateEnd IS NOT NULL AND @dateEnd < @dateStart)
  BEGIN
    ;THROW 51000, 'dateEndMustBeGreaterThanDateStart', 1;
  END;

  /**
   * @output {CustomerList, n, n}
   * @column {INT} idCustomer - Customer identifier
   * @column {NVARCHAR} name - Customer name
   * @column {VARCHAR} phone - Customer phone
   * @column {VARCHAR} cpf - Customer CPF
   * @column {INT} status - Customer status
   * @column {DATETIME2} dateCreated - Creation date
   * @column {INT} referenceCount - Number of references
   */
  SELECT
    cst.[idCustomer],
    cst.[name],
    cst.[phone],
    cst.[cpf],
    cst.[status],
    cst.[dateCreated],
    (
      SELECT COUNT(*)
      FROM [functional].[customerReference] cstRef
      WHERE (cstRef.[idAccount] = cst.[idAccount])
        AND (cstRef.[idCustomer] = cst.[idCustomer])
    ) AS [referenceCount]
  FROM [functional].[customer] cst
  WHERE (cst.[idAccount] = @idAccount)
    AND (cst.[deleted] = 0)
    AND (
      @searchText IS NULL
      OR cst.[name] LIKE '%' + @searchText + '%'
      OR cst.[cpf] LIKE '%' + @searchText + '%'
      OR cst.[phone] LIKE '%' + @searchText + '%'
    )
    AND (@status IS NULL OR cst.[status] = @status)
    AND (@dateStart IS NULL OR CAST(cst.[dateCreated] AS DATE) >= @dateStart)
    AND (@dateEnd IS NULL OR CAST(cst.[dateCreated] AS DATE) <= @dateEnd)
  ORDER BY cst.[dateCreated] DESC;
END;
GO