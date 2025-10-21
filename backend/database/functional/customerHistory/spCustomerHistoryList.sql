/**
 * @summary
 * Lists all history records for a specific customer.
 *
 * @procedure spCustomerHistoryList
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - GET /api/v1/internal/customer/:id/history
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
 * @returns {HistoryList} List of customer history records
 *
 * @testScenarios
 * - List all history for customer
 * - Empty list when no history
 * - Ordered by date descending
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerHistoryList]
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
   * @output {HistoryList, n, n}
   * @column {INT} idCustomerHistory - History record identifier
   * @column {INT} changeType - Type of change (1-5)
   * @column {NVARCHAR} fieldChanged - Field that was changed
   * @column {NVARCHAR} previousValue - Previous value
   * @column {NVARCHAR} newValue - New value
   * @column {NVARCHAR} reason - Reason for change
   * @column {DATETIME2} dateChanged - Change date
   * @column {INT} idUserChanged - User who made the change
   */
  SELECT
    cstHst.[idCustomerHistory],
    cstHst.[changeType],
    cstHst.[fieldChanged],
    cstHst.[previousValue],
    cstHst.[newValue],
    cstHst.[reason],
    cstHst.[dateChanged],
    cstHst.[idUserChanged]
  FROM [functional].[customerHistory] cstHst
  WHERE (cstHst.[idAccount] = @idAccount)
    AND (cstHst.[idCustomer] = @idCustomer)
  ORDER BY cstHst.[dateChanged] DESC;
END;
GO