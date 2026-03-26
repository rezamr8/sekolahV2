import { Head, Link, router } from '@inertiajs/react';
import { 
    Users, 
    ChevronLeft,
    GraduationCap,
    UserCircle,
    CalendarDays,
    ArrowLeft,
    UserIcon,
    School,
    Eye,
    Search
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState, useEffect } from 'react';

interface User {
    name: string;
    email: string;
}

interface Siswa {
    id: number;
    nis: string;
    user: User;
}

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
    tahun_ajaran: {
        name: string;
    };
    guru?: {
        user: User;
    } | null;
}

export default function Show({ 
    rombel, 
    siswas,
    filters 
}: { 
    rombel: Rombel, 
    siswas: any,
    filters: any
}) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(
                    `/admin/academic/rombel/${rombel.id}`,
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
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Akademik',
            href: '#',
        },
        {
            title: 'Rombongan Belajar',
            href: '/admin/academic/rombel',
        },
        {
            title: rombel.name,
            href: `/admin/academic/rombel/${rombel.id}`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Siswa ${rombel.name}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" asChild className="h-9 w-9">
                            <Link href="/admin/academic/rombel">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 uppercase">
                                {rombel.name}
                            </h1>
                            <p className="text-gray-600">
                                Daftar siswa terdaftar di rombongan belajar ini.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <div className="md:col-span-1 space-y-6">
                        {/* Info Card */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                                Informasi Rombel
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                        <School className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Tingkat</p>
                                        <p className="font-semibold text-gray-900">Kelas {rombel.tingkat}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                        <CalendarDays className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Tahun Ajaran</p>
                                        <p className="font-semibold text-gray-900">{rombel.tahun_ajaran.name}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                                        <UserCircle className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Wali Kelas</p>
                                        <p className="font-semibold text-gray-900">
                                            {rombel.guru ? rombel.guru.user.name : 'Belum ditentukan'}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 pt-2 border-t">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50 text-green-600">
                                        <Users className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Total Siswa</p>
                                        <p className="font-semibold text-gray-900">{siswas.total} Siswa</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                                <div className="relative max-w-sm flex-1">
                                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        placeholder="Cari NIS atau nama siswa..."
                                        className="bg-white pl-9"
                                        value={searchTerm}
                                        onChange={handleSearch}
                                    />
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                                <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
                                    <h3 className="font-bold text-gray-900">Daftar Siswa</h3>
                                </div>
                                <div className="w-full overflow-auto text-sm">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="bg-white text-left font-semibold text-gray-600 border-b">
                                                <th className="px-6 py-4 uppercase tracking-wider">NIS</th>
                                                <th className="px-6 py-4 uppercase tracking-wider">Nama Lengkap</th>
                                                <th className="px-6 py-4 uppercase tracking-wider">Email</th>
                                                <th className="px-6 py-4 text-right uppercase tracking-wider">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y border-gray-200">
                                            {siswas.data.map((siswa: any) => (
                                                <tr key={siswa.id} className="group transition-all hover:bg-gray-50/50">
                                                    <td className="px-6 py-4">
                                                        <span className="font-mono font-semibold text-indigo-600">
                                                            {siswa.nis}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                                                                <UserIcon className="h-4 w-4" />
                                                            </div>
                                                            <span className="font-medium text-gray-900">{siswa.user.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-600">
                                                        {siswa.user.email}
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <Button variant="ghost" size="sm" asChild className="opacity-0 group-hover:opacity-100 transition-all">
                                                            <Link href={`/admin/siswa/${siswa.id}`}>
                                                                <Eye className="h-3.5 w-3.5 mr-1" />
                                                                Detail
                                                            </Link>
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {siswas.data.length === 0 && (
                                                <tr>
                                                    <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                                                        Tidak ada siswa yang ditemukan.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                <div className="flex items-center justify-between border-t bg-gray-50 px-6 py-4">
                                    <div className="text-xs text-gray-500 font-medium">
                                        Siswa <span className="text-gray-900">{siswas.from || 0}</span> - <span className="text-gray-900">{siswas.to || 0}</span> dari <span className="text-gray-900">{siswas.total}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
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
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
