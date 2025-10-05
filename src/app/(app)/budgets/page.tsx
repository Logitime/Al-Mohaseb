import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function BudgetsPage() {
  return (
    <>
      <PageHeader
        title="إدارة الميزانية"
        description="تحديد وتتبع ميزانياتك للفترات المالية المختلفة."
        action={
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" />
            إنشاء ميزانية جديدة
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>الميزانيات</CardTitle>
          <CardDescription>
            عرض وإدارة الميزانيات المعتمدة.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا توجد ميزانيات معتمدة حالياً.</p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
