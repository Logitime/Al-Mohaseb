export type Account = {
  id: string;
  code: string;
  name: string;
  type: 'أصول' | 'خصوم' | 'حقوق ملكية' | 'إيرادات' | 'مصروفات';
  balance: number;
  parentId: string | null;
  children?: Account[];
};

export type JournalEntry = {
  id: string;
  date: string;
  description: string;
  totalAmount: number;
  details: JournalEntryDetail[];
};

export type JournalEntryDetail = {
  accountName: string;
  debit: number;
  credit: number;
};

export type CostCenter = {
  id:string;
  code: string;
  name: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export type AuditLog = {
  id: string;
  date: string;
  user: string;
  action: string;
  details: string;
};

export type PaymentVoucher = {
  id: string;
  date: string;
  payee: string;
  amount: number;
  description: string;
  paymentMethod: 'نقداً' | 'شيك' | 'تحويل بنكي';
};
