import { Head, Link, router } from '@inertiajs/react';
import { Plus, Users, Search, GraduationCap, CheckCircle2, X, ShieldAlert } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ConfirmationDialog } from '@/components/confirmation-dialog';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Guru',
        href: '/admin/guru',
    },
];

export default function Index({ gurus, filters }: { gurus: any; filters?: { search?: string } }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [impersonateTarget, setImpersonateTarget] = useState<any | null>(null);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(
                    '/admin/guru',
                    { search: searchTerm || undefined },
                    { preserveState: true, preserveScroll: true, replace: true }
                );
            }
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleConfirmImpersonate = () => {
        if (impersonateTarget) {
            window.location.href = `/admin/impersonate/take/${impersonateTarget.user.id}`;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Guru" />

            <div className="flex h-full flex-1 flex-col gap-6">
                <PageHeader
                    title="Manajemen Guru"
                    description="Kelola data tenaga pengajar dan akun sistem mereka."
                    icon={<GraduationCap className="size-5" />}
                    actions={
                        <Button asChild className="bg-indigo-600 shadow-lg shadow-indigo-500/20 hover:bg-indigo-700">
                            <Link href="/admin/guru/create">
                                <Plus className="size-4" /> Tambah Guru Baru
                            </Link>
                        </Button>
                    }
                />

                {/* Statistics Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-indigo-100 p-2 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                                <Users className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Guru
                                </p>
                                <h3 className="text-2xl font-bold">
                                    {gurus.total}
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                                <CheckCircle2 className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Guru Aktif
                                </p>
                                <h3 className="text-2xl font-bold">
                                    {
                                        gurus.data.filter(
                                            (g: any) => g.is_active,
                                        ).length
                                    }
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-amber-100 p-2 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                                <GraduationCap className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Sertifikasi
                                </p>
                                <h3 className="text-2xl font-bold">100%</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <div className="flex flex-col items-center justify-between gap-4 border-b bg-muted/30 p-4 md:flex-row">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Cari guru berdasarkan nama, email, atau NIP..."
                                className="bg-background pl-9 pr-8"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                            Menampilkan <span className="font-semibold text-foreground">{gurus.from || 0}</span> - <span className="font-semibold text-foreground">{gurus.to || 0}</span> dari <span className="font-semibold text-foreground">{gurus.total}</span> guru
                        </div>
                    </div>
                    <div className="w-full overflow-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-muted/50 text-left text-muted-foreground">
                                    <th className="px-6 py-4 font-semibold tracking-wider uppercase text-xs">
                                        NIP
                                    </th>
                                    <th className="px-6 py-4 font-semibold tracking-wider uppercase text-xs">
                                        Nama Lengkap
                                    </th>
                                    <th className="px-6 py-4 font-semibold tracking-wider uppercase text-xs">
                                        Mata Pelajaran
                                    </th>
                                    <th className="px-6 py-4 text-center font-semibold tracking-wider uppercase text-xs">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-right font-semibold tracking-wider uppercase text-xs">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {gurus.data.map((guru: any) => (
                                    <tr
                                        key={guru.id}
                                        className="group transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-6 py-4 font-mono font-medium text-indigo-600 dark:text-indigo-400">
                                            {guru.nip || '-'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-foreground transition-colors group-hover:text-indigo-600">
                                                    {guru.user.name}
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    {guru.user.email}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {guru.subjects?.length > 0 ? (
                                                    guru.subjects.map((s: any) => (
                                                        <Badge
                                                            key={s.id}
                                                            variant="outline"
                                                            className="bg-indigo-50/50 text-[10px] whitespace-nowrap dark:bg-indigo-900/10"
                                                        >
                                                            {s.name}
                                                        </Badge>
                                                    ))
                                                ) : (
                                                    <span className="text-xs text-muted-foreground italic">
                                                        Belum ditentukan
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div
                                                className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 transition-colors ring-inset"
                                                style={{
                                                    backgroundColor:
                                                        guru.is_active
                                                            ? 'rgba(16, 185, 129, 0.1)'
                                                            : 'rgba(107, 114, 128, 0.1)',
                                                    color: guru.is_active
                                                        ? 'rgb(5, 150, 105)'
                                                        : 'rgb(75, 85, 99)',
                                                    boxShadow: guru.is_active
                                                        ? 'inset 0 0 0 1px rgba(16, 185, 129, 0.2)'
                                                        : 'inset 0 0 0 1px rgba(107, 114, 128, 0.2)',
                                                }}
                                            >
                                                <div
                                                    className={`h-1.5 w-1.5 rounded-full ${guru.is_active ? 'bg-emerald-500' : 'bg-gray-400'}`}
                                                />
                                                {guru.is_active
                                                    ? 'Active'
                                                    : 'Inactive'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 flex items-center justify-end gap-2">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-amber-600 hover:bg-amber-50 hover:text-amber-700 dark:hover:bg-amber-900/20"
                                                onClick={() => setImpersonateTarget(guru)}
                                            >
                                                <ShieldAlert className="mr-1.5 h-3.5 w-3.5" />
                                                Login Sebagai
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/20"
                                                asChild
                                            >
                                                <Link href={`/admin/guru/${guru.id}`}>
                                                    Edit
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {gurus.data.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
                                <div className="mb-4 rounded-full bg-muted p-3">
                                    <Users className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <h3 className="text-lg font-semibold">
                                    {searchTerm ? 'Guru tidak ditemukan' : 'Belum ada data guru'}
                                </h3>
                                <p className="mt-1 max-w-[300px] text-sm text-muted-foreground">
                                    {searchTerm
                                        ? 'Coba gunakan kata kunci pencarian NIP atau nama guru yang lain.'
                                        : 'Mulai tambahkan data guru pengajar untuk mengelola modul akademik.'}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {gurus.links && gurus.links.length > 3 && (
                        <div className="flex items-center justify-between border-t bg-muted/20 px-6 py-4">
                            <div className="text-xs text-muted-foreground">
                                Halaman <span className="font-semibold text-foreground">{gurus.current_page}</span> dari <span className="font-semibold text-foreground">{gurus.last_page}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                {gurus.links.map((link: any, i: number) => {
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

                {/* Impersonate Confirmation Dialog */}
                <ConfirmationDialog
                    open={Boolean(impersonateTarget)}
                    onOpenChange={(open) => !open && setImpersonateTarget(null)}
                    title="Login Sebagai Pengguna Ini?"
                    description={
                        <span>
                            Anda akan beralih akun dan bertindak sebagai <strong>{impersonateTarget?.user?.name}</strong>. Anda dapat kembali ke akun Super Admin kapan saja melalui menu di bagian atas/sidebar.
                        </span>
                    }
                    confirmLabel="Ya, Lanjutkan"
                    cancelLabel="Batal"
                    variant="warning"
                    onConfirm={handleConfirmImpersonate}
                />
            </div>
        </AppLayout>
    );
}

