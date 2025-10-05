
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
import { Textarea } from '@/components/ui/textarea';

const inventoryItemSchema = z.object({
  name: z.string().min(1, 'اسم المنتج مطلوب.'),
  sku: z.string().min(1, 'SKU مطلوب.'),
  quantity: z.coerce.number().min(0, 'الكمية لا يمكن أن تكون سالبة.'),
  costPrice: z.coerce.number().min(0, 'سعر التكلفة لا يمكن أن يكون سالب.'),
  sellingPrice: z.coerce.number().min(0, 'سعر البيع لا يمكن أن يكون سالب.'),
  description: z.string().optional(),
});

type InventoryItemFormValues = z.infer<typeof inventoryItemSchema>;

export default function NewInventoryItemPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<InventoryItemFormValues>({
    resolver: zodResolver(inventoryItemSchema),
    defaultValues: {
      name: '',
      sku: '',
      quantity: 0,
      costPrice: 0,
      sellingPrice: 0,
      description: '',
    },
  });

  const onSubmit = (data: InventoryItemFormValues) => {
    console.log(data);
    toast({
      title: 'تم إنشاء المنتج!',
      description: `تمت إضافة المنتج "${data.name}" إلى المخزون بنجاح.`,
    });
    router.push('/inventory');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <PageHeader
          title="إضافة منتج جديد"
          description="إنشاء منتج جديد في سجل المخزون."
          action={
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => router.back()}>إلغاء</Button>
              <Button type="submit">حفظ المنتج</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل المنتج</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المنتج</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: لابتوب ديل G15" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sku"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SKU (رمز المنتج)</FormLabel>
                  <FormControl>
                    <Input placeholder="مثال: LP-G15-01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الكمية المبدئية</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="costPrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>سعر التكلفة</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sellingPrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>سعر البيع</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} dir="ltr" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>الوصف (اختياري)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="وصف تفصيلي للمنتج..." {...field} />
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
