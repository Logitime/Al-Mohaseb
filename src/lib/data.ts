
import { Account, AuditLog, Client, CostCenter, JournalEntry, PaymentVoucher, CashFlowStatement, ARAgingReport, GeneralLedgerReport, SalesBill, PurchaseInvoice, BankAccount, InventoryItem, Supplier, Budget } from './types';

export const mockAccounts: Account[] = [
  { id: '1', code: '1000', name: 'الأصول', type: 'أصول', balance: 150000, parentId: null },
  { id: '11', code: '1100', name: 'الأصول المتداولة', type: 'أصول', balance: 75000, parentId: '1' },
  { id: '111', code: '1110', name: 'النقدية', type: 'أصول', balance: 25000, parentId: '11' },
  { id: '112', code: '1120', name: 'الذمم المدينة', type: 'أصول', balance: 50000, parentId: '11' },
  { id: '113', code: '1130', name: 'المخزون', type: 'أصول', balance: 0, parentId: '11' },
  { id: '12', code: '1200', name: 'الأصول الثابتة', type: 'أصول', balance: 75000, parentId: '1' },
  { id: '121', code: '1210', name: 'المباني', type: 'أصول', balance: 60000, parentId: '12' },
  { id: '122', code: '1220', name: 'السيارات', type: 'أصول', balance: 15000, parentId: '12' },
  { id: '2', code: '2000', name: 'الخصوم', type: 'خصوم', balance: 50000, parentId: null },
  { id: '21', code: '2100', name: 'الخصوم المتداولة', type: 'خصوم', balance: 50000, parentId: '2' },
  { id: '211', code: '2110', name: 'الذمم الدائنة', type: 'خصوم', balance: 50000, parentId: '21' },
  { id: '3', code: '3000', name: 'حقوق الملكية', type: 'حقوق ملكية', balance: 100000, parentId: null },
  { id: '31', code: '3100', name: 'رأس المال', type: 'حقوق ملكية', balance: 100000, parentId: '3' },
  { id: '4', code: '4000', name: 'الإيرادات', type: 'إيرادات', balance: 200000, parentId: null },
  { id: '41', code: '4100', name: 'إيرادات المبيعات', type: 'إيرادات', balance: 200000, parentId: '4' },
  { id: '5', code: '5000', name: 'المصروفات', type: 'مصروفات', balance: 80000, parentId: null },
  { id: '51', code: '5100', name: 'مصروفات الرواتب', type: 'مصروفات', balance: 50000, parentId: '5' },
  { id: '52', code: '5200', name: 'مصروفات إيجار', type: 'مصروفات', balance: 30000, parentId: '5' },
  { id: '53', code: '5300', name: 'تكلفة البضاعة المباعة', type: 'مصروفات', balance: 0, parentId: '5' },
];

export const mockInventoryItems: InventoryItem[] = [
    { id: 'ITEM-001', sku: 'LP-G15-01', name: 'لابتوب ديل G15', description: 'لابتوب ألعاب بمعالج إنتل i7 وكرت شاشة RTX 3060', quantity: 15, costPrice: 4500, sellingPrice: 5500 },
    { id: 'ITEM-002', sku: 'KB-LGT-01', name: 'كيبورد لوجيتك لاسلكي', description: 'كيبورد ميكانيكي لاسلكي بإضاءة RGB', quantity: 30, costPrice: 350, sellingPrice: 499 },
    { id: 'ITEM-003', sku: 'MS-LGT-MX', name: 'ماوس لوجيتك MX Master 3S', description: 'ماوس احترافي لاسلكي للمصممين والمطورين', quantity: 25, costPrice: 400, sellingPrice: 550 },
    { id: 'ITEM-004', sku: 'MN-SAM-32', name: 'شاشة سامسونج 32 بوصة', description: 'شاشة منحنية 4K UHD بتردد 144Hz', quantity: 10, costPrice: 2200, sellingPrice: 2800 },
];

export const mockJournalEntries: JournalEntry[] = [
  {
    id: 'Q-001',
    date: '2024-05-01',
    description: 'دفع رواتب الموظفين لشهر أبريل',
    totalAmount: 50000,
    status: 'approved',
    details: [
      { accountName: 'مصروفات الرواتب', debit: 50000, credit: 0 },
      { accountName: 'النقدية', debit: 0, credit: 50000 },
    ],
  },
  {
    id: 'Q-002',
    date: '2024-05-05',
    description: 'تحصيل مبلغ من عميل',
    totalAmount: 10000,
    status: 'approved',
    details: [
      { accountName: 'النقدية', debit: 10000, credit: 0 },
      { accountName: 'الذمم المدينة', debit: 0, credit: 10000 },
    ],
  },
  {
    id: 'Q-003',
    date: '2024-05-10',
    description: 'شراء أثاث مكتبي بمبلغ مبالغ فيه',
    totalAmount: 5000,
    status: 'rejected',
    details: [
        { accountName: 'الأصول الثابتة', debit: 5000, credit: 0 },
        { accountName: 'الذمم الدائنة', debit: 0, credit: 5000 },
    ]
  },
  {
    id: 'Q-004',
    date: '2024-05-15',
    description: 'فاتورة مبيعات لشركة الأمل',
    totalAmount: 25000,
    status: 'draft',
    details: [
        { accountName: 'الذمم المدينة', debit: 25000, credit: 0 },
        { accountName: 'إيرادات المبيعات', debit: 0, credit: 25000 },
    ]
  },
];

