import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Bell, Search } from 'lucide-react';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/40 bg-white/40 backdrop-blur-2xl px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1 rounded-xl border border-white/60 bg-white/50 hover:bg-white/80 hover:border-blue-300 data-[state=open]:bg-blue-100/50 backdrop-blur-md transition-all shadow-sm" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            <div className="flex items-center gap-2">
                <button className="flex size-10 items-center justify-center rounded-xl border border-white/60 bg-white/50 text-slate-600 transition-all hover:border-blue-300 hover:bg-white/80 hover:text-blue-700 hover:shadow-md backdrop-blur-md shadow-sm">
                    <Search className="h-5 w-5" />
                </button>
                <button className="flex size-10 items-center justify-center rounded-xl border border-white/60 bg-white/50 text-slate-600 transition-all hover:border-blue-300 hover:bg-white/80 hover:text-blue-700 hover:shadow-md backdrop-blur-md shadow-sm">
                    <Bell className="h-5 w-5" />
                </button>
            </div>
        </header>
    );
}
