import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavGroup } from '@/types';

export function NavMain({ groups = [] }: { groups: NavGroup[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <>
            {groups.map((group) => (
                <SidebarGroup key={group.title} className="px-2 py-1.5">
                    <SidebarGroupLabel className="px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {group.title}
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {group.items.map((item, index) => {
                            const isActive = isCurrentUrl(item.href);
                            const colorClasses = isActive
                                ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30'
                                : 'hover:bg-white/50 hover:text-blue-700 hover:shadow-sm text-slate-700';

                            const iconColorClass = isActive
                                ? 'text-white'
                                : index % 4 === 0
                                  ? 'text-blue-600'
                                  : index % 4 === 1
                                    ? 'text-indigo-600'
                                    : index % 4 === 2
                                      ? 'text-emerald-600'
                                      : 'text-amber-600';

                            return (
                                <SidebarMenuItem key={`${group.title}-${item.title}`}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={isActive}
                                        tooltip={{ children: item.title }}
                                        className={`rounded-xl transition-[color,box-shadow,background-color] duration-200 ${colorClasses}`}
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
            ))}
        </>
    );
}
