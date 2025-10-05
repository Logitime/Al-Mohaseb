
'use client';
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
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { mockGeneralLedger } from '@/lib/data';
import Link from 'next/link';

export default function GeneralLedgerPage() {
  const { accountName, entries, openingBalance, closingBalance } =
    mockGeneralLedger;

  return (
    <>
      <PageHeader
        title="دفتر الأستاذ العام"
        description={`عرض تفصيلي لجميع حركات حساب: ${accountName}`}
      />
      <Card>
        <CardHeader>
          <CardTitle>دفتر الأستاذ: {accountName}</CardTitle>
          <CardDescription>
            للفترة من 1 مايو 2024 إلى 31 مايو 2024
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>التاريخ</TableHead>
                <TableHead>الوصف</TableHead>
                <TableHead className="text-left">مدين</TableHead>
                <TableHead className="text-left">دائن</TableHead>
                <TableHead className="text-left">الرصيد</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={4} className="font-medium">
                  رصيد افتتاحي
                </TableCell>
                <TableCell className="text-left font-mono">
                  {openingBalance.toLocaleString('ar-EG', {
                    style: 'currency',
                    currency: 'EGP',
                  })}
                </TableCell>
              </TableRow>
              {entries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.date}</TableCell>
                  <TableCell>
                    <Link href="#" className="text-primary hover:underline">
                      {entry.description}
                    </Link>
                  </TableCell>
                  <TableCell className="text-left font-mono text-green-600">
                    {entry.debit > 0
                      ? entry.debit.toLocaleString('ar-EG', {
                          style: 'currency',
                          currency: 'EGP',
                        })
                      : '-'}
                  </TableCell>
                  <TableCell className="text-left font-mono text-red-600">
                    {entry.credit > 0
                      ? entry.credit.toLocaleString('ar-EG', {
                          style: 'currency',
                          currency: 'EGP',
                        })
                      : '-'}
                  </TableCell>
                  <TableCell className="text-left font-mono">
                    {entry.balance.toLocaleString('ar-EG', {
                      style: 'currency',
                      currency: 'EGP',
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={4} className="font-bold">
                  الرصيد الختامي
                </TableCell>
                <TableCell className="text-left font-bold font-mono">
                  {closingBalance.toLocaleString('ar-EG', {
                    style: 'currency',
                    currency: 'EGP',
                  })}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
