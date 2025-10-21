import { z } from 'zod';

/**
 * @summary
 * Zod validation schemas and utilities.
 * Provides reusable validation schemas for common data types.
 *
 * @module utils/zodValidation
 */

/**
 * @constant zString
 * @description Standard string validation
 */
export const zString = z.string().min(1, 'stringRequired');

/**
 * @constant zNullableString
 * @description Nullable string validation
 */
export const zNullableString = z.string().nullable();

/**
 * @constant zName
 * @description Name field validation (max 100 characters)
 */
export const zName = z.string().min(1, 'nameRequired').max(100, 'nameTooLong');

/**
 * @constant zDescription
 * @description Description field validation (max 500 characters)
 */
export const zDescription = z.string().min(1, 'descriptionRequired').max(500, 'descriptionTooLong');

/**
 * @constant zNullableDescription
 * @description Nullable description field validation
 */
export const zNullableDescription = z
  .string()
  .max(500, 'descriptionTooLong')
  .nullable()
  .default('');

/**
 * @constant zFK
 * @description Foreign key validation (positive integer)
 */
export const zFK = z.coerce.number().int().positive('foreignKeyInvalid');

/**
 * @constant zNullableFK
 * @description Nullable foreign key validation
 */
export const zNullableFK = z.coerce.number().int().positive('foreignKeyInvalid').nullable();

/**
 * @constant zBit
 * @description Bit/boolean validation (0 or 1)
 */
export const zBit = z.coerce.number().int().min(0).max(1);

/**
 * @constant zDateString
 * @description Date string validation (ISO format)
 */
export const zDateString = z.string().datetime('invalidDateFormat');

/**
 * @constant zEmail
 * @description Email validation
 */
export const zEmail = z.string().email('invalidEmail');

/**
 * @constant zCPF
 * @description Brazilian CPF validation (11 digits)
 */
export const zCPF = z.string().regex(/^\d{11}$/, 'invalidCPF');

/**
 * @constant zPhone
 * @description Phone number validation (10-11 digits)
 */
export const zPhone = z.string().regex(/^\d{10,11}$/, 'invalidPhone');

/**
 * @constant zCEP
 * @description Brazilian postal code validation (8 digits)
 */
export const zCEP = z.string().regex(/^\d{8}$/, 'invalidCEP');

/**
 * @constant zPercentage
 * @description Percentage validation (0-100)
 */
export const zPercentage = z.coerce
  .number()
  .min(0, 'percentageTooLow')
  .max(100, 'percentageTooHigh');

/**
 * @constant zCurrency
 * @description Currency amount validation (positive decimal)
 */
export const zCurrency = z.coerce.number().positive('amountMustBePositive');

/**
 * @constant zNullableCurrency
 * @description Nullable currency amount validation
 */
export const zNullableCurrency = z.coerce.number().positive('amountMustBePositive').nullable();
