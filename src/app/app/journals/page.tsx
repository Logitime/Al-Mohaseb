
'use client';

import { PageHeader } from '@/components/page-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
import { useToast } from '@/hooks/use-toast';
import { mockJournalEntries } from '@/lib/data';
import { cn } from '@/lib/utils';
import { CheckCircle, PlusCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

const statusVariantMap = {
  draft: 'secondary',
  approved: 'default',
  rejected: 'destructive',
} as const;

const statusTextMap = {
  draft: 'مسودة',
  approved: 'معتمد',
  rejected: 'مرفوض',
};

export default function JournalsPage() {
  const { toast } = useToast();

  const handleApprove = (id: string) => {
    // In a real app, you would update the status in your database
    console.log(`Approving journal entry ${id}`);
    toast({
      title: 'تمت الموافقة على القيد',
      description: `تم اعتماد القيد رقم ${id}.`,
    });
  };

  const handleReject = (id: string) => {
    // In a real app, you would update the status in your database
    console.log(`Rejecting journal entry ${id}`);
    toast({
      variant: 'destructive',
      title: 'تم رفض القيد',
      description: `تم رفض القيد رقم ${id}.`,
    });
  };

  return (
    <>
      <PageHeader
        title="قيود اليومية"
        description="تسجيل وإدارة جميع الحركات المالية."
        action={
          <Button asChild>
            <Link href="/journals/new">
              <PlusCircle className="ml-2 h-4 w-4" />
              إنشاء قيد جديد
            </Link>
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>سجل القيود</CardTitle>
          <CardDescription>
            عرض وتصفح قيود اليومية المسجلة.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {mockJournalEntries.map((entry) => (
              <AccordionItem key={entry.id} value={entry.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-4 text-sm w-full">
                    <div className="font-medium flex-[0.5_0.5_0%] text-right">
                      <Badge variant="outline">{entry.id}</Badge>
                    </div>
                    <div className="flex-1 text-right">{entry.date}</div>
                    <div className="hidden text-muted-foreground md:block flex-[3_3_0%] text-right">
                      {entry.description}
                    </div>
                    <div className="flex-1 text-center">
                      <Badge variant={statusVariantMap[entry.status]}>
                        {statusTextMap[entry.status]}
                      </Badge>
                    </div>
                    <div className="font-mono flex-1 text-left">
                      {entry.totalAmount.toLocaleString('ar-EG', {
                        style: 'currency',
                        currency: 'EGP',
                      })}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="p-4 bg-muted/50 rounded-md border">
                    <div className="flex justify-between items-center mb-4">
                       <h4 className="font-semibold">تفاصيل القيد:</h4>
                       {entry.status === 'draft' && (
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleApprove(entry.id)}>
                            <CheckCircle className="ml-2 h-4 w-4" />
                            موافقة
                          </Button>
                           <Button size="sm" variant="destructive" onClick={() => handleReject(entry.id)}>
                             <XCircle className="ml-2 h-4 w-4" />
                             رفض
                          </Button>
                        </div>
                      )}
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>الحساب</TableHead>
                          <TableHead className="text-left">مدين</TableHead>
                          <TableHead className="text-left">دائن</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {entry.details.map((detail, index) => (
                          <TableRow key={index}>
                            <TableCell>{detail.accountName}</TableCell>
                            <TableCell className="text-left font-mono">
                              {detail.debit > 0
                                ? detail.debit.toLocaleString('ar-EG', {
                                    style: 'currency',
                                    currency: 'EGP',
                                  })
                                : '-'}
                            </TableCell>
                            <TableCell className="text-left font-mono">
                              {detail.credit > 0
                                ? detail.credit.toLocaleString('ar-EG', {
                                    style: 'currency',
                                    currency: 'EGP',
                                  })
                                : '-'}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </>
  );
}
