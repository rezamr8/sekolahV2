import { Head, Link } from '@inertiajs/react';
import {
    Search,
    Filter,
    Eye,
    Clock,
    ShieldCheck,
    UserPlus,
    ClipboardList,
    Trophy,
} from 'lucide-react';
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

export default function Index({ registrations }: { registrations: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="PPDB Registrations" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            PPDB Management
                        </h1>
                        <p className="text-gray-600">
                            Kelola pendaftaran siswa baru, verifikasi berkas,
                            dan penerimaan.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild className="bg-indigo-600 font-bold hover:bg-indigo-700">
                            <Link href="/ppdb/register">
                                <UserPlus className="mr-2 h-4 w-4" /> Tambah Pendaftaran
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="font-bold">
                            <Link href="/admin/ppdb/ranking">
                                <Trophy className="mr-2 h-4 w-4" /> Ranking
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Status Toggles/Cards */}
                <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-4">
                    <Button
                        variant="default"
                        className="rounded-full px-6 ring-primary ring-offset-2 transition-all"
                    >
                        Semua
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-full border-amber-200 px-6 hover:bg-amber-50 hover:text-amber-600 dark:border-amber-800 dark:hover:bg-amber-900/20"
                    >
                        <Clock className="mr-2 h-4 w-4" /> Pending
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-full border-blue-200 px-6 hover:bg-blue-50 hover:text-blue-600 dark:border-blue-800 dark:hover:bg-blue-900/20"
                    >
                        <ShieldCheck className="mr-2 h-4 w-4" /> Verified
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-full border-emerald-200 px-6 hover:bg-emerald-50 hover:text-emerald-600 dark:border-emerald-800 dark:hover:bg-emerald-900/20"
                    >
                        <UserPlus className="mr-2 h-4 w-4" /> Accepted
                    </Button>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-200 bg-gray-50 p-4 md:flex-row md:p-6">
                        <div className="relative w-full md:max-w-sm">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                            <Input
                                placeholder="Cari nama, NIK, atau no reg..."
                                className="h-11 bg-white pl-10 text-gray-900"
                            />
                        </div>
                        <Button
                            variant="outline"
                            className="h-11 border-dashed"
                        >
                            <Filter className="mr-2 h-4 w-4" /> Filter Lanjutan
                        </Button>
                    </div>

                    <div className="w-full overflow-auto text-sm">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-left font-semibold text-gray-600">
                                    <th className="px-6 py-5 tracking-wider uppercase">
                                        No. Registrasi
                                    </th>
                                    <th className="px-6 py-5 tracking-wider uppercase">
                                        Nama Calon Siswa
                                    </th>
                                    <th className="px-6 py-5 tracking-wider uppercase">
                                        Asal Sekolah
                                    </th>
                                    <th className="px-6 py-5 tracking-wider uppercase">
                                        Status
                                    </th>
                                    <th className="px-6 py-5 text-right tracking-wider uppercase">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y border-t border-gray-200">
                                {registrations.data.map((registration: any) => (
                                    <tr
                                        key={registration.id}
                                        className="group transition-all hover:bg-gray-50"
                                    >
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="font-mono font-black text-blue-600">
                                                    {
                                                        registration.registration_number
                                                    }
                                                </span>
                                                <span className="mt-1 text-[10px] font-medium text-gray-500 uppercase">
                                                    {new Date(
                                                        registration.created_at,
                                                    ).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-gray-900 uppercase transition-colors group-hover:text-blue-600">
                                                    {registration.name}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    NIK: {registration.nik}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="font-medium text-gray-600 italic">
                                                "{registration.asal_sekolah}"
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <Badge
                                                className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase ${
                                                    registration.status ===
                                                    'accepted'
                                                        ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20 hover:bg-emerald-600'
                                                        : registration.status ===
                                                            'verified'
                                                          ? 'bg-indigo-500 shadow-lg shadow-indigo-500/20 hover:bg-indigo-600'
                                                          : 'bg-amber-500 shadow-lg shadow-amber-500/20 hover:bg-amber-600'
                                                }`}
                                            >
                                                {registration.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                                className="shadow-sm transition-all hover:bg-indigo-600 hover:text-white"
                                            >
                                                <Link
                                                    href={`/admin/ppdb/${registration.id}`}
                                                >
                                                    <Eye className="mr-1.5 h-3.5 w-3.5" />{' '}
                                                    View Detail
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {registrations.data.length === 0 && (
                            <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
                                <ClipboardList className="mb-4 h-16 w-16 animate-bounce text-gray-300 duration-[3000ms]" />
                                <h3 className="text-xl font-bold text-gray-600">
                                    No Submissions Yet
                                </h3>
                                <p className="mt-2 max-w-sm text-sm font-medium text-gray-500">
                                    Registrasi akan muncul di sini segera
                                    setelah calon siswa mengirimkan formulir
                                    mereka.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
