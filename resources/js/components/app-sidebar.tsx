import { usePage, Link } from '@inertiajs/react';
import {
    BookOpen,
    CalendarClock,
    CalendarDays,
    FileText,
    FolderGit2,
    GraduationCap,
    LayoutGrid,
    Library,
    School,
    Trophy,
    User,
    UserPlus,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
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
import type { NavItem } from '@/types';

type NavItemWithRoles = NavItem & { roles?: string[] };

const allNavItems: NavItemWithRoles[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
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
    {
        title: 'Tahun Ajaran',
        href: '/admin/academic/tahun-ajaran',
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
    {
        title: 'Input Nilai',
        icon: GraduationCap,
        href: '/guru/grades',
        roles: ['Guru'],
    },
    {
        title: 'Jurnal KBM',
        icon: BookOpen,
        href: '/admin/academic/jurnal',
        roles: ['Super Admin', 'Staf Akademik'],
    },
    {
        title: 'Manajemen Rapor',
        icon: FileText,
        href: '/admin/academic/report-cards',
        roles: ['Super Admin', 'Staf Akademik', 'Guru'],
    },
    {
        title: 'Laporan Belajar',
        icon: BookOpen,
        href: '/siswa/report-cards',
        roles: ['Siswa'],
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const userRoles: string[] = (auth?.user as Record<string, unknown>)?.roles as string[] ?? [];

    const mainNavItems: NavItem[] = allNavItems.filter((item) => {
        if (!item.roles) {
            return true;
        }
        return item.roles.some((role) => userRoles.includes(role));
    });

    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="border-r border-white/40 bg-white/40 backdrop-blur-3xl shadow-xl shadow-blue-900/5"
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
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-white/40 bg-transparent">
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
