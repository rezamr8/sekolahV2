import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import type { AppLayoutProps } from '@/types';

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    return (
        <AppShell variant="sidebar">
            {/* Global Animated Background Theme */}
            <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/30">
                <div className="absolute top-0 right-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 animate-pulse rounded-full bg-gradient-to-br from-blue-400/20 to-indigo-400/20 blur-[100px]" style={{ animationDuration: '7s' }} />
                <div className="absolute bottom-0 left-0 h-[600px] w-[600px] -translate-x-1/4 translate-y-1/3 animate-pulse rounded-full bg-gradient-to-tr from-indigo-400/20 to-purple-400/20 blur-[120px]" style={{ animationDuration: '9s' }} />
                <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-br from-purple-400/10 to-pink-400/10 blur-[100px]" style={{ animationDuration: '11s' }} />
            </div>

            <AppSidebar />
            <AppContent variant="sidebar" className="overflow-x-hidden bg-transparent">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                <main className="p-4 md:p-6">{children}</main>
            </AppContent>
        </AppShell>
    );
}
