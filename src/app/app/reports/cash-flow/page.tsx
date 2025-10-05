
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { mockCashFlow } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function CashFlowPage() {
  const { operating, investing, financing, netCashFlow, openingBalance, closingBalance } = mockCashFlow;

  const renderSection = (title: string, activities: { description: string; amount: number }[]) => {
    const total = activities.reduce((sum, act) => sum + act.amount, 0);
    return (
      <>
        <TableRow className="bg-muted/50">
          <TableCell colSpan={2} className="font-bold">{title}</TableCell>
          <TableCell className="text-left font-bold font-mono">
            {total.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}
          </TableCell>
        </TableRow>
        {activities.map((activity, index) => (
          <TableRow key={index}>
            <TableCell className="pl-8">{activity.description}</TableCell>
            <TableCell className="text-left font-mono">
              {activity.amount.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}
            </TableCell>
            <TableCell></TableCell>
          </TableRow>
        ))}
      </>
    );
  };

  return (
    <>
      <PageHeader
        title="قائمة التدفقات النقدية"
        description="تحليل التدفقات النقدية من الأنشطة التشغيلية والاستثمارية والتمويلية."
      />
      <Card>
        <CardHeader>
          <CardTitle>قائمة التدفقات النقدية</CardTitle>
          <CardDescription>للفترة المنتهية في 31 مايو 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-2/4">البيان</TableHead>
                <TableHead className="text-left">المبلغ الجزئي</TableHead>
                <TableHead className="text-left">المبلغ الكلي</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {renderSection('التدفقات النقدية من الأنشطة التشغيلية', operating)}
              {renderSection('التدفقات النقدية من الأنشطة الاستثمارية', investing)}
              {renderSection('التدفقات النقدية من الأنشطة التمويلية', financing)}
              <TableRow className="border-t-2 border-primary">
                <TableCell className="font-bold">صافي التدفق النقدي</TableCell>
                <TableCell></TableCell>
                <TableCell className={cn('text-left font-bold font-mono', netCashFlow >= 0 ? 'text-green-600' : 'text-red-600')}>
                  {netCashFlow.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex justify-between font-bold p-6">
            <div>الرصيد النقدي في بداية الفترة</div>
            <div className='font-mono'>{openingBalance.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</div>
        </CardFooter>
         <CardFooter className="flex justify-between font-bold p-6 pt-0">
            <div>الرصيد النقدي في نهاية الفترة</div>
            <div className='font-mono'>{closingBalance.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</div>
        </CardFooter>
      </Card>
    </>
  );
}
