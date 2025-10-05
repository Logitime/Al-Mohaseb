
import { PageHeader } from '@/components/page-header';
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
import { mockARAging } from '@/lib/data';

export default function AccountsReceivableAgingPage() {
  return (
    <>
      <PageHeader
        title="تقرير أعمار الذمم المدينة"
        description="تحليل الديون المستحقة على العملاء حسب فترة الاستحقاق."
      />
      <Card>
        <CardHeader>
          <CardTitle>أعمار الذمم المدينة</CardTitle>
          <CardDescription>كما في تاريخ 31 مايو 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>العميل</TableHead>
                <TableHead className="text-left">الإجمالي</TableHead>
                <TableHead className="text-left">حالي</TableHead>
                <TableHead className="text-left">1-30 يوم</TableHead>
                <TableHead className="text-left">31-60 يوم</TableHead>
                <TableHead className="text-left">61-90 يوم</TableHead>
                <TableHead className="text-left">+90 يوم</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockARAging.customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell className="text-left font-mono">{customer.total.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{customer.buckets['0'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{customer.buckets['1-30'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{customer.buckets['31-60'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{customer.buckets['61-90'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{customer.buckets['90+'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                </TableRow>
              ))}
               <TableRow className="font-bold bg-muted/50">
                  <TableCell>الإجمالي</TableCell>
                  <TableCell className="text-left font-mono">{mockARAging.totals.total.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{mockARAging.totals.buckets['0'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{mockARAging.totals.buckets['1-30'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{mockARAging.totals.buckets['31-60'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{mockARAging.totals.buckets['61-90'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                  <TableCell className="text-left font-mono">{mockARAging.totals.buckets['90+'].toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</TableCell>
                </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
