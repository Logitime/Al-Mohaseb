'use client';

import {
  Home,
  GitMerge,
  BookText,
  Building2,
  BarChart3,
  Users,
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
  ChevronDown,
  Settings,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '../ui/button';
import { useState } from 'react';

const mainNavItems = [
  { href: '/', icon: Home, label: 'الرئيسية' },
];

const operationsSubMenu = [
  { href: '/sales', icon: Receipt, label: 'المبيعات' },
  { href: '/purchases', icon: ShoppingCart, label: 'المشتريات' },
  { href: '/inventory', icon: Package, label: 'المخزون' },
];

const accountingSubMenu = [
    { href: '/accounts', icon: GitMerge, label: 'شجرة الحسابات' },
    { href: '/journals', icon: BookText, label: 'قيود اليومية' },
    { href: '/payment-vouchers', icon: FileOutput, label: 'سندات الصرف' },
    { href: '/transactions', icon: ArrowRightLeft, label: 'الحركات' },
    { href: '/banks', icon: Landmark, label: 'البنوك' },
];

const entitiesSubMenu = [
    { href: '/clients', icon: Users, label: 'العملاء' },
    { href: '/suppliers', icon: Truck, label: 'الموردين' },
];

const analysisSubMenu = [
    { href: '/reports', icon: BarChart3, label: 'التقارير' },
    { href: '/cost-centers', icon: Building2, label: 'مراكز التكلفة' },
    { href: '/budgets', icon: Target, label: 'إدارة الميزانية' },
];

const settingsSubMenu = [
    { href: '/taxes', icon: Percent, label: 'إعدادات الضرائب' },
    { href: '/discounts', icon: BadgePercent, label: 'الخصومات والإضافات' },
    { href: '/reconciliation', icon: RefreshCcw, label: 'التسويات' },
    { href: '/users', icon: Users2, label: 'إدارة المستخدمين' },
    { href: '/audit-log', icon: History, label: 'سجل التدقيق' },
];


const NavLink = ({ href, icon: Icon, label, pathname }: { href: string; icon: any; label: string, pathname: string }) => (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
        pathname === href && 'bg-muted text-primary'
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
);

const SubMenu = ({ title, items, pathname, icon: Icon }: { title: string, items: typeof operationsSubMenu, pathname: string, icon: any}) => {
    const [isOpen, setIsOpen] = useState(items.some(item => pathname.startsWith(item.href)));
    
    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <CollapsibleTrigger asChild>
                <Button variant="ghost" className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary [&[data-state=open]>svg]:rotate-180">
                    <span className='flex items-center gap-3'>
                        <Icon className="h-4 w-4" />
                        {title}
                    </span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-1 pr-8 pt-1">
                {items.map(({ href, label }) => (
                     <Link
                        key={label}
                        href={href}
                        className={cn(
                            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary text-sm',
                            pathname.startsWith(href) && 'bg-muted text-primary'
                        )}
                    >
                        {label}
                    </Link>
                ))}
            </CollapsibleContent>
        </Collapsible>
    )
};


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
      </div>
      <div className="flex-1 overflow-y-auto">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {mainNavItems.map((item) => <NavLink key={item.href} {...item} pathname={pathname} />)}
          <SubMenu title="العمليات" items={operationsSubMenu} pathname={pathname} icon={Receipt} />
          <SubMenu title="المحاسبة" items={accountingSubMenu} pathname={pathname} icon={GitMerge} />
          <SubMenu title="الجهات" items={entitiesSubMenu} pathname={pathname} icon={Users} />
          <SubMenu title="التحليل" items={analysisSubMenu} pathname={pathname} icon={BarChart3} />
          <SubMenu title="الإعدادات" items={settingsSubMenu} pathname={pathname} icon={Settings} />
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
