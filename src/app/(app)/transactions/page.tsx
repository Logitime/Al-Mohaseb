
'use client';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockJournalEntries, mockPaymentVouchers } from '@/lib/data';
import { useRouter } from 'next/navigation';

// Combine and sort transactions
const allTransactions = [
  ...mockJournalEntries.map((j) => ({ ...j, type: 'قيد يومية' })),
  ...mockPaymentVouchers.map((p) => ({
    ...p,
    description: p.description,
    totalAmount: p.amount,
    type: 'سند صرف',
  })),
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export default function TransactionsPage() {
  const router = useRouter();

  const handleRowClick = (transaction: (typeof allTransactions)[0]) => {
    if (transaction.type === 'قيد يومية') {
      router.push(`/journals?id=${transaction.id}`);
    }
    // In the future, you can add navigation for other transaction types
    // else if (transaction.type === 'سند صرف') {
    //   router.push(`/payment-vouchers?id=${transaction.id}`);
    // }
  };

  return (
    <>
      <PageHeader
        title="الحركات المالية"
        description="عرض لجميع الحركات المالية المسجلة."
      />
      <Card>
        <CardHeader>
          <CardTitle>سجل الحركات</CardTitle>
          <CardDescription>
            قائمة بجميع قيود اليومية وسندات الصرف.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>التاريخ</TableHead>
                <TableHead>النوع</TableHead>
                <TableHead>الوصف</TableHead>
                <TableHead className="text-left">المبلغ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allTransactions.map((transaction) => (
                <TableRow
                  key={`${transaction.type}-${transaction.id}`}
                  onClick={() => handleRowClick(transaction)}
                  className="cursor-pointer"
                >
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        transaction.type === 'قيد يومية'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {transaction.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell className="text-left font-mono">
                    {(
                      transaction.totalAmount ?? transaction.amount
                    ).toLocaleString('ar-EG', {
                      style: 'currency',
                      currency: 'EGP',
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
