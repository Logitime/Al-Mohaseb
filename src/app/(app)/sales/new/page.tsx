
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
import { useToast } from '@/hooks/use-toast';
import { mockClients, mockInventoryItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const salesBillSchema = z.object({
  clientId: z.string().min(1, 'العميل مطلوب.'),
  date: z.date({ required_error: 'تاريخ الفاتورة مطلوب.' }),
  items: z
    .array(
      z.object({
        itemId: z.string().min(1, 'المنتج مطلوب.'),
        quantity: z.coerce.number().min(1, 'الكمية مطلوبة.'),
        unitPrice: z.coerce.number().min(0.01, 'السعر مطلوب.'),
      })
    )
    .min(1, 'يجب إضافة منتج واحد على الأقل.'),
});

type SalesBillFormValues = z.infer<typeof salesBillSchema>;

export default function NewSalesBillPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<SalesBillFormValues>({
    resolver: zodResolver(salesBillSchema),
    defaultValues: {
      date: new Date(),
      clientId: '',
      items: [{ itemId: '', quantity: 1, unitPrice: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const onSubmit = (data: SalesBillFormValues) => {
    console.log({ ...data, status: 'draft' });
    toast({
      title: 'تم حفظ الفاتورة كمسودة!',
      description: `تم حفظ الفاتورة بنجاح.`,
    });
    router.push('/sales');
  };
  
  const items = form.watch('items');

  // When an item is selected, update its unit price to the selling price
  const selectedItems = form.watch('items');
  useEffect(() => {
    selectedItems.forEach((selectedItem, index) => {
      const inventoryItem = mockInventoryItems.find(i => i.id === selectedItem.itemId);
      if (inventoryItem && inventoryItem.sellingPrice !== selectedItem.unitPrice) {
        form.setValue(`items.${index}.unitPrice`, inventoryItem.sellingPrice);
      }
    });
  }, [selectedItems, form]);


  const subtotal = items.reduce((acc, item) => acc + (item.quantity || 0) * (item.unitPrice || 0), 0);
  const vat = subtotal * 0.14; // VAT in Egypt is 14%
  const total = subtotal + vat;
  

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <PageHeader
          title="إنشاء فاتورة مبيعات"
          description="إصدار فاتورة جديدة لأحد العملاء."
           action={
            <Button type="submit">حفظ الفاتورة</Button>
          }
        />
        <Card>
          <CardHeader>
            <CardTitle>تفاصيل الفاتورة</CardTitle>
            <CardDescription>
              أدخل معلومات العميل وتفاصيل الفاتورة.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="clientId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>العميل</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر عميل" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {mockClients.map((client) => (
                            <SelectItem key={client.id} value={client.id}>
                              {client.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>تاريخ الفاتورة</FormLabel>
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
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">بنود الفاتورة</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-2/5">المنتج</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>سعر الوحدة</TableHead>
                    <TableHead>الإجمالي</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => {
                    const item = items[index];
                    const itemTotal = (item.quantity || 0) * (item.unitPrice || 0);
                    return (
                        <TableRow key={field.id}>
                        <TableCell>
                             <FormField
                                control={form.control}
                                name={`items.${index}.itemId`}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} defaultValue={field.value} dir="rtl">
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="اختر منتج" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {mockInventoryItems.map((item) => (
                                        <SelectItem key={item.id} value={item.id}>
                                            {item.name}
                                        </SelectItem>
                                        ))}
                                    </SelectContent>
                                    </Select>
                                )}
                            />
                        </TableCell>
                        <TableCell>
                            <FormField control={form.control} name={`items.${index}.quantity`} render={({ field }) => (<Input type="number" {...field} dir="ltr" />)} />
                        </TableCell>
                        <TableCell>
                            <FormField control={form.control} name={`items.${index}.unitPrice`} render={({ field }) => (<Input type="number" {...field} dir="ltr" />)} />
                        </TableCell>
                        <TableCell className="font-mono">
                            {itemTotal.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}
                        </TableCell>
                        <TableCell>
                            <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1} >
                            <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </TableCell>
                        </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
              <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => append({ itemId: '', quantity: 1, unitPrice: 0 })} >
                <PlusCircle className="ml-2 h-4 w-4" />
                إضافة بند
              </Button>
            </div>
            
            <div className="flex justify-end pt-4 border-t">
                <div className="w-full max-w-xs space-y-2 font-mono">
                    <div className="flex justify-between">
                        <span>المجموع الفرعي:</span>
                        <span>{subtotal.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>ضريبة القيمة المضافة (14%):</span>
                        <span>{vat.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>الإجمالي:</span>
                        <span>{total.toLocaleString('ar-EG', { style: 'currency', currency: 'EGP' })}</span>
                    </div>
                </div>
            </div>

          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
