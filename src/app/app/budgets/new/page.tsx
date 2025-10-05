
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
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
import { PlusCircle, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockAccounts } from '@/lib/data';

const budgetSchema = z.object({
  name: z.string().min(1, 'اسم الميزانية مطلوب.'),
  period: z.string().min(1, 'فترة الميزانية مطلوبة.'),
  items: z.array(z.object({
    accountId: z.string().min(1, 'الحساب مطلوب.'),
    amount: z.coerce.number().min(1, 'المبلغ يجب أن يكون أكبر من صفر.'),
  })).min(1, 'يجب إضافة بند واحد على الأقل.'),
});

type BudgetFormValues = z.infer<typeof budgetSchema>;

export default function NewBudgetPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      name: '',
      period: '',
      items: [{ accountId: '', amount: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const onSubmit = (data: BudgetFormValues) => {
    console.log(data);
    toast({
      title: 'تم إنشاء الميزانية!',
      description: `تم إنشاء الميزانية "${data.name}" بنجاح.`,
    });
    router.push('/budgets');
  };

  const totalBudget = form.watch('items').reduce((sum, item) => sum + (item.amount || 0), 0);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <PageHeader
          title="إنشاء ميزانية جديدة"
          description="تحديد المبالغ التقديرية للحسابات المختلفة خلال فترة معينة."
          action={
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => router.back()}>إلغاء</Button>
              <Button type="submit">حفظ الميزانية</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل الميزانية</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>اسم الميزانية</FormLabel>
                    <FormControl>
                        <Input placeholder="مثال: ميزانية المصروفات للربع الثالث" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="period"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>الفترة</FormLabel>
                    <FormControl>
                        <Input placeholder="مثال: الربع الثالث 2024" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
             <div>
              <h3 className="text-lg font-medium mb-4">بنود الميزانية</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-3/5">الحساب</TableHead>
                    <TableHead>المبلغ المرصود</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => (
                    <TableRow key={field.id}>
                      <TableCell>
                        <FormField
                          control={form.control}
                          name={`items.${index}.accountId`}
                          render={({ field }) => (
                            <FormItem>
                              <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="اختر حساب" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {mockAccounts.filter(a => a.type === 'مصروفات' || a.type === 'إيرادات').map((account) => (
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
                          name={`items.${index}.amount`}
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
                          disabled={fields.length <= 1}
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
                onClick={() => append({ accountId: '', amount: 0 })}
              >
                <PlusCircle className="ml-2 h-4 w-4" />
                إضافة بند
              </Button>
            </div>
             <div className="flex justify-end pt-4 border-t">
                <div className="w-full max-w-xs space-y-2 font-mono">
                    <div className="flex justify-between font-bold text-lg">
                        <span>إجمالي الميزانية:</span>
                        <span>{totalBudget.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</span>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
