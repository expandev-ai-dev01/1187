/**
 * @module domain/customer/utils/validation
 * @summary Customer-specific validation utilities
 * @domain customer
 * @category utilities
 */

import { z } from 'zod';
import { validateCPF, validatePhone, validateCEP } from '@/core/utils/validation';

export const customerValidationSchema = z.object({
  name: z.string().min(5, 'Nome deve ter no mínimo 5 caracteres').max(150, 'Nome muito longo'),
  phone: z.string().refine(validatePhone, 'Telefone inválido'),
  cpf: z.string().refine(validateCPF, 'CPF inválido'),
  residentialZipCode: z.string().refine(validateCEP, 'CEP inválido'),
  residentialStreet: z.string().max(150, 'Logradouro muito longo'),
  residentialNumber: z.string().max(10, 'Número muito longo'),
  residentialComplement: z.string().max(50, 'Complemento muito longo').nullable().optional(),
  residentialNeighborhood: z.string().max(100, 'Bairro muito longo'),
  residentialCity: z.string().max(100, 'Cidade muito longa'),
  residentialState: z.string().length(2, 'Estado deve ter 2 caracteres'),
  workZipCode: z.string().refine(validateCEP, 'CEP inválido'),
  workStreet: z.string().max(150, 'Logradouro muito longo'),
  workNumber: z.string().max(10, 'Número muito longo'),
  workComplement: z.string().max(50, 'Complemento muito longo').nullable().optional(),
  workNeighborhood: z.string().max(100, 'Bairro muito longo'),
  workCity: z.string().max(100, 'Cidade muito longa'),
  workState: z.string().length(2, 'Estado deve ter 2 caracteres'),
  incomeProofUrl: z.string().max(500, 'URL muito longa'),
  observations: z.string().max(500, 'Observações muito longas').optional(),
  referredBy: z.string().max(150, 'Nome muito longo').nullable().optional(),
  pixKeyType: z.number().int().min(1).max(4),
  pixKey: z.string().max(100, 'Chave PIX muito longa'),
});

export const customerReferenceValidationSchema = z.object({
  name: z.string().min(5, 'Nome deve ter no mínimo 5 caracteres').max(150, 'Nome muito longo'),
  phone: z.string().refine(validatePhone, 'Telefone inválido'),
  relationship: z.number().int().min(1).max(5),
  observation: z.string().max(200, 'Observação muito longa').nullable().optional(),
});

export const validatePixKey = (type: number, key: string): boolean => {
  switch (type) {
    case 1:
      return validateCPF(key);
    case 2:
      return z.string().email().safeParse(key).success;
    case 3:
      return validatePhone(key);
    case 4:
      return key.length === 32;
    default:
      return false;
  }
};
