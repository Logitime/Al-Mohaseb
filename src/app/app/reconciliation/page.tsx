
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function ReconciliationPage() {
  return (
    <>
      <PageHeader
        title="أدوات التسوية"
        description="تسوية الحركات البنكية مع السجلات المحاسبية."
        action={
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            بدء تسوية جديدة
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>سجل التسويات</CardTitle>
          <CardDescription>
            عرض عمليات التسوية السابقة والحالية.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا توجد عمليات تسوية مسجلة.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
