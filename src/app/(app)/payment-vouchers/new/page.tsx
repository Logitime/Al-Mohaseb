
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { mockAccounts } from '@/lib/data';

const paymentVoucherSchema = z.object({
  payee: z.string().min(1, 'اسم المستفيد مطلوب.'),
  date: z.date({ required_error: 'تاريخ السند مطلوب.' }),
  amount: z.coerce.number().min(0.01, 'المبلغ يجب أن يكون أكبر من صفر.'),
  paymentMethod: z.enum(['نقداً', 'شيك', 'تحويل بنكي'], { required_error: 'طريقة الدفع مطلوبة.' }),
  paymentFromAccountId: z.string().min(1, 'حساب الدفع مطلوب.'),
  expenseAccountId: z.string().min(1, 'حساب المصروف مطلوب.'),
  description: z.string().min(1, 'الوصف مطلوب.'),
});

type PaymentVoucherFormValues = z.infer<typeof paymentVoucherSchema>;

export default function NewPaymentVoucherPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<PaymentVoucherFormValues>({
    resolver: zodResolver(paymentVoucherSchema),
    defaultValues: {
      date: new Date(),
    },
  });

  const onSubmit = (data: PaymentVoucherFormValues) => {
    console.log(data);
    toast({
      title: 'تم إنشاء سند الصرف!',
      description: 'تم إنشاء سند الصرف بنجاح.',
    });
    router.push('/payment-vouchers');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <PageHeader
          title="إضافة سند صرف جديد"
          description="تسجيل دفعة صادرة لمستفيد."
          action={
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => router.back()}>إلغاء</Button>
              <Button type="submit">حفظ السند</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل سند الصرف</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="payee"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المستفيد</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: شركة الكهرباء" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>تاريخ السند</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn('w-full pl-3 text-right font-normal', !field.value && 'text-muted-foreground')}
                        >
                          {field.value ? format(field.value, 'PPP') : <span>اختر تاريخ</span>}
                          <CalendarIcon className="mr-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>المبلغ</FormLabel>
                  <FormControl>
                    <Input type="number" dir="ltr" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>طريقة الدفع</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="اختر طريقة الدفع" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="نقداً">نقداً</SelectItem>
                      <SelectItem value="شيك">شيك</SelectItem>
                      <SelectItem value="تحويل بنكي">تحويل بنكي</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="paymentFromAccountId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الدفع من حساب</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="اختر حساب الدفع" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {mockAccounts.filter(a => a.type === 'أصول').map(acc => <SelectItem key={acc.id} value={acc.id}>{acc.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="expenseAccountId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تحميل على حساب</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="اختر حساب المصروف" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {mockAccounts.filter(a => a.type === 'مصروفات').map(acc => <SelectItem key={acc.id} value={acc.id}>{acc.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>الوصف</FormLabel>
                  <FormControl>
                    <Textarea placeholder="وصف لعملية الصرف..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
