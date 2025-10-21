/**
 * @summary
 * Type definitions for customer domain.
 * Defines interfaces for customer entities and operations.
 *
 * @module services/customer/customerTypes
 */

/**
 * @enum CustomerStatus
 * @description Customer status enumeration
 */
export enum CustomerStatus {
  Active = 1,
  Inactive = 2,
  Blocked = 3,
}

/**
 * @enum PixKeyType
 * @description PIX key type enumeration
 */
export enum PixKeyType {
  CPF = 1,
  Email = 2,
  Phone = 3,
  Random = 4,
}

/**
 * @enum ReferenceRelationship
 * @description Reference contact relationship enumeration
 */
export enum ReferenceRelationship {
  Family = 1,
  Friend = 2,
  Coworker = 3,
  Neighbor = 4,
  Other = 5,
}

/**
 * @enum ChangeType
 * @description Customer history change type enumeration
 */
export enum ChangeType {
  Creation = 1,
  Edition = 2,
  Inactivation = 3,
  Blocking = 4,
  Reactivation = 5,
}

/**
 * @enum NotificationType
 * @description Notification type enumeration
 */
export enum NotificationType {
  SMS = 1,
  Email = 2,
  WhatsApp = 3,
}

/**
 * @enum SendStatus
 * @description Notification send status enumeration
 */
export enum SendStatus {
  Pending = 0,
  Sent = 1,
  Failed = 2,
}

/**
 * @interface CustomerEntity
 * @description Complete customer entity
 */
export interface CustomerEntity {
  idCustomer: number;
  idAccount: number;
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
  pixKeyType: PixKeyType;
  pixKey: string;
  status: CustomerStatus;
  dateCreated: Date;
  dateModified: Date;
}

/**
 * @interface CustomerCreateRequest
 * @description Request parameters for customer creation
 */
export interface CustomerCreateRequest {
  idAccount: number;
  idUser: number;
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
  pixKeyType: PixKeyType;
  pixKey: string;
}

/**
 * @interface CustomerUpdateRequest
 * @description Request parameters for customer update
 */
export interface CustomerUpdateRequest {
  idAccount: number;
  idCustomer: number;
  idUser: number;
  name: string;
  phone: string;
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
  observations: string;
  referredBy: string | null;
  pixKeyType: PixKeyType;
  pixKey: string;
}

/**
 * @interface CustomerListItem
 * @description Customer list item response
 */
export interface CustomerListItem {
  idCustomer: number;
  name: string;
  phone: string;
  cpf: string;
  status: CustomerStatus;
  dateCreated: Date;
  referenceCount: number;
}

/**
 * @interface CustomerReferenceEntity
 * @description Customer reference contact entity
 */
export interface CustomerReferenceEntity {
  idCustomerReference: number;
  idAccount: number;
  idCustomer: number;
  name: string;
  phone: string;
  relationship: ReferenceRelationship;
  observation: string | null;
  dateCreated: Date;
}

/**
 * @interface CustomerReferenceCreateRequest
 * @description Request parameters for reference creation
 */
export interface CustomerReferenceCreateRequest {
  idAccount: number;
  idCustomer: number;
  name: string;
  phone: string;
  relationship: ReferenceRelationship;
  observation: string | null;
}

/**
 * @interface CustomerHistoryEntity
 * @description Customer history record entity
 */
export interface CustomerHistoryEntity {
  idCustomerHistory: number;
  idAccount: number;
  idCustomer: number;
  changeType: ChangeType;
  fieldChanged: string | null;
  previousValue: string | null;
  newValue: string | null;
  reason: string | null;
  dateChanged: Date;
  idUserChanged: number;
}

/**
 * @interface CustomerNotificationEntity
 * @description Customer notification entity
 */
export interface CustomerNotificationEntity {
  idCustomerNotification: number;
  idAccount: number;
  idCustomer: number;
  notificationType: NotificationType;
  message: string;
  sendStatus: SendStatus;
  dateSent: Date | null;
  errorMessage: string | null;
}