export const mockCostCenters: CostCenter[] = [
    { id: 'CC-1', code: '101', name: 'مشروع تطوير الموقع' },
    { id: 'CC-2', code: '102', name: 'حملة التسويق الرقمي' },
    { id: 'CC-3', code: '201', name: 'قسم المبيعات' },
    { id: 'CC-4', code: '202', name: 'قسم الدعم الفني' },
];

export const mockClients: Client[] = [
    { id: 'C-1', name: 'شركة الأمل للتجارة', email: 'amal@example.com', createdAt: '2023-01-15' },
    { id: 'C-2', name: 'مؤسسة النجاح للمقاولات', email: 'najah@example.com', createdAt: '2023-02-20' },
    { id: 'C-3', name: 'مجموعة المستقبل القابضة', email: 'future@example.com', createdAt: '2023-03-10' },
    { id: 'C-4', name: 'شركاء الإبداع للاستشارات', email: 'creative@example.com', createdAt: '2023-04-05' },
];

export const mockSuppliers: Supplier[] = [
    { id: 'S-1', name: 'مورد الإلكترونيات الحديثة', email: 'electronics@supplier.com', joinedAt: '2022-11-20' },
    { id: 'S-2', name: 'شركة الأثاث المكتبي الفاخر', email: 'furniture@supplier.com', joinedAt: '2023-01-05' },
    { id: 'S-3', name: 'مورد مواد البناء المتكامل', email: 'building@supplier.com', joinedAt: '2022-09-15' },
    { id: 'S-4', name: 'وكالة الإعلانات الذكية', email: 'ads@supplier.com', joinedAt: '2023-05-01' },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'A-1', date: '2024-05-20 10:00', user: 'أحمد المصري', action: 'إنشاء', details: 'أنشأ العميل "شركة الأمل للتجارة"' },
  { id: 'A-2', date: '2024-05-20 11:30', user: 'أحمد المصري', action: 'تعديل', details: 'عدل رصيد حساب "النقدية"' },
  { id: 'A-3', date: '2024-05-21 09:00', user: 'فاطمة علي', action: 'حذف', details: 'حذف مركز التكلفة "مشروع قديم"' },
  { id: 'A-4', date: '2024-05-21 14:15', user: 'أحمد المصري', action: 'إنشاء', details: 'أنشأ قيد اليومية "Q-004"' },
  { id: 'A-5', date: '2024-05-22 16:45', user: 'فاطمة علي', action: 'عرض', details: 'عرض تقرير "الميزانية العمومية"' },
];

export const mockPaymentVouchers: PaymentVoucher[] = [
    { id: 'PV-001', date: '2024-05-01', payee: 'شركة الكهرباء', amount: 1500, description: 'فاتورة كهرباء شهر أبريل', paymentMethod: 'تحويل بنكي' },
    { id: 'PV-002', date: '2024-05-03', payee: 'مورد مواد مكتبية', amount: 450, description: 'شراء أقلام وأوراق', paymentMethod: 'نقداً' },
    { id: 'PV-003', date: '2024-05-07', payee: 'إيجار المكتب', amount: 5000, description: 'دفعة إيجار شهر مايو', paymentMethod: 'شيك' },
    { id: 'PV-004', date: '2024-05-12', payee: 'خدمات الإنترنت', amount: 300, description: 'فاتورة الإنترنت', paymentMethod: 'تحويل بنكي' },
];

export const mockCashFlow: CashFlowStatement = {
  operating: [
    { description: 'المتحصلات من العملاء', amount: 35000 },
    { description: 'المدفوعات للموردين والموظفين', amount: -25000 },
    { description: 'مدفوعات أخرى', amount: -2250 }
  ],
  investing: [
    { description: 'شراء أصول ثابتة', amount: -5000 }
  ],
  financing: [
    { description: 'توزيعات أرباح', amount: -10000 }
  ],
  netCashFlow: -7250,
  openingBalance: 32250,
  closingBalance: 25000
};

