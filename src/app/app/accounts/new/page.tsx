
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { mockAccounts } from '@/lib/data';
import { useRouter } from 'next/navigation';

const accountSchema = z.object({
  name: z.string().min(1, 'اسم الحساب مطلوب.'),
  code: z.string().min(1, 'رمز الحساب مطلوب.'),
  type: z.enum(['أصول', 'خصوم', 'حقوق ملكية', 'إيرادات', 'مصروفات'], {
    required_error: 'نوع الحساب مطلوب.',
  }),
  parentId: z.string().nullable(),
});

type AccountFormValues = z.infer<typeof accountSchema>;

export default function NewAccountPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: '',
      code: '',
      type: undefined,
      parentId: null,
    },
  });

  const onSubmit = (data: AccountFormValues) => {
    console.log(data);
    toast({
      title: 'تم إنشاء الحساب!',
      description: `تم إنشاء حساب "${data.name}" بنجاح.`,
    });
    router.push('/accounts');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <PageHeader
          title="إضافة حساب جديد"
          description="إنشاء حساب جديد في شجرة الحسابات."
          action={
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => router.back()}>إلغاء</Button>
              <Button type="submit">حفظ الحساب</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل الحساب</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم الحساب</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: حساب البنك الأهلي" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>رمز الحساب</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: 1111" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نوع الحساب</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر نوع الحساب" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="أصول">أصول</SelectItem>
                      <SelectItem value="خصوم">خصوم</SelectItem>
                      <SelectItem value="حقوق ملكية">حقوق ملكية</SelectItem>
                      <SelectItem value="إيرادات">إيرادات</SelectItem>
                      <SelectItem value="مصروفات">مصروفات</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="parentId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الحساب الرئيسي (اختياري)</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value ?? ''} dir="rtl">
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر حساب رئيسي إن وجد" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="">بلا حساب رئيسي</SelectItem>
                      {mockAccounts.map(account => (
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
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
