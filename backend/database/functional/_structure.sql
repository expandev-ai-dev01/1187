/**
 * @schema functional
 * Business entity schema for credit management system
 */
CREATE SCHEMA [functional];
GO

/**
 * @table customer Cliente cadastrado no sistema
 * @multitenancy true
 * @softDelete true
 * @alias cst
 */
CREATE TABLE [functional].[customer] (
  [idCustomer] INTEGER IDENTITY(1, 1) NOT NULL,
  [idAccount] INTEGER NOT NULL,
  [name] NVARCHAR(150) NOT NULL,
  [phone] VARCHAR(11) NOT NULL,
  [cpf] VARCHAR(11) NOT NULL,
  [residentialZipCode] VARCHAR(8) NOT NULL,
  [residentialStreet] NVARCHAR(150) NOT NULL,
  [residentialNumber] VARCHAR(10) NOT NULL,
  [residentialComplement] NVARCHAR(50) NULL,
  [residentialNeighborhood] NVARCHAR(100) NOT NULL,
  [residentialCity] NVARCHAR(100) NOT NULL,
  [residentialState] VARCHAR(2) NOT NULL,
  [workZipCode] VARCHAR(8) NOT NULL,
  [workStreet] NVARCHAR(150) NOT NULL,
  [workNumber] VARCHAR(10) NOT NULL,
  [workComplement] NVARCHAR(50) NULL,
  [workNeighborhood] NVARCHAR(100) NOT NULL,
  [workCity] NVARCHAR(100) NOT NULL,
  [workState] VARCHAR(2) NOT NULL,
  [incomeProofUrl] NVARCHAR(500) NOT NULL,
  [observations] NVARCHAR(500) NOT NULL DEFAULT (''),
  [referredBy] NVARCHAR(150) NULL,
  [pixKeyType] INTEGER NOT NULL,
  [pixKey] NVARCHAR(100) NOT NULL,
  [status] INTEGER NOT NULL DEFAULT (1),
  [dateCreated] DATETIME2 NOT NULL DEFAULT (GETUTCDATE()),
  [dateModified] DATETIME2 NOT NULL DEFAULT (GETUTCDATE()),
  [idUserCreated] INTEGER NOT NULL,
  [deleted] BIT NOT NULL DEFAULT (0)
);
GO

/**
 * @table customerReference Contatos de referência do cliente
 * @multitenancy true
 * @softDelete false
 * @alias cstRef
 */
CREATE TABLE [functional].[customerReference] (
  [idCustomerReference] INTEGER IDENTITY(1, 1) NOT NULL,
  [idAccount] INTEGER NOT NULL,
  [idCustomer] INTEGER NOT NULL,
  [name] NVARCHAR(150) NOT NULL,
  [phone] VARCHAR(11) NOT NULL,
  [relationship] INTEGER NOT NULL,
  [observation] NVARCHAR(200) NULL,
  [dateCreated] DATETIME2 NOT NULL DEFAULT (GETUTCDATE())
);
GO

/**
 * @table customerHistory Histórico de alterações do cliente
 * @multitenancy true
 * @softDelete false
 * @alias cstHst
 */
CREATE TABLE [functional].[customerHistory] (
  [idCustomerHistory] INTEGER IDENTITY(1, 1) NOT NULL,
  [idAccount] INTEGER NOT NULL,
  [idCustomer] INTEGER NOT NULL,
  [changeType] INTEGER NOT NULL,
  [fieldChanged] NVARCHAR(100) NULL,
  [previousValue] NVARCHAR(MAX) NULL,
  [newValue] NVARCHAR(MAX) NULL,
  [reason] NVARCHAR(500) NULL,
  [dateChanged] DATETIME2 NOT NULL DEFAULT (GETUTCDATE()),
  [idUserChanged] INTEGER NOT NULL
);
GO

/**
 * @table customerNotification Notificações enviadas ao cliente
 * @multitenancy true
 * @softDelete false
 * @alias cstNtf
 */