export const mockARAging: ARAgingReport = {
  customers: [
    { id: 'C-1', name: 'شركة الأمل للتجارة', total: 25000, buckets: { '0': 10000, '1-30': 15000, '31-60': 0, '61-90': 0, '90+': 0 } },
    { id: 'C-2', name: 'مؤسسة النجاح للمقاولات', total: 15000, buckets: { '0': 0, '1-30': 5000, '31-60': 10000, '61-90': 0, '90+': 0 } },
    { id: 'C-3', name: 'مجموعة المستقبل القابضة', total: 10000, buckets: { '0': 0, '1-30': 0, '31-60': 0, '61-90': 10000, '90+': 0 } },
    { id: 'C-4', name: 'شركاء الإبداع للاستشارات', total: 5000, buckets: { '0': 0, '1-30': 0, '31-60': 0, '61-90': 0, '90+': 5000 } },
  ],
  totals: {
    total: 55000,
    buckets: { '0': 10000, '1-30': 20000, '31-60': 10000, '61-90': 10000, '90+': 5000 }
  }
};

export const mockGeneralLedger: GeneralLedgerReport = {
    accountName: 'النقدية',
    openingBalance: 32250,
    closingBalance: 25000,
    entries: [
        { id: 'TR-1', date: '2024-05-01', description: 'دفع رواتب الموظفين', debit: 0, credit: 50000, balance: -17750 },
        { id: 'TR-2', date: '2024-05-03', description: 'مدفوعات فواتير', debit: 0, credit: 2250, balance: -20000 },
        { id: 'TR-3', date: '2024-05-05', description: 'تحصيل من العملاء', debit: 35000, credit: 0, balance: 15000 },
        { id: 'TR-4', date: '2024-05-10', description: 'توزيعات أرباح', debit: 0, credit: 10000, balance: 5000 },
        { id: 'TR-5', date: '2024-05-15', description: 'شراء أصول', debit: 0, credit: 5000, balance: 0 },
        { id: 'TR-6', date: '2024-05-20', description: 'تحصيل من عميل', debit: 25000, credit: 0, balance: 25000 },
    ]
};

export const mockSalesBills: SalesBill[] = [
    { id: 'BILL-001', date: '2024-05-15', clientName: 'شركة الأمل للتجارة', totalAmount: 25000, status: 'sent' },
    { id: 'BILL-002', date: '2024-05-18', clientName: 'مؤسسة النجاح للمقاولات', totalAmount: 15000, status: 'paid' },
    { id: 'BILL-003', date: '2024-04-20', clientName: 'مجموعة المستقبل القابضة', totalAmount: 10000, status: 'overdue' },
    { id: 'BILL-004', date: '2024-05-25', clientName: 'شركاء الإبداع للاستشارات', totalAmount: 5000, status: 'draft' },
];

export const mockPurchaseInvoices: PurchaseInvoice[] = [
    { id: 'INV-001', date: '2024-05-10', vendorName: 'مورد الإلكترونيات الحديثة', totalAmount: 5000, status: 'paid' },
    { id: 'INV-002', date: '2024-05-12', vendorName: 'شركة الأثاث المكتبي', totalAmount: 8000, status: 'pending' },
    { id: 'INV-003', date: '2024-04-15', vendorName: 'مورد مواد البناء', totalAmount: 12000, status: 'overdue' },
    { id: 'INV-004', date: '2024-05-22', vendorName: 'وكالة الإعلانات الذكية', totalAmount: 3500, status: 'draft' },
];

export const mockBankAccounts: BankAccount[] = [
    { id: 'BA-1', bankName: 'بنك مصر', accountNumber: '... **** **** 1234', balance: 150000, currency: 'EGP' },
    { id: 'BA-2', bankName: 'البنك الأهلي المصري', accountNumber: '... **** **** 5678', balance: 275000, currency: 'EGP' },
    { id: 'BA-3', bankName: 'بنك القاهرة', accountNumber: '... **** **** 9012', balance: 85000, currency: 'EGP' },
];

export const mockBudgets: Budget[] = [
    {
        id: 'BUD-2024-EXP',
        name: 'ميزانية المصروفات التشغيلية',
        period: 'الربع الثاني 2024',
        totalAmount: 100000,
        items: [
            { accountId: '51', accountName: 'مصروفات الرواتب', budgetedAmount: 70000, actualAmount: 75000 },
            { accountId: '52', accountName: 'مصروفات إيجار', budgetedAmount: 30000, actualAmount: 30000 },
        ]
    }
];

export const buildAccountTree = (accounts: Account[]): Account[] => {
  const accountMap: Map<string, Account & { children: Account[] }> = new Map(
    accounts.map(acc => [acc.id, { ...acc, children: [] }])
  );
  const tree: (Account & { children: Account[] })[] = [];

  accountMap.forEach(account => {
    if (account.parentId && accountMap.has(account.parentId)) {
      const parent = accountMap.get(account.parentId);
      if (parent) {
          parent.children.push(account);
      }
    } else {
      tree.push(account);
    }
  });

  return tree;
};
