
'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { CalendarIcon, PlusCircle, Trash2 } from 'lucide-react';
import { useFieldArray, useForm } from 'react-hook-form';
import * as z from 'zod';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { mockAccounts } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

const journalEntrySchema = z.object({
  date: z.date({ required_error: 'تاريخ القيد مطلوب.' }),
  description: z.string().min(1, 'الوصف مطلوب.'),
  details: z
    .array(
      z.object({
        accountId: z.string().min(1, 'الحساب مطلوب.'),
        debit: z.coerce.number().min(0).default(0),
        credit: z.coerce.number().min(0).default(0),
      })
    )
    .min(2, 'يجب أن يحتوي القيد على حركتين على الأقل.')
    .refine(
      (details) => {
        const totalDebit = details.reduce((sum, d) => sum + d.debit, 0);
        const totalCredit = details.reduce((sum, d) => sum + d.credit, 0);
        return totalDebit === totalCredit;
      },
      { message: 'يجب أن يكون إجمالي المدين مساوياً لإجمالي الدائن.' }
    ),
});

type JournalEntryFormValues = z.infer<typeof journalEntrySchema>;

export default function NewJournalEntryPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<JournalEntryFormValues>({
    resolver: zodResolver(journalEntrySchema),
    defaultValues: {
      date: new Date(),
      description: '',
      details: [
        { accountId: '', debit: 0, credit: 0 },
        { accountId: '', debit: 0, credit: 0 },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'details',
  });

  const onSubmit = (data: JournalEntryFormValues) => {
    console.log({ ...data, status: 'draft' }); // New journals are saved as draft
    toast({
      title: 'تم حفظ القيد كمسودة!',
      description: `تم حفظ القيد للمراجعة والموافقة.`,
    });
    router.push('/journals');
  };

  const totalDebit = form.watch('details').reduce((sum, d) => sum + (d.debit || 0), 0);
  const totalCredit = form.watch('details').reduce((sum, d) => sum + (d.credit || 0), 0);


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <PageHeader
          title="إنشاء قيد يومية جديد"
          description="سجل حركة مالية جديدة في دفتر اليومية."
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل القيد</CardTitle>
            <CardDescription>
              أدخل المعلومات الأساسية وتفاصيل الحركات للقيد الجديد.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>تاريخ القيد</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-right font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>اختر تاريخ</span>
                            )}
                            <CalendarIcon className="mr-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الوصف</FormLabel>
                    <FormControl>
                      <Textarea placeholder="مثال: دفع فاتورة الكهرباء" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">تفاصيل الحركات</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-2/5">الحساب</TableHead>
                    <TableHead>مدين</TableHead>
                    <TableHead>دائن</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => (
                    <TableRow key={field.id}>
                      <TableCell>
                        <FormField
                          control={form.control}
                          name={`details.${index}.accountId`}
                          render={({ field }) => (
                            <FormItem>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                dir="rtl"
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="اختر حساب" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {mockAccounts.filter(a => a.children?.length === 0 || !a.children).map((account) => (
                                    <SelectItem key={account.id} value={account.id}>
                                      {account.name} ({account.code})
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </TableCell>
                      <TableCell>
                        <FormField
                          control={form.control}
                          name={`details.${index}.debit`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input type="number" {...field} dir='ltr' />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </TableCell>
                      <TableCell>
                        <FormField
                          control={form.control}
                          name={`details.${index}.credit`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input type="number" {...field} dir='ltr' />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => remove(index)}
                          disabled={fields.length <= 2}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => append({ accountId: '', debit: 0, credit: 0 })}
              >
                <PlusCircle className="ml-2 h-4 w-4" />
                إضافة حركة
              </Button>
               {form.formState.errors.details && (
                <p className="text-sm font-medium text-destructive mt-2">
                  {form.formState.errors.details.root?.message}
                </p>
              )}
            </div>

             <div className="flex justify-end items-center gap-6 pt-4 border-t">
                <div className='font-mono text-lg'>
                  <span className='font-medium text-muted-foreground'>الإجمالي:</span>
                  <span className={cn('font-bold mr-4', totalDebit !== totalCredit ? 'text-destructive' : 'text-green-600')}>{totalDebit.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</span>
                </div>
                 <div className='font-mono text-lg'>
                  <span className={cn('font-bold', totalDebit !== totalCredit ? 'text-destructive' : 'text-green-600')}>{totalCredit.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</span>
                </div>
            </div>

          </CardContent>
          <CardFooter className="flex justify-start gap-2">
            <Button type="submit">حفظ كمسودة</Button>
            <Button variant="ghost" onClick={() => router.back()}>
              إلغاء
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