CREATE TABLE [functional].[customerNotification] (
  [idCustomerNotification] INTEGER IDENTITY(1, 1) NOT NULL,
  [idAccount] INTEGER NOT NULL,
  [idCustomer] INTEGER NOT NULL,
  [notificationType] INTEGER NOT NULL,
  [message] NVARCHAR(MAX) NOT NULL,
  [sendStatus] INTEGER NOT NULL DEFAULT (0),
  [dateSent] DATETIME2 NULL,
  [errorMessage] NVARCHAR(500) NULL
);
GO

/**
 * @primaryKey pkCustomer
 * @keyType Object
 */
ALTER TABLE [functional].[customer]
ADD CONSTRAINT [pkCustomer] PRIMARY KEY CLUSTERED ([idCustomer]);
GO

/**
 * @primaryKey pkCustomerReference
 * @keyType Object
 */
ALTER TABLE [functional].[customerReference]
ADD CONSTRAINT [pkCustomerReference] PRIMARY KEY CLUSTERED ([idCustomerReference]);
GO

/**
 * @primaryKey pkCustomerHistory
 * @keyType Object
 */
ALTER TABLE [functional].[customerHistory]
ADD CONSTRAINT [pkCustomerHistory] PRIMARY KEY CLUSTERED ([idCustomerHistory]);
GO

/**
 * @primaryKey pkCustomerNotification
 * @keyType Object
 */
ALTER TABLE [functional].[customerNotification]
ADD CONSTRAINT [pkCustomerNotification] PRIMARY KEY CLUSTERED ([idCustomerNotification]);
GO

/**
 * @foreignKey fkCustomer_Account
 * @target subscription.account
 */
ALTER TABLE [functional].[customer]
ADD CONSTRAINT [fkCustomer_Account] FOREIGN KEY ([idAccount])
REFERENCES [subscription].[account]([idAccount]);
GO

/**
 * @foreignKey fkCustomerReference_Account
 * @target subscription.account
 */
ALTER TABLE [functional].[customerReference]
ADD CONSTRAINT [fkCustomerReference_Account] FOREIGN KEY ([idAccount])
REFERENCES [subscription].[account]([idAccount]);
GO

/**
 * @foreignKey fkCustomerReference_Customer
 * @target functional.customer
 */
ALTER TABLE [functional].[customerReference]
ADD CONSTRAINT [fkCustomerReference_Customer] FOREIGN KEY ([idCustomer])
REFERENCES [functional].[customer]([idCustomer]);
GO

/**
 * @foreignKey fkCustomerHistory_Account
 * @target subscription.account
 */
ALTER TABLE [functional].[customerHistory]
ADD CONSTRAINT [fkCustomerHistory_Account] FOREIGN KEY ([idAccount])
REFERENCES [subscription].[account]([idAccount]);
GO

/**
 * @foreignKey fkCustomerHistory_Customer
 * @target functional.customer
 */
ALTER TABLE [functional].[customerHistory]
ADD CONSTRAINT [fkCustomerHistory_Customer] FOREIGN KEY ([idCustomer])
REFERENCES [functional].[customer]([idCustomer]);
GO

/**
 * @foreignKey fkCustomerNotification_Account
 * @target subscription.account
 */
ALTER TABLE [functional].[customerNotification]
ADD CONSTRAINT [fkCustomerNotification_Account] FOREIGN KEY ([idAccount])
REFERENCES [subscription].[account]([idAccount]);
GO

/**
 * @foreignKey fkCustomerNotification_Customer
 * @target functional.customer
 */
ALTER TABLE [functional].[customerNotification]
ADD CONSTRAINT [fkCustomerNotification_Customer] FOREIGN KEY ([idCustomer])
REFERENCES [functional].[customer]([idCustomer]);
GO

/**
 * @check chkCustomer_PixKeyType
 * @enum {1} CPF
 * @enum {2} Email
 * @enum {3} Telefone
 * @enum {4} Chave Aleatória
 */
ALTER TABLE [functional].[customer]
ADD CONSTRAINT [chkCustomer_PixKeyType] CHECK ([pixKeyType] BETWEEN 1 AND 4);
GO

/**
 * @check chkCustomer_Status
 * @enum {1} Ativo
 * @enum {2} Inativo
 * @enum {3} Bloqueado
 */
