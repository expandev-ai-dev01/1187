import sql from 'mssql';
import { config } from '@/config';

/**
 * @summary
 * Database connection and query utilities.
 * Manages SQL Server connection pool and query execution.
 *
 * @module utils/database
 */

let pool: sql.ConnectionPool | null = null;

/**
 * @enum ExpectedReturn
 * @description Expected return types for database operations
 */
export enum ExpectedReturn {
  Single = 'single',
  Multi = 'multi',
  None = 'none',
}

/**
 * @interface IRecordSet
 * @description Generic record set interface
 */
export interface IRecordSet<T = any> {
  recordset: T[];
  rowsAffected: number[];
}

/**
 * @function getPool
 * @description Gets or creates database connection pool
 *
 * @returns {Promise<sql.ConnectionPool>} Database connection pool
 *
 * @throws {Error} When connection fails
 */
export async function getPool(): Promise<sql.ConnectionPool> {
  if (!pool) {
    pool = await sql.connect(config.database);
  }
  return pool;
}

/**
 * @function dbRequest
 * @description Executes stored procedure with parameters
 *
 * @param {string} procedure - Stored procedure name
 * @param {object} parameters - Procedure parameters
 * @param {ExpectedReturn} expectedReturn - Expected return type
 * @param {sql.Transaction} transaction - Optional transaction
 * @param {string[]} resultSetNames - Optional result set names
 *
 * @returns {Promise<any>} Query results
 *
 * @throws {Error} When query execution fails
 */
export async function dbRequest(
  procedure: string,
  parameters: { [key: string]: any },
  expectedReturn: ExpectedReturn,
  transaction?: sql.Transaction,
  resultSetNames?: string[]
): Promise<any> {
  const pool = await getPool();
  const request = transaction ? new sql.Request(transaction) : pool.request();

  // Add parameters to request
  Object.keys(parameters).forEach((key) => {
    request.input(key, parameters[key]);
  });

  // Execute stored procedure
  const result = await request.execute(procedure);

  // Process results based on expected return type
  switch (expectedReturn) {
    case ExpectedReturn.Single:
      return result.recordset[0];

    case ExpectedReturn.Multi:
      if (resultSetNames && resultSetNames.length > 0) {
        const namedResults: { [key: string]: any } = {};
        resultSetNames.forEach((name, index) => {
          namedResults[name] = Array.isArray(result.recordsets)
            ? result.recordsets[index]
            : result.recordsets;
        });
        return namedResults;
      }
      return result.recordsets;

    case ExpectedReturn.None:
      return { rowsAffected: result.rowsAffected };

    default:
      return result.recordset;
  }
}

/**
 * @function beginTransaction
 * @description Begins a new database transaction
 *
 * @returns {Promise<sql.Transaction>} Transaction object
 */
export async function beginTransaction(): Promise<sql.Transaction> {
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);
  await transaction.begin();
  return transaction;
}

/**
 * @function commitTransaction
 * @description Commits a database transaction
 *
 * @param {sql.Transaction} transaction - Transaction to commit
 */
export async function commitTransaction(transaction: sql.Transaction): Promise<void> {
  await transaction.commit();
}

/**
 * @function rollbackTransaction
 * @description Rolls back a database transaction
 *
 * @param {sql.Transaction} transaction - Transaction to rollback
 */
export async function rollbackTransaction(transaction: sql.Transaction): Promise<void> {
  await transaction.rollback();
}

/**
 * @function closePool
 * @description Closes database connection pool
 */
export async function closePool(): Promise<void> {
  if (pool) {
    await pool.close();
    pool = null;
  }
}
