/**
 * @module domain/customer/types
 * @summary Customer domain type definitions
 * @domain customer
 * @category types
 */

export interface Customer {
  idCustomer: number;
  name: string;
  phone: string;
  cpf: string;
  residentialZipCode: string;
  residentialStreet: string;
  residentialNumber: string;
  residentialComplement: string | null;
  residentialNeighborhood: string;
  residentialCity: string;
  residentialState: string;
  workZipCode: string;
  workStreet: string;
  workNumber: string;
  workComplement: string | null;
  workNeighborhood: string;
  workCity: string;
  workState: string;
  incomeProofUrl: string;
  observations: string;
  referredBy: string | null;
  pixKeyType: number;
  pixKey: string;
  status: number;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerReference {
  idCustomerReference: number;
  idCustomer: number;
  name: string;
  phone: string;
  relationship: number;
  observation: string | null;
}

export interface CustomerHistory {
  idCustomerHistory: number;
  idCustomer: number;
  changeType: number;
  fieldChanged: string | null;
  previousValue: string | null;
  newValue: string | null;
  reason: string | null;
  changedAt: string;
  changedBy: number;
}

export interface CustomerNotification {
  idCustomerNotification: number;
  idCustomer: number;
  notificationType: number;
  message: string;
  sendStatus: number;
  sentAt: string | null;
  errorMessage: string | null;
}

export interface CreateCustomerDto {
  name: string;
  phone: string;
  cpf: string;
  residentialZipCode: string;
  residentialStreet: string;
  residentialNumber: string;
  residentialComplement?: string | null;
  residentialNeighborhood: string;
  residentialCity: string;
  residentialState: string;
  workZipCode: string;
  workStreet: string;
  workNumber: string;
  workComplement?: string | null;
  workNeighborhood: string;
  workCity: string;
  workState: string;
  incomeProofUrl: string;
  observations?: string;
  referredBy?: string | null;
  pixKeyType: number;
  pixKey: string;
}

export interface UpdateCustomerDto {
  name: string;
  phone: string;
  residentialZipCode: string;
  residentialStreet: string;
  residentialNumber: string;
  residentialComplement?: string | null;
  residentialNeighborhood: string;
  residentialCity: string;
  residentialState: string;
  workZipCode: string;
  workStreet: string;
  workNumber: string;
  workComplement?: string | null;
  workNeighborhood: string;
  workCity: string;
  workState: string;
  observations: string;
  referredBy?: string | null;
  pixKeyType: number;
  pixKey: string;
}

export interface CustomerListParams {
  searchText?: string;
  status?: number;
  dateStart?: Date;
  dateEnd?: Date;
}

export interface CreateCustomerReferenceDto {
  idCustomer: number;
  name: string;
  phone: string;
  relationship: number;
  observation?: string | null;
}

export interface UpdateCustomerReferenceDto {
  name: string;
  phone: string;
  relationship: number;
  observation?: string | null;
}

export interface AddressData {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export const PIX_KEY_TYPES = {
  CPF: 1,
  EMAIL: 2,
  PHONE: 3,
  RANDOM: 4,
} as const;

export const CUSTOMER_STATUS = {
  ACTIVE: 1,
  INACTIVE: 2,
  BLOCKED: 3,
} as const;

export const RELATIONSHIP_TYPES = {
  FAMILY: 1,
  FRIEND: 2,
  COWORKER: 3,
  NEIGHBOR: 4,
  OTHER: 5,
} as const;

export const NOTIFICATION_TYPES = {
  SMS: 1,
  EMAIL: 2,
  WHATSAPP: 3,
} as const;

export const SEND_STATUS = {
  PENDING: 0,
  SENT: 1,
  FAILED: 2,
} as const;