ALTER TABLE [functional].[customer]
ADD CONSTRAINT [chkCustomer_Status] CHECK ([status] BETWEEN 1 AND 3);
GO

/**
 * @check chkCustomerReference_Relationship
 * @enum {1} Familiar
 * @enum {2} Amigo
 * @enum {3} Colega de Trabalho
 * @enum {4} Vizinho
 * @enum {5} Outro
 */
ALTER TABLE [functional].[customerReference]
ADD CONSTRAINT [chkCustomerReference_Relationship] CHECK ([relationship] BETWEEN 1 AND 5);
GO

/**
 * @check chkCustomerHistory_ChangeType
 * @enum {1} Criação
 * @enum {2} Edição
 * @enum {3} Inativação
 * @enum {4} Bloqueio
 * @enum {5} Reativação
 */
ALTER TABLE [functional].[customerHistory]
ADD CONSTRAINT [chkCustomerHistory_ChangeType] CHECK ([changeType] BETWEEN 1 AND 5);
GO

/**
 * @check chkCustomerNotification_Type
 * @enum {1} SMS
 * @enum {2} Email
 * @enum {3} WhatsApp
 */
ALTER TABLE [functional].[customerNotification]
ADD CONSTRAINT [chkCustomerNotification_Type] CHECK ([notificationType] BETWEEN 1 AND 3);
GO

/**
 * @check chkCustomerNotification_SendStatus
 * @enum {0} Pendente
 * @enum {1} Enviado
 * @enum {2} Falha
 */
ALTER TABLE [functional].[customerNotification]
ADD CONSTRAINT [chkCustomerNotification_SendStatus] CHECK ([sendStatus] BETWEEN 0 AND 2);
GO

/**
 * @index ixCustomer_Account
 * @type ForeignKey
 */
CREATE NONCLUSTERED INDEX [ixCustomer_Account]
ON [functional].[customer]([idAccount])
WHERE [deleted] = 0;
GO

/**
 * @index uqCustomer_Account_CPF
 * @type Search
 * @unique true
 */
CREATE UNIQUE NONCLUSTERED INDEX [uqCustomer_Account_CPF]
ON [functional].[customer]([idAccount], [cpf])
WHERE [deleted] = 0;
GO

/**
 * @index ixCustomer_Account_Name
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixCustomer_Account_Name]
ON [functional].[customer]([idAccount], [name])
INCLUDE ([phone], [status])
WHERE [deleted] = 0;
GO

/**
 * @index ixCustomer_Account_Phone
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixCustomer_Account_Phone]
ON [functional].[customer]([idAccount], [phone])
INCLUDE ([name], [status])
WHERE [deleted] = 0;
GO

/**
 * @index ixCustomer_Account_Status
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixCustomer_Account_Status]
ON [functional].[customer]([idAccount], [status])
WHERE [deleted] = 0;
GO

/**
 * @index ixCustomer_Account_DateCreated
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixCustomer_Account_DateCreated]
ON [functional].[customer]([idAccount], [dateCreated])
WHERE [deleted] = 0;
GO

/**
 * @index ixCustomerReference_Account_Customer
 * @type ForeignKey
 */
CREATE NONCLUSTERED INDEX [ixCustomerReference_Account_Customer]
ON [functional].[customerReference]([idAccount], [idCustomer]);
GO

/**
 * @index ixCustomerHistory_Account_Customer
 * @type ForeignKey
 */
CREATE NONCLUSTERED INDEX [ixCustomerHistory_Account_Customer]
ON [functional].[customerHistory]([idAccount], [idCustomer]);
GO

/**
 * @index ixCustomerNotification_Account_Customer
 * @type ForeignKey
 */
CREATE NONCLUSTERED INDEX [ixCustomerNotification_Account_Customer]
ON [functional].[customerNotification]([idAccount], [idCustomer]);
GO

/**
 * @index ixCustomerNotification_Account_SendStatus
 * @type Search
 */
CREATE NONCLUSTERED INDEX [ixCustomerNotification_Account_SendStatus]
ON [functional].[customerNotification]([idAccount], [sendStatus]);
GO