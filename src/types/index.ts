export type UserRole = 
  | 'SUPER_ADMIN' 
  | 'PHARMACY_ADMIN' 
  | 'PHARMACIST' 
  | 'ATTENDANT' 
  | 'CLIENT';

export type UserStatus = 'ACTIVE' | 'BLOCKED';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  pharmacyId?: string;
  status: UserStatus;
  avatarUrl?: string;
  createdAt: string;
}

export type PharmacyStatus = 
  | 'PENDING' 
  | 'UNDER_REVIEW' 
  | 'APPROVED' 
  | 'REJECTED' 
  | 'SUSPENDED';

export interface Pharmacy {
  id: string;
  name: string;
  nif: string;
  description: string;
  phone: string;
  email: string;
  province: string;
  municipality: string;
  address: string;
  latitude: number;
  longitude: number;
  openingHours: string;
  isOpenNow: boolean;
  rating: number;
  totalReviews: number;
  status: PharmacyStatus;
  licenseNumber: string;
  licenseDocumentUrl?: string;
  logoUrl: string;
  coverUrl: string;
  createdAt: string;
}

export type MedicineCategory = 
  | 'Analgésicos e Antipiréticos'
  | 'Antibióticos e Antimicrobianos'
  | 'Anti-inflamatórios'
  | 'Saúde Cardiovascular e Hipertensão'
  | 'Gastrointestinal e Digestivo'
  | 'Vitaminas e Suplementos'
  | 'Antialérgicos e Respiratório'
  | 'Dermatologia e Cuidados'
  | 'Saúde Infantil e Pediatria'
  | 'Diabetes e Metabolismo';

export interface Medicine {
  id: string;
  name: string;
  activeIngredient: string;
  dosage: string;
  pharmaceuticalForm: string; // Comprimido, Xarope, Pomada, Injetável, Cápsula
  manufacturer: string;
  category: MedicineCategory;
  description: string;
  prescriptionRequired: boolean;
  warnings?: string;
  image?: string;
}

export interface PharmacyMedicine {
  id: string;
  pharmacyId: string;
  medicineId: string;
  price: number; // Preço em Kwanzas (Kz)
  stock: number;
  minimumStock: number;
  batchNumber: string;
  expirationDate: string;
  status: 'AVAILABLE' | 'UNAVAILABLE' | 'OUT_OF_STOCK';
}

export type ReservationStatus = 
  | 'PENDING' 
  | 'CONFIRMED' 
  | 'PROCESSING' 
  | 'READY' 
  | 'COMPLETED' 
  | 'CANCELLED' 
  | 'REJECTED' 
  | 'EXPIRED';

export interface ReservationItem {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Reservation {
  id: string;
  code: string; // ex: KF-2026-000145
  userId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  pharmacyId: string;
  pharmacyName: string;
  status: ReservationStatus;
  items: ReservationItem[];
  totalAmount: number; // em Kz
  notes?: string;
  rejectionReason?: string;
  qrCode: string;
  createdAt: string;
  updatedAt: string;
}

export type PrescriptionStatus = 
  | 'RECEIVED' 
  | 'UNDER_REVIEW' 
  | 'APPROVED' 
  | 'REJECTED' 
  | 'COMPLETED';

export interface Prescription {
  id: string;
  code: string; // ex: RX-2026-0098
  userId: string;
  customerName: string;
  customerPhone: string;
  pharmacyId: string;
  pharmacyName: string;
  fileUrl: string;
  fileName: string;
  patientNotes?: string;
  status: PrescriptionStatus;
  pharmacistNotes?: string;
  reviewedBy?: string;
  approvedMedicines?: {
    medicineId: string;
    name: string;
    dosage: string;
    quantity: number;
    price: number;
  }[];
  createdAt: string;
  updatedAt: string;
}

export type StockMovementType = 'ENTRY' | 'EXIT' | 'ADJUSTMENT';

export interface StockMovement {
  id: string;
  pharmacyId: string;
  medicineId: string;
  medicineName: string;
  type: StockMovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  performedBy: string;
  createdAt: string;
}

export interface Employee {
  id: string;
  pharmacyId: string;
  name: string;
  email: string;
  phone: string;
  role: 'PHARMACY_ADMIN' | 'PHARMACIST' | 'GESTIONARIO' | 'ATTENDANT';
  roleTitle: string;
  permissions: string[];
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  pharmacyId?: string;
  pharmacyName?: string;
  action: string;
  entity: string;
  entityId: string;
  details: string;
  ipAddress?: string;
  createdAt: string;
}

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: string;
}

export type InvoiceType = 'FATURA' | 'PROFORMA' | 'RECIBO' | 'NOTA_CREDITO';

export type InvoiceStatus =
  | 'DRAFT'
  | 'ISSUED'
  | 'PAID'
  | 'PARTIAL'
  | 'OVERDUE'
  | 'CANCELLED';

export type InvoiceSource = 'POS' | 'RESERVATION' | 'PRESCRIPTION' | 'MANUAL';

export type InvoicePaymentMethod =
  | 'Multicaixa'
  | 'Dinheiro'
  | 'Transferência'
  | 'Express'
  | 'Unitel'
  | 'Crédito';

export interface InvoiceItem {
  id: string;
  medicineId?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  vatRate: number;
  netAmount: number;
  vatAmount: number;
  total: number;
}

export interface Invoice {
  id: string;
  code: string;
  series: string;
  number: number;
  type: InvoiceType;
  status: InvoiceStatus;
  source: InvoiceSource;
  pharmacyId: string;
  pharmacyName: string;
  customerName: string;
  customerNif?: string;
  customerPhone?: string;
  customerEmail?: string;
  items: InvoiceItem[];
  subtotal: number;
  vatTotal: number;
  discount: number;
  totalAmount: number;
  amountPaid: number;
  paymentMethod: InvoicePaymentMethod;
  dueDate?: string;
  issuedAt?: string;
  paidAt?: string;
  notes?: string;
  relatedInvoiceId?: string;
  relatedInvoiceCode?: string;
  reservationId?: string;
  prescriptionId?: string;
  issuedBy: string;
  createdAt: string;
  updatedAt: string;
}
