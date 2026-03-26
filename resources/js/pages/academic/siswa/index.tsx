import { Head, Link, router } from '@inertiajs/react';
import { UserIcon, Search, School, UserCheck, Inbox, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState, useCallback, useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Siswa',
        href: '/admin/siswa',
    },
];

export default function Index({ siswas, filters }: { siswas: any, filters: any }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(
                    '/admin/siswa',
                    { search: searchTerm },
                    { preserveState: true, preserveScroll: true, replace: true }
                );
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Siswa" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Data Siswa Aktif
                        </h1>
                        <p className="text-muted-foreground">
                            Monitoring data siswa yang telah terdaftar dan aktif
                            belajar.
                        </p>
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <div className="mb-2 flex items-center gap-4 text-indigo-600 dark:text-indigo-400">
                            <UserCheck className="h-5 w-5" />
                            <span className="text-sm font-medium">
                                Siswa Aktif
                            </span>
                        </div>
                        <h3 className="text-3xl font-bold">{siswas.total}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                            +0 bulan ini
                        </p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <div className="flex flex-col justify-between gap-4 border-b bg-muted/30 p-4 md:flex-row md:items-center">
                        <div className="relative max-w-sm flex-1">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Cari NIS, nama, atau email..."
                                className="bg-background pl-9"
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                            <Badge
                                variant="secondary"
                                className="cursor-pointer"
                            >
                                Semua
                            </Badge>
                            <Badge variant="outline" className="cursor-pointer">
                                Kelas X
                            </Badge>
                            <Badge variant="outline" className="cursor-pointer">
                                Kelas XI
                            </Badge>
                            <Badge variant="outline" className="cursor-pointer">
                                Kelas XII
                            </Badge>
                        </div>
                    </div>

                    <div className="w-full overflow-auto text-sm">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b bg-muted/50 text-left font-semibold tracking-wider text-muted-foreground uppercase">
                                    <th className="px-6 py-4">NIS</th>
                                    <th className="px-6 py-4">Nama Siswa</th>
                                    <th className="px-6 py-4">
                                        Email Instansi
                                    </th>
                                    <th className="px-6 py-4">Sumber PPDB</th>
                                    <th className="px-6 py-4 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {siswas.data.map((siswa: any) => (
                                    <tr
                                        key={siswa.id}
                                        className="group transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                                                {siswa.nis}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30">
                                                    <UserIcon className="h-4 w-4" />
                                                </div>
                                                <span className="font-semibold text-foreground">
                                                    {siswa.user.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground">
                                            {siswa.user.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            {siswa.registration ? (
                                                <Link
                                                    href={`/admin/ppdb/${siswa.registration.id}`}
                                                    className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                                                >
                                                    <Inbox className="h-3 w-3" />
                                                    {
                                                        siswa.registration
                                                            .registration_number
                                                    }
                                                </Link>
                                            ) : (
                                                <Badge
                                                    variant="secondary"
                                                    className="font-normal opacity-70"
                                                >
                                                    Manual
                                                </Badge>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="opacity-0 group-hover:opacity-100 transition-all hover:bg-background"
                                            >
                                                <Link href={`/admin/siswa/${siswa.id}`}>
                                                    <Eye className="mr-1.5 h-3.5 w-3.5" />
                                                    Detail
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {siswas.data.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                                <School className="mb-4 h-12 w-12 text-muted-foreground/30" />
                                <h3 className="text-lg font-semibold text-muted-foreground">
                                    Belum ada data siswa aktif
                                </h3>
                                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                                    Siswa akan muncul secara otomatis di sini
                                    setelah pendaftaran PPDB mereka disetujui.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between border-t bg-muted/20 px-6 py-4">
                        <div className="text-xs text-muted-foreground font-medium">
                            Menampilkan <span className="text-foreground">{siswas.from || 0}</span> sampai <span className="text-foreground">{siswas.to || 0}</span> dari <span className="text-foreground">{siswas.total}</span> siswa
                        </div>
                        <div className="flex items-center gap-2">
                            {siswas.links.map((link: any, i: number) => {
                                if (!link.url && (link.label.includes('Previous') || link.label.includes('Next'))) {
                                    return null;
                                }
                                return (
                                    <Button
                                        key={i}
                                        asChild={!!link.url}
                                        variant={link.active ? 'default' : 'outline'}
                                        size="sm"
                                        disabled={!link.url}
                                        className={`h-8 min-w-[32px] px-2 ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        {link.url ? (
                                            <Link 
                                                href={link.url} 
                                                preserveScroll 
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ) : (
                                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                        )}
                                    </Button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
