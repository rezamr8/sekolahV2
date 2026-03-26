import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-3 py-2">
            <SidebarGroupLabel className="px-2 text-xs font-semibold text-slate-500">
                Menu Utama
            </SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item, index) => {
                    const isActive = isCurrentUrl(item.href);
                    const colorClasses = isActive
                        ? 'bg-blue-600 bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30 border-0'
                        : 'hover:bg-white/50 hover:text-blue-700 hover:shadow-sm border border-transparent hover:border-white/60 text-slate-700';

                    const iconColorClass = isActive
                        ? 'text-white'
                        : index === 0
                            ? 'text-blue-600'
                            : index === 1
                              ? 'text-indigo-600'
                              : index === 2
                                ? 'text-purple-600'
                                : 'text-pink-600';

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive}
                                tooltip={{ children: item.title }}
                                className={`rounded-xl transition-all duration-200 ${colorClasses}`}
                            >
                                <Link href={item.href} prefetch>
                                    {item.icon && (
                                        <span className={iconColorClass}>
                                            <item.icon />
                                        </span>
                                    )}
                                    <span className="font-medium">{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
