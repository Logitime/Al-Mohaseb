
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
import { mockCostCenters } from '@/lib/data';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function CostCentersPage() {
  return (
    <>
      <PageHeader
        title="مراكز التكلفة"
        description="تخصيص الحركات لمشاريع أو أقسام محددة."
        action={
          <Button asChild>
            <Link href="/cost-centers/new">
              <PlusCircle className="ml-2 h-4 w-4" />
              إضافة مركز تكلفة
            </Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>قائمة مراكز التكلفة</CardTitle>
          <CardDescription>
            إدارة مراكز التكلفة لتتبع النفقات والإيرادات بشكل دقيق.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الرمز</TableHead>
                <TableHead>اسم مركز التكلفة</TableHead>
                <TableHead>إجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCostCenters.map((center) => (
                <TableRow key={center.id}>
                  <TableCell>{center.code}</TableCell>
                  <TableCell className="font-medium">{center.name}</TableCell>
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
                        <DropdownMenuItem>عرض التقرير</DropdownMenuItem>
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
