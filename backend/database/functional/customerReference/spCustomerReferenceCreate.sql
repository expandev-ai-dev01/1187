/**
 * @summary
 * Creates a new customer reference contact.
 *
 * @procedure spCustomerReferenceCreate
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - POST /api/v1/internal/customer/:id/reference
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
 * @param {NVARCHAR(150)} name
 *   - Required: Yes
 *   - Description: Reference contact name
 *
 * @param {VARCHAR(11)} phone
 *   - Required: Yes
 *   - Description: Reference contact phone
 *
 * @param {INT} relationship
 *   - Required: Yes
 *   - Description: Relationship type (1=Family, 2=Friend, 3=Coworker, 4=Neighbor, 5=Other)
 *
 * @param {NVARCHAR(200)} observation
 *   - Required: No
 *   - Description: Additional observations
 *
 * @returns {INT} idCustomerReference - Created reference identifier
 *
 * @testScenarios
 * - Valid creation
 * - Maximum 5 references per customer
 * - Phone cannot be same as customer
 * - Phone cannot be duplicate among references
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerReferenceCreate]
  @idAccount INTEGER,
  @idCustomer INTEGER,
  @name NVARCHAR(150),
  @phone VARCHAR(11),
  @relationship INTEGER,
  @observation NVARCHAR(200) = NULL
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

  IF (@name IS NULL OR LEN(LTRIM(RTRIM(@name))) < 5)
  BEGIN
    ;THROW 51000, 'nameMinimumLength', 1;
  END;

  IF (@phone IS NULL OR LEN(@phone) < 10)
  BEGIN
    ;THROW 51000, 'phoneInvalid', 1;
  END;

  IF (@relationship IS NULL OR @relationship NOT BETWEEN 1 AND 5)
  BEGIN
    ;THROW 51000, 'relationshipInvalid', 1;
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
   * @validation Maximum 5 references
   * @throw {maximumReferencesReached}
   */
  IF (
    SELECT COUNT(*)
    FROM [functional].[customerReference] cstRef
    WHERE (cstRef.[idAccount] = @idAccount)
      AND (cstRef.[idCustomer] = @idCustomer)
  ) >= 5
  BEGIN
    ;THROW 51000, 'maximumReferencesReached', 1;
  END;

  /**
   * @validation Phone cannot be same as customer
   * @throw {phoneCannotBeSameAsCustomer}
   */
  IF EXISTS (
    SELECT 1
    FROM [functional].[customer] cst
    WHERE (cst.[idAccount] = @idAccount)
      AND (cst.[idCustomer] = @idCustomer)
      AND (cst.[phone] = @phone)
  )
  BEGIN
    ;THROW 51000, 'phoneCannotBeSameAsCustomer', 1;
  END;

  /**
   * @validation Phone cannot be duplicate
   * @throw {phoneDuplicate}
   */
  IF EXISTS (
    SELECT 1
    FROM [functional].[customerReference] cstRef
    WHERE (cstRef.[idAccount] = @idAccount)
      AND (cstRef.[idCustomer] = @idCustomer)
      AND (cstRef.[phone] = @phone)
  )
  BEGIN
    ;THROW 51000, 'phoneDuplicateInReferences', 1;
  END;

  DECLARE @idCustomerReference INTEGER;

  INSERT INTO [functional].[customerReference] (
    [idAccount],
    [idCustomer],
    [name],
    [phone],
    [relationship],
    [observation]
  )
  VALUES (
    @idAccount,
    @idCustomer,
    @name,
    @phone,
    @relationship,
    @observation
  );

  SET @idCustomerReference = SCOPE_IDENTITY();

  /**
   * @output {ReferenceCreated, 1, 1}
   * @column {INT} idCustomerReference
   * - Description: Created reference identifier
   */
  SELECT @idCustomerReference AS [idCustomerReference];
END;
GO