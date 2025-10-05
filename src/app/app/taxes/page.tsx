
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function TaxesPage() {
  return (
    <>
      <PageHeader
        title="إعدادات الضرائب"
        description="إدارة قواعد الضرائب المطبقة على الفواتير والحركات."
        action={
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة قاعدة ضريبية
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>قواعد الضرائب</CardTitle>
          <CardDescription>
            قائمة بقواعد الضرائب المطبقة في النظام.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا توجد قواعد ضريبية معرفة حالياً.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
