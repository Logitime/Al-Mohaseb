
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

const costCenterSchema = z.object({
  name: z.string().min(1, 'اسم مركز التكلفة مطلوب.'),
  code: z.string().min(1, 'رمز مركز التكلفة مطلوب.'),
});

type CostCenterFormValues = z.infer<typeof costCenterSchema>;

export default function NewCostCenterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<CostCenterFormValues>({
    resolver: zodResolver(costCenterSchema),
    defaultValues: {
      name: '',
      code: '',
    },
  });

  const onSubmit = (data: CostCenterFormValues) => {
    console.log(data);
    toast({
      title: 'تم إنشاء مركز التكلفة!',
      description: `تم إنشاء مركز التكلفة "${data.name}" بنجاح.`,
    });
    router.push('/cost-centers');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <PageHeader
          title="إضافة مركز تكلفة جديد"
          description="إنشاء مركز تكلفة لتتبع النفقات والإيرادات لمشروع أو قسم معين."
          action={
             <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => router.back()}>إلغاء</Button>
              <Button type="submit">حفظ</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل مركز التكلفة</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم مركز التكلفة</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: مشروع تطوير الموقع" {...field} />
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
                  <FormLabel>الرمز</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: 101" {...field} />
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
