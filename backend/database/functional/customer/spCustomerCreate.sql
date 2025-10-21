/**
 * @summary
 * Creates a new customer with complete registration data including addresses,
 * PIX information, and income proof document.
 *
 * @procedure spCustomerCreate
 * @schema functional
 * @type stored-procedure
 *
 * @endpoints
 * - POST /api/v1/internal/customer
 *
 * @parameters
 * @param {INT} idAccount
 *   - Required: Yes
 *   - Description: Account identifier
 *
 * @param {INT} idUser
 *   - Required: Yes
 *   - Description: User creating the customer
 *
 * @param {NVARCHAR(150)} name
 *   - Required: Yes
 *   - Description: Customer full name
 *
 * @param {VARCHAR(11)} phone
 *   - Required: Yes
 *   - Description: Customer phone number (only digits)
 *
 * @param {VARCHAR(11)} cpf
 *   - Required: Yes
 *   - Description: Customer CPF (only digits)
 *
 * @param {VARCHAR(8)} residentialZipCode
 *   - Required: Yes
 *   - Description: Residential address ZIP code
 *
 * @param {NVARCHAR(150)} residentialStreet
 *   - Required: Yes
 *   - Description: Residential street name
 *
 * @param {VARCHAR(10)} residentialNumber
 *   - Required: Yes
 *   - Description: Residential address number
 *
 * @param {NVARCHAR(50)} residentialComplement
 *   - Required: No
 *   - Description: Residential address complement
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
 *   - Description: Residential state (UF)
 *
 * @param {VARCHAR(8)} workZipCode
 *   - Required: Yes
 *   - Description: Work address ZIP code
 *
 * @param {NVARCHAR(150)} workStreet
 *   - Required: Yes
 *   - Description: Work street name
 *
 * @param {VARCHAR(10)} workNumber
 *   - Required: Yes
 *   - Description: Work address number
 *
 * @param {NVARCHAR(50)} workComplement
 *   - Required: No
 *   - Description: Work address complement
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
 *   - Description: Work state (UF)
 *
 * @param {NVARCHAR(500)} incomeProofUrl
 *   - Required: Yes
 *   - Description: URL of income proof document
 *
 * @param {NVARCHAR(500)} observations
 *   - Required: No
 *   - Description: Additional observations
 *
 * @param {NVARCHAR(150)} referredBy
 *   - Required: No
 *   - Description: Name of person who referred the customer
 *
 * @param {INT} pixKeyType
 *   - Required: Yes
 *   - Description: PIX key type (1=CPF, 2=Email, 3=Phone, 4=Random)
 *
 * @param {NVARCHAR(100)} pixKey
 *   - Required: Yes
 *   - Description: PIX key value
 *
 * @returns {INT} idCustomer - Created customer identifier
 *
 * @testScenarios
 * - Valid creation with all required parameters
 * - CPF uniqueness validation
 * - Name length validation
 * - Phone format validation
 * - ZIP code validation
 * - PIX key validation by type
 */
CREATE OR ALTER PROCEDURE [functional].[spCustomerCreate]
  @idAccount INTEGER,
  @idUser INTEGER,
  @name NVARCHAR(150),
  @phone VARCHAR(11),
  @cpf VARCHAR(11),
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
  @incomeProofUrl NVARCHAR(500),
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

  IF (@idUser IS NULL)
  BEGIN
    ;THROW 51000, 'idUserRequired', 1;
  END;

  IF (@name IS NULL OR LEN(LTRIM(RTRIM(@name))) < 5)
  BEGIN
    ;THROW 51000, 'nameMinimumLength', 1;
  END;

  IF (LEN(@name) > 150)
  BEGIN
    ;THROW 51000, 'nameMaximumLength', 1;
  END;

  IF (@phone IS NULL OR LEN(@phone) < 10)
  BEGIN
    ;THROW 51000, 'phoneInvalid', 1;
  END;

  IF (@cpf IS NULL OR LEN(@cpf) <> 11)
  BEGIN
    ;THROW 51000, 'cpfInvalid', 1;
  END;

  /**
   * @validation CPF uniqueness
   * @throw {cpfAlreadyExists}
   */
  IF EXISTS (
    SELECT 1
    FROM [functional].[customer] cst
    WHERE (cst.[idAccount] = @idAccount)
      AND (cst.[cpf] = @cpf)
      AND (cst.[deleted] = 0)
  )
  BEGIN
    ;THROW 51000, 'cpfAlreadyExists', 1;
  END;

  /**
   * @validation ZIP code format
   * @throw {zipCodeInvalid}
   */
  IF (@residentialZipCode IS NULL OR LEN(@residentialZipCode) <> 8)
  BEGIN
    ;THROW 51000, 'residentialZipCodeInvalid', 1;
  END;

  IF (@workZipCode IS NULL OR LEN(@workZipCode) <> 8)
  BEGIN
    ;THROW 51000, 'workZipCodeInvalid', 1;
  END;

  /**
   * @validation PIX key type and format
   * @throw {pixKeyInvalid}
   */
  IF (@pixKeyType IS NULL OR @pixKeyType NOT BETWEEN 1 AND 4)
  BEGIN
    ;THROW 51000, 'pixKeyTypeInvalid', 1;
  END;

  IF (@pixKey IS NULL OR LEN(LTRIM(RTRIM(@pixKey))) = 0)
  BEGIN
    ;THROW 51000, 'pixKeyRequired', 1;
  END;

  BEGIN TRY
    /**
     * @rule {db-multi-tenancy,fn-customer-registration} Insert customer with account isolation
     */
    BEGIN TRAN;

      DECLARE @idCustomer INTEGER;

      INSERT INTO [functional].[customer] (
        [idAccount],
        [name],
        [phone],
        [cpf],
        [residentialZipCode],
        [residentialStreet],
        [residentialNumber],
        [residentialComplement],
        [residentialNeighborhood],
        [residentialCity],
        [residentialState],
        [workZipCode],
        [workStreet],
        [workNumber],
        [workComplement],
        [workNeighborhood],
        [workCity],
        [workState],
        [incomeProofUrl],
        [observations],
        [referredBy],
        [pixKeyType],
        [pixKey],
        [status],
        [idUserCreated]
      )
      VALUES (
        @idAccount,
        @name,
        @phone,
        @cpf,
        @residentialZipCode,
        @residentialStreet,
        @residentialNumber,
        @residentialComplement,
        @residentialNeighborhood,
        @residentialCity,
        @residentialState,
        @workZipCode,
        @workStreet,
        @workNumber,
        @workComplement,
        @workNeighborhood,
        @workCity,
        @workState,
        @incomeProofUrl,
        @observations,
        @referredBy,
        @pixKeyType,
        @pixKey,
        1,
        @idUser
      );

      SET @idCustomer = SCOPE_IDENTITY();

      /**
       * @rule {fn-audit-trail} Register creation in history
       */
      INSERT INTO [functional].[customerHistory] (
        [idAccount],
        [idCustomer],
        [changeType],
        [idUserChanged]
      )
      VALUES (
        @idAccount,
        @idCustomer,
        1,
        @idUser
      );

      /**
       * @output {CustomerCreated, 1, 1}
       * @column {INT} idCustomer
       * - Description: Created customer identifier
       */
      SELECT @idCustomer AS [idCustomer];

    COMMIT TRAN;
  END TRY
  BEGIN CATCH
    ROLLBACK TRAN;
    THROW;
  END CATCH;
END;
GO