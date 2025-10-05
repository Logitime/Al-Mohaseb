
'use client';

import {
  Home,
  GitMerge,
  BookText,
  Building2,
  BarChart3,
  Users,
  Settings,
  LifeBuoy,
  History,
  FileOutput,
  ArrowRightLeft,
  Target,
  Percent,
  BadgePercent,
  RefreshCcw,
  Users2,
  ShoppingCart,
  Landmark,
  Receipt,
  Package,
  Truck,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

const mainNavItems = [
  { href: '/', icon: Home, label: 'الرئيسية' },
  { href: '/sales', icon: Receipt, label: 'المبيعات' },
  { href: '/purchases', icon: ShoppingCart, label: 'المشتريات' },
  { href: '/inventory', icon: Package, label: 'المخزون' },
  { href: '/banks', icon: Landmark, label: 'البنوك' },
  { href: '/accounts', icon: GitMerge, label: 'شجرة الحسابات' },
  { href: '/journals', icon: BookText, label: 'قيود اليومية' },
  { href: '/payment-vouchers', icon: FileOutput, label: 'سندات الصرف' },
  { href: '/transactions', icon: ArrowRightLeft, label: 'الحركات' },
  { href: '/cost-centers', icon: Building2, label: 'مراكز التكلفة' },
  { href: '/budgets', icon: Target, label: 'إدارة الميزانية' },
  { href: '/taxes', icon: Percent, label: 'إعدادات الضرائب' },
  { href: '/discounts', icon: BadgePercent, label: 'الخصومات والإضافات' },
  { href: '/reconciliation', icon: RefreshCcw, label: 'التسويات' },
  { href: '/reports', icon: BarChart3, label: 'التقارير' },
  { href: '/clients', icon: Users, label: 'العملاء' },
  { href: '/suppliers', icon: Truck, label: 'الموردين' },
  { href: '/users', icon: Users2, label: 'إدارة المستخدمين' },
  { href: '/audit-log', icon: History, label: 'سجل التدقيق' },
];

const secondaryNavItems = [
  { href: '/settings', icon: Settings, label: 'الإعدادات' },
  { href: '/support', icon: LifeBuoy, label: 'الدعم الفني' },
];

export function SidebarNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold font-headline">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M12 18.513c-2.33-3.04-2.33-7.98 0-11.02C14.33 4.453 17.67 4.453 20 7.493c2.33 3.04 2.33 7.98 0 11.02C17.67 21.553 14.33 21.553 12 18.513Z"/><path d="M4 7.493C6.33 4.453 9.67 4.453 12 7.493c2.33 3.04 2.33 7.98 0 11.02C9.67 21.553 6.33 21.553 4 18.513Z"/></svg>
            <span className="">المحاسب</span>
        </Link>
        {isMobile && (
          <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
             <span className="sr-only">Toggle notifications</span>
          </Button>
        )}
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {mainNavItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={label}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                pathname === href && 'bg-muted text-primary'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t">
        <div className="flex items-center gap-3">
          {userAvatar && <Image src={userAvatar.imageUrl} width={40} height={40} alt="User" data-ai-hint={userAvatar.imageHint} className="rounded-full" />}
          <div className="flex flex-col">
            <span className="font-semibold text-sm">أحمد المصري</span>
            <span className="text-xs text-muted-foreground">ahmad@company.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
