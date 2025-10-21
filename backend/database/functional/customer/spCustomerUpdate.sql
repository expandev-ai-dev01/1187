/**
 * @summary
 * Updates customer information and registers changes in history.
 *
 * @procedure spCustomerUpdate
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - PUT /api/v1/internal/customer/:id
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
 *   - Description: User performing the update
 *
 * @param {NVARCHAR(150)} name
 *   - Required: Yes
 *   - Description: Customer full name
 *
 * @param {VARCHAR(11)} phone
 *   - Required: Yes
 *   - Description: Customer phone number
 *
 * @param {VARCHAR(8)} residentialZipCode
 *   - Required: Yes
 *   - Description: Residential ZIP code
 *
 * @param {NVARCHAR(150)} residentialStreet
 *   - Required: Yes
 *   - Description: Residential street
 *
 * @param {VARCHAR(10)} residentialNumber
 *   - Required: Yes
 *   - Description: Residential number
 *
 * @param {NVARCHAR(50)} residentialComplement
 *   - Required: No
 *   - Description: Residential complement
 *
 * @param {NVARCHAR(100)} residentialNeighborhood
 *   - Required: Yes
 *   - Description: Residential neighborhood
 *
 * @param {NVARCHAR(100)} residentialCity
 *   - Required: Yes
 *   - Description: Residential city
 *
 * @param {VARCHAR(2)} residentialState
 *   - Required: Yes
 *   - Description: Residential state
 *
 * @param {VARCHAR(8)} workZipCode
 *   - Required: Yes
 *   - Description: Work ZIP code
 *
 * @param {NVARCHAR(150)} workStreet
 *   - Required: Yes
 *   - Description: Work street
 *
 * @param {VARCHAR(10)} workNumber
 *   - Required: Yes
 *   - Description: Work number
 *
 * @param {NVARCHAR(50)} workComplement
 *   - Required: No
 *   - Description: Work complement
 *
 * @param {NVARCHAR(100)} workNeighborhood
 *   - Required: Yes
 *   - Description: Work neighborhood
 *
 * @param {NVARCHAR(100)} workCity
 *   - Required: Yes
 *   - Description: Work city
 *
 * @param {VARCHAR(2)} workState
 *   - Required: Yes
 *   - Description: Work state
 *
 * @param {NVARCHAR(500)} observations
 *   - Required: No
 *   - Description: Observations
 *
 * @param {NVARCHAR(150)} referredBy
 *   - Required: No
 *   - Description: Referred by
 *
 * @param {INT} pixKeyType
 *   - Required: Yes
 *   - Description: PIX key type
 *
 * @param {NVARCHAR(100)} pixKey
 *   - Required: Yes
 *   - Description: PIX key
 *
 * @testScenarios
 * - Valid update with all parameters
 * - Customer not found
 * - Validation failures
 * - History registration
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerUpdate]
  @idAccount INTEGER,
  @idCustomer INTEGER,
  @idUser INTEGER,
  @name NVARCHAR(150),
  @phone VARCHAR(11),
  @residentialZipCode VARCHAR(8),
  @residentialStreet NVARCHAR(150),
  @residentialNumber VARCHAR(10),
  @residentialComplement NVARCHAR(50),
  @residentialNeighborhood NVARCHAR(100),
  @residentialCity NVARCHAR(100),
  @residentialState VARCHAR(2),
  @workZipCode VARCHAR(8),
  @workStreet NVARCHAR(150),
  @workNumber VARCHAR(10),
  @workComplement NVARCHAR(50),
  @workNeighborhood NVARCHAR(100),
  @workCity NVARCHAR(100),
  @workState VARCHAR(2),
  @observations NVARCHAR(500),
  @referredBy NVARCHAR(150),
  @pixKeyType INTEGER,
  @pixKey NVARCHAR(100)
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
     * @rule {fn-audit-trail} Track changes for audit
     */
    BEGIN TRAN;

      UPDATE [functional].[customer]
      SET
        [name] = @name,
        [phone] = @phone,
        [residentialZipCode] = @residentialZipCode,
        [residentialStreet] = @residentialStreet,
        [residentialNumber] = @residentialNumber,
        [residentialComplement] = @residentialComplement,
        [residentialNeighborhood] = @residentialNeighborhood,
        [residentialCity] = @residentialCity,
        [residentialState] = @residentialState,
        [workZipCode] = @workZipCode,
        [workStreet] = @workStreet,
        [workNumber] = @workNumber,
        [workComplement] = @workComplement,
        [workNeighborhood] = @workNeighborhood,
        [workCity] = @workCity,
        [workState] = @workState,
        [observations] = @observations,
        [referredBy] = @referredBy,
        [pixKeyType] = @pixKeyType,
        [pixKey] = @pixKey,
        [dateModified] = GETUTCDATE()
      WHERE ([idAccount] = @idAccount)
        AND ([idCustomer] = @idCustomer);

      INSERT INTO [functional].[customerHistory] (
        [idAccount],
        [idCustomer],
        [changeType],
        [idUserChanged]
      )
      VALUES (
        @idAccount,
        @idCustomer,
        2,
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