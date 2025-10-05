
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  DollarSign,
  ArrowDown,
  ArrowUp,
  Receipt,
  Banknote,
  ShoppingCart,
  GitMerge,
  BookText,
  BarChart3,
  ArrowRightLeft,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { PageHeader } from '@/components/page-header';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

const chartData = [
  { month: 'يناير', revenue: 18600, expenses: 8000 },
  { month: 'فبراير', revenue: 30500, expenses: 12000 },
  { month: 'مارس', revenue: 23700, expenses: 10000 },
  { month: 'أبريل', revenue: 7300, expenses: 6000 },
  { month: 'مايو', revenue: 20900, expenses: 9500 },
  { month: 'يونيو', revenue: 21400, expenses: 11000 },
];

const chartConfig = {
  revenue: {
    label: 'الإيرادات',
    color: 'hsl(var(--chart-1))',
  },
  expenses: {
    label: 'المصروفات',
    color: 'hsl(var(--chart-2))',
  },
};

const accountantLinks = [
  {
    title: 'شجرة الحسابات',
    description: 'عرض وتعديل دليل الحسابات.',
    icon: GitMerge,
    href: '/accounts',
  },
  {
    title: 'قيود اليومية',
    description: 'تسجيل ومراجعة الحركات المالية.',
    icon: BookText,
    href: '/journals',
  },
  {
    title: 'التقارير المالية',
    description: 'تحليل الأداء المالي للشركة.',
    icon: BarChart3,
    href: '/reports',
  },
  {
    title: 'كافة الحركات',
    description: 'استعراض جميع التعاملات المالية.',
    icon: ArrowRightLeft,
    href: '/transactions',
  },
];


export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div>جارٍ التحميل...</div>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="لوحة المعلومات"
        description="نظرة عامة على الوضع المالي لشركتك."
      />
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              إجمالي الأصول
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">150,000.00 ج.م</div>
            <p className="text-xs text-muted-foreground">
              +2.1% عن الشهر الماضي
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              إجمالي الخصوم
            </CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50,000.00 ج.م</div>
            <p className="text-xs text-muted-foreground">
              +5.4% عن الشهر الماضي
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              فواتير المبيعات (هذا الشهر)
            </CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">55,000.00 ج.م</div>
            <p className="text-xs text-muted-foreground">+12 فاتورة جديدة</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              فواتير المشتريات (هذا الشهر)
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28,500.00 ج.م</div>
            <p className="text-xs text-muted-foreground">+8 فواتير جديدة</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>الإيرادات مقابل المصروفات</CardTitle>
            <CardDescription>
              مقارنة بين الإيرادات والمصروفات الشهرية خلال آخر 6 أشهر.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                 <YAxis
                    tickFormatter={(value) => `${Number(value) / 1000}k`}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dashed" />}
                />
                <Bar
                  dataKey="revenue"
                  fill="var(--color-revenue)"
                  radius={4}
                />
                <Bar
                  dataKey="expenses"
                  fill="var(--color-expenses)"
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
       <div className="grid gap-4 md:gap-8">
        <div>
          <h2 className="text-2xl font-headline font-bold mb-4">وصول سريع</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {accountantLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                <Card className="hover:border-primary hover:shadow-lg transition-all duration-200 h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <link.icon className="w-8 h-8 text-primary mt-1" />
                      <div className="flex flex-col">
                        <CardTitle>{link.title}</CardTitle>
                        <CardDescription>{link.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
