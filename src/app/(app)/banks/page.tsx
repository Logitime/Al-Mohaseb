
'use client';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockBankAccounts } from '@/lib/data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function BanksPage() {
  return (
    <>
      <PageHeader
        title="الحسابات البنكية"
        description="إدارة وتتبع الحسابات البنكية الخاصة بالشركة."
        action={
          <Button asChild>
            <Link href="/banks/new">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة حساب بنكي
            </Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>قائمة الحسابات البنكية</CardTitle>
          <CardDescription>
            عرض جميع الحسابات البنكية وأرصدتها الحالية.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم البنك</TableHead>
                <TableHead>رقم الحساب</TableHead>
                <TableHead>العملة</TableHead>
                <TableHead className="text-left">الرصيد</TableHead>
                <TableHead>إجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockBankAccounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell className="font-medium">{account.bankName}</TableCell>
                  <TableCell className="font-mono" dir="ltr">{account.accountNumber}</TableCell>
                  <TableCell>{account.currency}</TableCell>
                  <TableCell className="text-left font-mono">
                    {account.balance.toLocaleString('ar-SA', {
                      style: 'currency',
                      currency: 'SAR',
                    })}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">فتح القائمة</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem>تعديل</DropdownMenuItem>
                        <DropdownMenuItem>عرض كشف الحساب</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          حذف
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
