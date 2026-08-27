import { Head, Link, router } from '@inertiajs/react';
import {
    Search,
    Eye,
    Clock,
    ShieldCheck,
    UserPlus,
    ClipboardList,
    Trophy,
    XCircle,
    X,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'PPDB Registration',
        href: '/admin/ppdb',
    },
];

interface StatusCounts {
    all: number;
    pending: number;
    verified: number;
    accepted: number;
    rejected: number;
}

export default function Index({
    registrations,
    statusCounts,
    filters,
}: {
    registrations: any;
    statusCounts?: StatusCounts;
    filters?: { search?: string; status?: string };
}) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const currentStatus = filters?.status || '';

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(
                    '/admin/ppdb',
                    {
                        search: searchTerm || undefined,
                        status: currentStatus || undefined,
                    },
                    { preserveState: true, preserveScroll: true, replace: true }
                );
            }
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleStatusFilter = (status: string) => {
        router.get(
            '/admin/ppdb',
            {
                search: searchTerm || undefined,
                status: status || undefined,
            },
            { preserveState: true, preserveScroll: true, replace: true }
        );
    };

    const handleClearFilters = () => {
        setSearchTerm('');
        router.get(
            '/admin/ppdb',
            {},
            { preserveState: true, preserveScroll: true, replace: true }
        );
    };

    const hasActiveFilters = Boolean(searchTerm || currentStatus);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="PPDB Registrations" />

            <div className="flex h-full flex-1 flex-col gap-6">
                <PageHeader
                    title="PPDB Management"
                    description="Kelola pendaftaran siswa baru, verifikasi berkas, dan penerimaan."
                    icon={<ClipboardList className="size-5" />}
                    actions={
                        <div className="flex gap-2">
                            <Button asChild className="bg-indigo-600 font-bold hover:bg-indigo-700">
                                <Link href="/ppdb/register">
                                    <UserPlus className="size-4" /> Tambah Pendaftaran
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="font-bold">
                                <Link href="/admin/ppdb/ranking">
                                    <Trophy className="size-4" /> Ranking
                                </Link>
                            </Button>
                        </div>
                    }
                />

                {/* Status Toggles/Pills with Counts */}
                <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-1">
                    <Button
                        type="button"
                        variant={!currentStatus ? 'default' : 'outline'}
                        onClick={() => handleStatusFilter('')}
                        className={`rounded-full px-5 text-xs font-semibold transition-all ${
                            !currentStatus ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm' : ''
                        }`}
                    >
                        Semua {statusCounts ? `(${statusCounts.all})` : ''}
                    </Button>
                    <Button
                        type="button"
                        variant={currentStatus === 'pending' ? 'default' : 'outline'}
                        onClick={() => handleStatusFilter('pending')}
                        className={`rounded-full px-5 text-xs font-semibold transition-all ${
                            currentStatus === 'pending'
                                ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-sm'
                                : 'border-amber-200 hover:bg-amber-50 hover:text-amber-600 dark:border-amber-800 dark:hover:bg-amber-900/20'
                        }`}
                    >
                        <Clock className="mr-1.5 h-3.5 w-3.5" /> Pending{' '}
                        {statusCounts ? `(${statusCounts.pending})` : ''}
                    </Button>
                    <Button
                        type="button"
                        variant={currentStatus === 'verified' ? 'default' : 'outline'}
                        onClick={() => handleStatusFilter('verified')}
                        className={`rounded-full px-5 text-xs font-semibold transition-all ${
                            currentStatus === 'verified'
                                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                                : 'border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-blue-800 dark:hover:bg-blue-900/20'
                        }`}
                    >
                        <ShieldCheck className="mr-1.5 h-3.5 w-3.5" /> Verified{' '}
                        {statusCounts ? `(${statusCounts.verified})` : ''}
                    </Button>
                    <Button
                        type="button"
                        variant={currentStatus === 'accepted' ? 'default' : 'outline'}
                        onClick={() => handleStatusFilter('accepted')}
                        className={`rounded-full px-5 text-xs font-semibold transition-all ${
                            currentStatus === 'accepted'
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                                : 'border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600 dark:border-emerald-800 dark:hover:bg-emerald-900/20'
                        }`}
                    >
                        <UserPlus className="mr-1.5 h-3.5 w-3.5" /> Accepted{' '}
                        {statusCounts ? `(${statusCounts.accepted})` : ''}
                    </Button>
                    <Button
                        type="button"
                        variant={currentStatus === 'rejected' ? 'default' : 'outline'}
                        onClick={() => handleStatusFilter('rejected')}
                        className={`rounded-full px-5 text-xs font-semibold transition-all ${
                            currentStatus === 'rejected'
                                ? 'bg-red-600 text-white hover:bg-red-700 shadow-sm'
                                : 'border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-red-800 dark:hover:bg-red-900/20'
                        }`}
                    >
                        <XCircle className="mr-1.5 h-3.5 w-3.5" /> Rejected{' '}
                        {statusCounts ? `(${statusCounts.rejected})` : ''}
                    </Button>

                    {hasActiveFilters && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleClearFilters}
                            className="rounded-full text-xs text-muted-foreground hover:text-foreground"
                        >
                            <X className="mr-1 h-3.5 w-3.5" /> Reset Filter
                        </Button>
                    )}
                </div>

                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-200 bg-gray-50/75 p-4 md:flex-row md:p-6">
                        <div className="relative w-full md:max-w-md">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                                placeholder="Cari nama, NIK, NISN, no registrasi, atau asal sekolah..."
                                className="h-10 bg-white pl-10 text-foreground"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>

                        <div className="text-xs text-muted-foreground font-medium">
                            Menampilkan <span className="font-bold text-foreground">{registrations.from || 0}</span> - <span className="font-bold text-foreground">{registrations.to || 0}</span> dari <span className="font-bold text-foreground">{registrations.total}</span> pendaftar
                        </div>
                    </div>

                    <div className="w-full overflow-auto text-sm">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-left font-semibold text-muted-foreground">
                                    <th className="px-6 py-4 tracking-wider uppercase text-xs">
                                        No. Registrasi
                                    </th>
                                    <th className="px-6 py-4 tracking-wider uppercase text-xs">
                                        Nama Calon Siswa
                                    </th>
                                    <th className="px-6 py-4 tracking-wider uppercase text-xs">
                                        Asal Sekolah
                                    </th>
                                    <th className="px-6 py-4 tracking-wider uppercase text-xs">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-right tracking-wider uppercase text-xs">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y border-t border-gray-200">
                                {registrations.data.map((registration: any) => (
                                    <tr
                                        key={registration.id}
                                        className="group transition-all hover:bg-gray-50/70"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-mono font-bold text-indigo-600 text-sm">
                                                    {registration.registration_number}
                                                </span>
                                                <span className="mt-0.5 text-[11px] text-gray-500">
                                                    {new Date(registration.created_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric',
                                                    })}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-foreground">
                                                    {registration.name}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    NIK: {registration.nik} {registration.nisn ? `• NISN: ${registration.nisn}` : ''}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-slate-700">
                                                {registration.asal_sekolah || '-'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge
                                                className={`rounded-full px-3 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                                                    registration.status === 'accepted'
                                                        ? 'bg-emerald-500 shadow-sm shadow-emerald-500/20 hover:bg-emerald-600'
                                                        : registration.status === 'verified'
                                                          ? 'bg-blue-600 shadow-sm shadow-blue-500/20 hover:bg-blue-700'
                                                          : registration.status === 'rejected'
                                                            ? 'bg-red-500 shadow-sm shadow-red-500/20 hover:bg-red-600'
                                                            : 'bg-amber-500 shadow-sm shadow-amber-500/20 hover:bg-amber-600'
                                                }`}
                                            >
                                                {registration.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                                className="rounded-xl shadow-xs transition-all hover:bg-indigo-600 hover:text-white"
                                            >
                                                <Link href={`/admin/ppdb/${registration.id}`}>
                                                    <Eye className="mr-1.5 h-3.5 w-3.5" /> Detail
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {registrations.data.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                                <ClipboardList className="mb-4 h-12 w-12 text-gray-300" />
                                <h3 className="text-lg font-bold text-foreground">
                                    {hasActiveFilters ? 'Tidak ada data yang cocok' : 'Belum ada pendaftaran'}
                                </h3>
                                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                                    {hasActiveFilters
                                        ? 'Coba sesuaikan kata kunci pencarian atau filter status yang dipilih.'
                                        : 'Registrasi akan muncul di sini segera setelah calon siswa mengirimkan formulir.'}
                                </p>
                                {hasActiveFilters && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={handleClearFilters}
                                        className="mt-4 rounded-xl"
                                    >
                                        Hapus Filter
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {registrations.links && registrations.links.length > 3 && (
                        <div className="flex items-center justify-between border-t bg-gray-50/50 px-6 py-4">
                            <div className="text-xs text-muted-foreground">
                                Halaman <span className="font-semibold text-foreground">{registrations.current_page}</span> dari <span className="font-semibold text-foreground">{registrations.last_page}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                {registrations.links.map((link: any, i: number) => {
                                    if (!link.url && (link.label.includes('Previous') || link.label.includes('Next'))) {
                                        return (
                                            <Button key={i} variant="outline" size="sm" disabled className="h-8 rounded-lg px-3 text-xs opacity-50">
                                                <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                            </Button>
                                        );
                                    }
                                    return (
                                        <Button
                                            key={i}
                                            variant={link.active ? 'default' : 'outline'}
                                            size="sm"
                                            asChild
                                            className={`h-8 rounded-lg px-3 text-xs ${
                                                link.active ? 'bg-indigo-600 font-bold hover:bg-indigo-700' : ''
                                            }`}
                                        >
                                            <Link href={link.url || '#'} preserveScroll preserveState>
                                                <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                            </Link>
                                        </Button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

