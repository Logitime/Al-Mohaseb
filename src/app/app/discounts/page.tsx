
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function DiscountsPage() {
  return (
    <>
      <PageHeader
        title="الخصومات والإضافات"
        description="إدارة الخصومات والإضافات المطبقة على الفواتير."
        action={
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إضافة خصم أو إضافة
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>قائمة الخصومات والإضافات</CardTitle>
          <CardDescription>
            عرض جميع الخصومات والإضافات المعرفة في النظام.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا توجد خصومات أو إضافات معرفة حالياً.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
