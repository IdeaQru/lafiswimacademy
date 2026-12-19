// ==================== PAYMENT RECORD INTERFACE ====================
export interface PaymentRecord {
  _id?: string;
  paymentDate: string;
  amount: number;
  paymentMethod: 'Transfer' | 'Tunai' | 'E-Wallet';
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ==================== PAYMENT HISTORY INTERFACE ====================
export interface PaymentHistory {
  _id?: string;
  studentId: string;
  studentName?: string;
  month: string;
  amount: number;
  paymentDate: Date | string;
  dueDate?: Date | string;
  status: 'Paid' | 'Late';
  method?: 'Cash' | 'Transfer' | 'E-Wallet';
  notes?: string;
  createdBy?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

// ==================== CREATE PAYMENT DTO ====================
export interface CreatePaymentDto {
  studentId?: string;
  paymentDate: string;
  month: string;
  amount: number;
  paymentMethod: 'Transfer' | 'Tunai' | 'E-Wallet';
  notes?: string;
}

// ==================== UPDATE PAYMENT DTO ====================
export interface UpdatePaymentDto {
  _id?: string;
  paymentDate?: string;
  amount?: number;
  paymentMethod?: 'Transfer' | 'Tunai' | 'E-Wallet';
  notes?: string;
}

// ==================== PAYMENT STATS ====================
export interface PaymentStats {
  totalPaid: number;
  totalUnpaid: number;
  thisMonthRevenue: number;
  pendingPayments: number;
  overduePayments: number;
}

export interface MonthlyPaymentStats {
  month: string;
  totalRevenue: number;
  paidCount: number;
  unpaidCount: number;
  lateCount: number;
}

export interface StudentPaymentSummary {
  studentId: string;
  studentName: string;
  totalPayment: number;
  lastPaymentDate?: string;
  nextPaymentDue?: string;
  paymentStatus: 'Lunas' | 'Belum Bayar' | 'Cicilan';
  isOverdue: boolean;
}

// ==================== ENUMS ====================
export enum PaymentStatus {
  Paid = 'Paid',
  Late = 'Late',
  Pending = 'Pending'
}

export enum PaymentMethod {
  Transfer = 'Transfer',
  Cash = 'Cash',
  EWallet = 'E-Wallet'
}

export enum PaymentStatusIndonesian {
  Lunas = 'Lunas',
  Unpaid = 'Belum Bayar',
  Partial = 'Cicilan'
}

// ==================== CONSTANTS ====================
export const PAYMENT_METHODS: Record<string, string> = {
  'Transfer': '🏦 Transfer Bank',
  'Tunai': '💵 Tunai',
  'E-Wallet': '📱 E-Wallet'
};

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  'Lunas': '✅ Lunas',
  'Belum Bayar': '❌ Belum Bayar',
  'Cicilan': '⏳ Cicilan'
};

export const PAYMENT_STATUS_COLORS: Record<string, string> = {
  'Lunas': '#27ae60',
  'Belum Bayar': '#e74c3c',
  'Cicilan': '#f39c12'
};

// ==================== TYPE GUARDS ====================
export function isPaymentRecord(obj: any): obj is PaymentRecord {
  return (
    obj &&
    typeof obj.paymentDate === 'string' &&
    typeof obj.amount === 'number' &&
    typeof obj.paymentMethod === 'string'
  );
}

export function isPaymentHistory(obj: any): obj is PaymentHistory {
  return (
    obj &&
    typeof obj.studentId === 'string' &&
    typeof obj.month === 'string' &&
    typeof obj.amount === 'number'
  );
}

export function isPaymentMethod(value: any): value is 'Transfer' | 'Tunai' | 'E-Wallet' {
  return ['Transfer', 'Tunai', 'E-Wallet'].includes(value);
}

export function isPaymentStatusIndonesian(value: any): value is 'Lunas' | 'Belum Bayar' | 'Cicilan' {
  return ['Lunas', 'Belum Bayar', 'Cicilan'].includes(value);
}

// ==================== UTILITY FUNCTIONS ====================
export function getPaymentMethodIcon(method: string | undefined): string {
  if (!method) return '💳';

  const icons: Record<string, string> = {
    'Transfer': '🏦',
    'Tunai': '💵',
    'E-Wallet': '📱'
  };
  return icons[method] || '💳';
}

export function getPaymentStatusLabel(status: string): string {
  return PAYMENT_STATUS_LABELS[status] || status;
}

export function getPaymentStatusColor(status: string): string {
  return PAYMENT_STATUS_COLORS[status] || '#95a5a6';
}

export function getPaymentMethodLabel(method: string): string {
  return PAYMENT_METHODS[method] || method;
}

export function calculateTotalPayment(payments: PaymentRecord[]): number {
  if (!payments || payments.length === 0) return 0;
  return payments.reduce((total, payment) => total + (payment.amount || 0), 0);
}

export function isPaymentOverdue(dueDate: string | Date | undefined): boolean {
  if (!dueDate) return false;

  const due = new Date(dueDate);
  const today = new Date();

  // Set both times to midnight for accurate comparison
  due.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return today > due;
}

export function getDaysOverdue(dueDate: string | Date | undefined): number {
  if (!dueDate) return 0;

  const due = new Date(dueDate);
  const today = new Date();

  due.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - due.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays > 0 ? diffDays : 0;
}

export function formatPaymentAmount(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatPaymentDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// ==================== VALIDATION FUNCTIONS ====================
export function validatePayment(payment: Partial<PaymentRecord>): string[] {
  const errors: string[] = [];

  if (!payment.paymentDate || payment.paymentDate.trim() === '') {
    errors.push('Tanggal pembayaran harus diisi');
  }

  if (!payment.amount || payment.amount <= 0) {
    errors.push('Jumlah pembayaran harus lebih dari 0');
  }

  if (!payment.paymentMethod || payment.paymentMethod.trim() === '') {
    errors.push('Metode pembayaran harus dipilih');
  }

  if (!isPaymentMethod(payment.paymentMethod)) {
    errors.push('Metode pembayaran tidak valid');
  }

  return errors;
}

// ==================== MAPPER FUNCTIONS ====================
export function paymentToFormData(payment: PaymentRecord): Partial<PaymentRecord> {
  const { _id, createdAt, updatedAt, ...formData } = payment;
  return formData;
}

export function createPaymentSummary(
  studentId: string,
  studentName: string,
  totalPayment: number,
  paymentStatus: 'Lunas' | 'Belum Bayar' | 'Cicilan',
  lastPaymentDate?: string,
  nextPaymentDue?: string
): StudentPaymentSummary {
  return {
    studentId,
    studentName,
    totalPayment,
    paymentStatus,
    lastPaymentDate,
    nextPaymentDue,
    isOverdue: nextPaymentDue ? isPaymentOverdue(nextPaymentDue) : false
  };
}

// ==================== API RESPONSE TYPES ====================
export interface PaymentApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaymentListResponse {
  success: boolean;
  count: number;
  total: number;
  totalPages: number;
  currentPage: number;
  data: PaymentRecord[];
}
