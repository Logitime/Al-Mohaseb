
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const bankAccountSchema = z.object({
  bankName: z.string().min(1, 'اسم البنك مطلوب.'),
  accountNumber: z.string().min(1, 'رقم الحساب مطلوب.'),
  balance: z.coerce.number().min(0, 'الرصيد لا يمكن أن يكون سالب.'),
  currency: z.literal('SAR', { required_error: 'العملة مطلوبة.' }),
});

type BankAccountFormValues = z.infer<typeof bankAccountSchema>;

export default function NewBankAccountPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<BankAccountFormValues>({
    resolver: zodResolver(bankAccountSchema),
    defaultValues: {
      bankName: '',
      accountNumber: '',
      balance: 0,
      currency: 'SAR',
    },
  });

  const onSubmit = (data: BankAccountFormValues) => {
    console.log(data);
    toast({
      title: 'تم إنشاء الحساب البنكي!',
      description: `تم إنشاء حساب ${data.bankName} بنجاح.`,
    });
    router.push('/banks');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <PageHeader
          title="إضافة حساب بنكي جديد"
          description="تسجيل حساب بنكي جديد للشركة."
          action={
             <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => router.back()}>إلغاء</Button>
              <Button type="submit">حفظ الحساب</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل الحساب البنكي</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="bankName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم البنك</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: بنك الرياض" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رقم الحساب</FormLabel>
                  <FormControl>
                    <Input placeholder="SAxxxxxxxxxxxxxxxxxxxx" dir="ltr" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="balance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الرصيد الافتتاحي</FormLabel>
                  <FormControl>
                    <Input type="number" dir="ltr" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="currency"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>العملة</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl" disabled>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر العملة" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                      </SelectContent>
                    </Select>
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
