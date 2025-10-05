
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
import { mockInventoryItems } from '@/lib/data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function InventoryPage() {
  return (
    <>
      <PageHeader
        title="إدارة المخزون"
        description="تتبع وإدارة جميع المنتجات في المخزون."
        action={
          <Button asChild>
            <Link href="/inventory/new">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة منتج جديد
            </Link>
          </Button>
        }
      />
      <Card>
        <CardHeader className="text-right">
          <CardTitle>قائمة المنتجات</CardTitle>
          <CardDescription>
            عرض وتعديل جميع المنتجات في المخزون الخاص بك.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>اسم المنتج</TableHead>
                <TableHead>الكمية المتوفرة</TableHead>
                <TableHead className="text-left">سعر التكلفة</TableHead>
                <TableHead className="text-left">سعر البيع</TableHead>
                <TableHead>إجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInventoryItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono">{item.sku}</TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell className="text-left font-mono">
                    {item.costPrice.toLocaleString('ar-EG', {
                      style: 'currency',
                      currency: 'EGP',
                    })}
                  </TableCell>
                  <TableCell className="text-left font-mono">
                    {item.sellingPrice.toLocaleString('ar-EG', {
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
                      <DropdownMenuContent align="start">
                        <DropdownMenuItem>تعديل</DropdownMenuItem>
                        <DropdownMenuItem>عرض حركات المخزون</DropdownMenuItem>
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
