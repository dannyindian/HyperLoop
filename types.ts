
export enum OrderStatus {
  COMPLETED = 'Completed',
  PENDING = 'Pending',
  CANCELLED = 'Cancelled',
  IN_TRANSIT = 'In Transit',
  DELIVERABLE = 'Deliverable'
}

export enum PaymentMode {
  CASH = 'Cash',
  UPI = 'UPI',
  BANK_TRANSFER = 'Bank Transfer',
  CARD = 'Card',
  CHEQUE = 'Cheque'
}

export enum InvoiceType {
  ORIGINAL = 'Original',
  DUPLICATE = 'Duplicate',
  ADDRESS_SLIP = 'Address Slip'
}

export type FieldType = 'text' | 'number' | 'date' | 'boolean';

export interface ModuleField {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
}

export interface ModuleDefinition {
  id: string;
  name: string; // collection name slug
  label: string; // UI name
  icon: string;
  fields: ModuleField[];
  isSystem?: boolean;
  createdAt: any;
}

export interface DynamicDocument {
  id: string;
  isDeleted: boolean;
  deletedAt?: string;
  createdAt: any;
  updatedAt: any;
  [key: string]: any;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  stockAvailable: number;
  stockInTransit: number;
  stockIn: number;
  status: 'Active' | 'Out of Stock';
  salesCount: number;
  isDeleted?: boolean;
  deletedAt?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  clientName: string;
  clientAddress: string;
  clientGstin?: string;
  paymentMode: PaymentMode;
  date: string; 
  invoiceDate: string; 
  items: OrderItem[];
  gstPercentage: number;
  totalAmount: number;
  status: OrderStatus;
  statusUpdatedAt?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface InvoiceRecord {
  id: string;
  orderId: string;
  orderNumber: string;
  clientName: string;
  amount: number;
  type: InvoiceType;
  generatedAt: any;
}

export interface Supplier {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  productsSupplied: string[];
  notes: string;
  isDeleted?: boolean;
  deletedAt?: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  assignedBrand: string;
  salary?: number;
  phone: string;
  email: string;
  photoUrl?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  createdAt?: any;
  updatedAt?: any;
}
