
'use client';

import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockBudgets } from '@/lib/data';
import { cn } from '@/lib/utils';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function BudgetsPage() {
  return (
    <>
      <PageHeader
        title="إدارة الميزانية"
        description="تحديد وتتبع ميزانياتك للفترات المالية المختلفة."
        action={
          <Button asChild>
            <Link href="/budgets/new">
                <PlusCircle className="ml-2 h-4 w-4" />
                إنشاء ميزانية جديدة
            </Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>الميزانيات</CardTitle>
          <CardDescription>عرض وإدارة الميزانيات المعتمدة.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {mockBudgets.map((budget) => (
            <div key={budget.id}>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{budget.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    الفترة: {budget.period}
                  </p>
                </div>
                 <div className="text-left">
                    <p className="text-sm text-muted-foreground">إجمالي الميزانية</p>
                    <p className="font-bold text-lg font-mono">{budget.totalAmount.toLocaleString('ar-SA', { style: 'currency', currency: 'SAR'})}</p>
                 </div>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-2/5">الحساب</TableHead>
                    <TableHead>المبلغ المرصود</TableHead>
                    <TableHead>المبلغ الفعلي</TableHead>
                    <TableHead>النسبة المستخدمة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {budget.items.map((item) => {
                    const percentage = (item.actualAmount / item.budgetedAmount) * 100;
                    return (
                      <TableRow key={item.accountId}>
                        <TableCell className="font-medium">
                          {item.accountName}
                        </TableCell>
                        <TableCell className='font-mono'>
                          {item.budgetedAmount.toLocaleString('ar-SA', { style: 'currency', currency: 'SAR'})}
                        </TableCell>
                        <TableCell className='font-mono'>
                           {item.actualAmount.toLocaleString('ar-SA', { style: 'currency', currency: 'SAR'})}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                             <Progress value={percentage} className="w-full" />
                             <span className={cn(
                                'text-xs font-mono w-16 text-left',
                                percentage > 100 ? 'text-destructive' : 'text-muted-foreground'
                             )}>
                                {percentage.toFixed(0)}%
                             </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
}
