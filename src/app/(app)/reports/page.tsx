import { PageHeader } from '@/components/page-header';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { BarChart, FileText, Scale, Building } from 'lucide-react';
import Link from 'next/link';

const reports = [
  {
    title: 'الميزانية العمومية',
    description: 'عرض الأصول والخصوم وحقوق الملكية في نقطة زمنية.',
    icon: Scale,
    href: '#',
  },
  {
    title: 'قائمة الدخل',
    description: 'ملخص الإيرادات والمصروفات خلال فترة زمنية.',
    icon: BarChart,
    href: '#',
  },
  {
    title: 'كشف حساب',
    description: 'تفصيل الحركات لحساب معين.',
    icon: FileText,
    href: '#',
  },
  {
    title: 'تقرير مراكز التكلفة',
    description: 'تحليل النفقات والإيرادات حسب مركز التكلفة.',
    icon: Building,
    href: '#',
  },
];

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="التقارير المالية"
        description="إنشاء وتحليل التقارير المالية الرئيسية."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <Link href={report.href} key={index}>
            <Card className="hover:border-primary hover:shadow-lg transition-all duration-200 h-full">
              <CardHeader>
                <div className="flex items-center gap-4">
                    <report.icon className="w-8 h-8 text-primary" />
                    <div className='flex flex-col'>
                        <CardTitle className="font-headline">{report.title}</CardTitle>
                        <CardDescription>{report.description}</CardDescription>
                    </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
