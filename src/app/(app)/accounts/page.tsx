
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
import { buildAccountTree, mockAccounts } from '@/lib/data';
import type { Account } from '@/lib/types';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const AccountRow = ({ account, level }: { account: Account; level: number }) => {
  const isParent = account.children && account.children.length > 0;
  return (
    <>
      <TableRow className={isParent ? 'bg-muted/50' : ''}>
        <TableCell style={{ paddingRight: `${level * 1.5 + 1}rem` }}>
          <span className={isParent ? 'font-bold' : ''}>{account.code}</span>
        </TableCell>
        <TableCell className={isParent ? 'font-bold' : ''}>{account.name}</TableCell>
        <TableCell>{account.type}</TableCell>
        <TableCell className="font-mono text-right">
          {account.balance.toLocaleString('ar-EG', {
            style: 'currency',
            currency: 'EGP',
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
            <DropdownMenuContent align="end">
              <DropdownMenuItem>تعديل</DropdownMenuItem>
              <DropdownMenuItem>عرض الحركات</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                حذف
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
      </TableRow>
      {isParent &&
        account.children?.map((child) => (
          <AccountRow key={child.id} account={child} level={level + 1} />
        ))}
    </>
  );
};

export default function AccountsPage() {
  const accountTree = buildAccountTree(mockAccounts);

  return (
    <>
      <PageHeader
        title="شجرة الحسابات"
        description="إدارة وتنظيم حساباتك المالية."
        action={
          <Button asChild>
            <Link href="/accounts/new">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة حساب جديد
            </Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>قائمة الحسابات</CardTitle>
          <CardDescription>
            عرض وتحرير شجرة الحسابات الخاصة بك.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">الرمز</TableHead>
                <TableHead className="text-right">اسم الحساب</TableHead>
                <TableHead className="text-right">النوع</TableHead>
                <TableHead className="text-right">الرصيد</TableHead>
                <TableHead className="text-right">إجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accountTree.map((account) => (
                <AccountRow key={account.id} account={account} level={0} />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
