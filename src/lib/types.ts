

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
  status: 'draft' | 'approved' | 'rejected';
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

export type Supplier = {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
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

export type CashFlowStatement = {
    operating: { description: string; amount: number }[];
    investing: { description: string; amount: number }[];
    financing: { description: string; amount: number }[];
    netCashFlow: number;
    openingBalance: number;
    closingBalance: number;
};

export type AgingBucket = '0' | '1-30' | '31-60' | '61-90' | '90+';

export type ARAgingReport = {
    customers: {
        id: string;
        name: string;
        total: number;
        buckets: Record<AgingBucket, number>;
    }[];
    totals: {
        total: number;
        buckets: Record<AgingBucket, number>;
    }
};

export type GeneralLedgerEntry = {
    id: string;
    date: string;
    description: string;
    debit: number;
    credit: number;
    balance: number;
};

export type GeneralLedgerReport = {
    accountName: string;
    openingBalance: number;
    closingBalance: number;
    entries: GeneralLedgerEntry[];
};

export type SalesBill = {
  id: string;
  date: string;
  clientName: string;
  totalAmount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  items?: SalesBillItem[];
};

export type SalesBillItem = {
    itemId: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export type PurchaseInvoice = {
  id: string;
  date: string;
  vendorName: string;
  totalAmount: number;
  status: 'draft' | 'pending' | 'paid' | 'overdue';
  items?: PurchaseInvoiceItem[];
};

export type PurchaseInvoiceItem = {
    itemId: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}


export type BankAccount = {
  id: string;
  bankName: string;
  accountNumber: string;
  balance: number;
  currency: 'EGP';
};

export type InventoryItem = {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity: number;
  costPrice: number;
  sellingPrice: number;
};

export type Budget = {
  id: string;
  name: string;
  period: string;
  totalAmount: number;
  items: BudgetItem[];
};

export type BudgetItem = {
  accountId: string;
  accountName: string;
  budgetedAmount: number;
  actualAmount: number;
};
