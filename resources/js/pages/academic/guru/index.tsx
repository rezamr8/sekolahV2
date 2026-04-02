import { Head, Link } from '@inertiajs/react';
import { Plus, Users, Search, GraduationCap, CheckCircle2 } from 'lucide-react';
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

export default function Index({ gurus }: { gurus: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Guru" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Manajemen Guru
                        </h1>
                        <p className="text-muted-foreground">
                            Kelola data tenaga pengajar dan akun sistem mereka.
                        </p>
                    </div>
                    <Button
                        asChild
                        className="bg-indigo-600 shadow-lg shadow-indigo-500/20 transition-transform hover:bg-indigo-700 active:scale-95"
                    >
                        <Link href="/admin/guru/create">
                            <Plus className="mr-2 h-4 w-4" /> Tambah Guru Baru
                        </Link>
                    </Button>
                </div>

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
                    <div className="flex items-center justify-between gap-4 border-b bg-muted/30 p-4">
                        <div className="relative max-w-sm flex-1">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Cari guru berdasarkan nama atau NIP..."
                                className="bg-background pl-9"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                                Filter
                            </Button>
                            <Button variant="outline" size="sm">
                                Export
                            </Button>
                        </div>
                    </div>
                    <div className="w-full overflow-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-muted/50 text-left text-muted-foreground">
                                    <th className="px-6 py-4 font-semibold tracking-wider uppercase">
                                        NIP
                                    </th>
                                    <th className="px-6 py-4 font-semibold tracking-wider uppercase">
                                        Nama Lengkap
                                    </th>
                                    <th className="px-6 py-4 font-semibold tracking-wider uppercase">
                                        Mata Pelajaran
                                    </th>
                                    <th className="px-6 py-4 text-center font-semibold tracking-wider uppercase">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-right font-semibold tracking-wider uppercase">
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
                                            {guru.nip}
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
                                                asChild
                                            >
                                                <a href={`/admin/impersonate/take/${guru.user.id}`}>
                                                    Login Sebagai
                                                </a>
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
                                    Belum ada data guru
                                </h3>
                                <p className="mt-1 max-w-[300px] text-sm text-muted-foreground">
                                    Mulai tambahkan data guru pengajar untuk
                                    mengelola modul akademik.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
