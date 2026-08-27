import { usePage, Link } from '@inertiajs/react';
import {
    BookOpen,
    CalendarClock,
    CalendarDays,
    FileText,
    GraduationCap,
    LayoutGrid,
    Library,
    LogOut,
    School,
    ShieldAlert,
    Trophy,
    User,
    UserPlus,
    Users,
    ArrowUpCircle,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Button } from '@/components/ui/button';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavGroup, NavItem } from '@/types';

type NavItemWithRoles = NavItem & { roles?: string[] };

const allNavItems: Record<string, NavItemWithRoles[]> = {
    umum: [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
        },
    ],
    ppdb: [
        {
            title: 'PPDB',
            href: '/admin/ppdb',
            icon: Users,
            roles: ['Super Admin', 'Panitia PPDB'],
        },
        {
            title: 'Ranking Seleksi',
            href: '/admin/ppdb/ranking',
            icon: Trophy,
            roles: ['Super Admin', 'Panitia PPDB'],
        },
    ],
    master: [
        {
            title: 'Data Guru',
            href: '/admin/guru',
            icon: GraduationCap,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Data Siswa',
            icon: User,
            href: '/admin/siswa',
            roles: ['Super Admin', 'Staf Akademik'],
        },
    ],
    akademik: [
        {
            title: 'Tahun Ajaran',
            href: '/admin/academic/tahun-ajaran',
            icon: CalendarDays,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Semester',
            href: '/admin/academic/semester',
            icon: CalendarDays,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Rombel',
            href: '/admin/academic/rombel',
            icon: School,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Penempatan',
            href: '/admin/academic/penempatan',
            icon: UserPlus,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Mata Pelajaran',
            href: '/admin/academic/mata-pelajaran',
            icon: Library,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Jadwal',
            href: '/admin/academic/jadwal',
            icon: CalendarClock,
            roles: ['Super Admin', 'Staf Akademik', 'Guru'],
        },
        {
            title: 'Guru Inval',
            href: '/admin/academic/guru-inval',
            icon: User,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Jurnal KBM',
            icon: BookOpen,
            href: '/admin/academic/jurnal',
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Kenaikan & Rolling',
            href: '/admin/academic/kenaikan-kelas',
            icon: ArrowUpCircle,
            roles: ['Super Admin', 'Staf Akademik'],
        },
        {
            title: 'Manajemen Rapor',
            icon: FileText,
            href: '/admin/academic/report-cards',
            roles: ['Super Admin', 'Staf Akademik', 'Guru'],
        },
    ],
    portal: [
        {
            title: 'Jadwal Mengajar',
            href: '/guru/jadwal',
            icon: CalendarClock,
            roles: ['Guru'],
        },
        {
            title: 'Input Nilai',
            icon: GraduationCap,
            href: '/guru/grades',
            roles: ['Guru'],
        },
        {
            title: 'Laporan Belajar',
            icon: BookOpen,
            href: '/siswa/report-cards',
            roles: ['Siswa'],
        },
        {
            title: 'Dashboard Orang Tua',
            icon: Users,
            href: '/orang-tua/dashboard',
            roles: ['Orang Tua'],
        },
    ],
};

const groupLabels: Record<string, string> = {
    umum: 'Umum',
    ppdb: 'Penerimaan',
    master: 'Data Induk',
    akademik: 'Akademik',
    portal: 'Portal',
};

export function AppSidebar() {
    const { auth } = usePage<any>().props;
    const user = auth?.user;
    const isImpersonating = user?.is_impersonating;
    const userRoles: string[] = user?.roles ?? [];

    const mainNavGroups: NavGroup[] = Object.entries(allNavItems)
        .map(([groupKey, items]) => ({
            title: groupLabels[groupKey] ?? groupKey,
            items: items
                .filter((item) => {
                    if (!item.roles) {
                        return true;
                    }

                    if (!item.roles.some((role) => userRoles.includes(role))) {
                        return false;
                    }

                    if (item.title === 'Manajemen Rapor' && userRoles.includes('Guru') && !userRoles.includes('Super Admin') && !userRoles.includes('Staf Akademik')) {
                        return !!user?.is_wali_kelas;
                    }

                    return true;
                })
                .map((item) => {
                    if (item.title === 'Jadwal' && userRoles.includes('Guru') && !userRoles.includes('Super Admin') && !userRoles.includes('Staf Akademik')) {
                        return { ...item, href: '/guru/jadwal' };
                    }

                    return item;
                }),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="bg-white/40 backdrop-blur-3xl shadow-xl shadow-blue-900/5"
        >
            <SidebarHeader className="border-b border-white/40 bg-transparent">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="hover:bg-white/50 data-[state=open]:bg-white/50 transition-all"
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="bg-transparent">
                {isImpersonating && (
                    <div className="mx-2 my-2 rounded-lg bg-amber-500/10 p-3 ring-1 ring-amber-500/20">
                        <div className="flex items-center gap-3">
                            <div className="rounded-md bg-amber-500 p-1.5 text-white">
                                <ShieldAlert className="h-4 w-4" />
                            </div>
                            <div className="flex flex-col flex-1 min-w-0">
                                <p className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400 leading-tight">Penyamaran</p>
                                <p className="text-xs truncate font-medium text-amber-700 dark:text-amber-300">{user.name}</p>
                            </div>
                        </div>
                        <Button
                            variant="secondary"
                            size="sm"
                            className="w-full mt-2 bg-amber-500 text-white hover:bg-amber-600 h-7 text-xs shadow-sm ring-1 ring-amber-600/20"
                            asChild
                        >
                            <a href="/admin/impersonate/leave">
                                <LogOut className="mr-1.5 h-3 w-3" /> Kembali ke Admin
                            </a>
                        </Button>
                    </div>
                )}
                <NavMain groups={mainNavGroups} />
            </SidebarContent>

            <SidebarFooter className="border-t border-white/40 bg-transparent">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
