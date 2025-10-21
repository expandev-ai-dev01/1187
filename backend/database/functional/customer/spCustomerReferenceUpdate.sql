/**
 * @summary
 * Updates a customer reference contact.
 *
 * @procedure spCustomerReferenceUpdate
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - PUT /api/v1/internal/customer-reference/:id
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
 *   - Description: Relationship type (1-5)
 *
 * @param {NVARCHAR(200)} observation
 *   - Required: No
 *   - Description: Additional observations
 *
 * @testScenarios
 * - Valid update with all parameters
 * - Reference not found
 * - Phone cannot be same as customer
 * - Phone cannot be duplicate among references
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerReferenceUpdate]
  @idAccount INTEGER,
  @idCustomerReference INTEGER,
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

  IF (@idCustomerReference IS NULL)
  BEGIN
    ;THROW 51000, 'idCustomerReferenceRequired', 1;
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

  DECLARE @idCustomer INTEGER;

  SELECT @idCustomer = cstRef.[idCustomer]
  FROM [functional].[customerReference] cstRef
  WHERE (cstRef.[idAccount] = @idAccount)
    AND (cstRef.[idCustomerReference] = @idCustomerReference);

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
      AND (cstRef.[idCustomerReference] <> @idCustomerReference)
  )
  BEGIN
    ;THROW 51000, 'phoneDuplicateInReferences', 1;
  END;

  /**
   * @rule {fn-reference-update} Update reference contact information
   */
  UPDATE [functional].[customerReference]
  SET
    [name] = @name,
    [phone] = @phone,
    [relationship] = @relationship,
    [observation] = @observation
  WHERE ([idAccount] = @idAccount)
    AND ([idCustomerReference] = @idCustomerReference);
END;
GO