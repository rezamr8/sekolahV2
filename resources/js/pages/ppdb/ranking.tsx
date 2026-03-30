import { Head, Link, useForm } from '@inertiajs/react';
import { 
    Trophy, 
    Medal, 
    Users, 
    ChevronRight, 
    CheckCircle,
    UserCircle,
    ArrowUpRight,
    Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'PPDB', href: '/admin/ppdb' },
    { title: 'Hasil Ranking Seleksi', href: '/admin/ppdb/ranking' },
];

interface Registration {
    id: number;
    registration_number: string;
    name: string;
    asal_sekolah: string;
    average_score: number;
    status: string;
}

export default function Ranking({ registrations }: { registrations: Registration[] }) {
    const { post, processing } = useForm();

    const handleAccept = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menerima calon siswa ini?')) {
            post(`/admin/ppdb/${id}/accept`);
        }
    };

    const getRankIcon = (index: number) => {
        switch (index) {
            case 0:
                return <Trophy className="h-6 w-6 text-yellow-500" />;
            case 1:
                return <Medal className="h-6 w-6 text-slate-400" />;
            case 2:
                return <Medal className="h-6 w-6 text-amber-600" />;
            default:
                return null;
        }
    };

    const getRowStyle = (index: number) => {
        switch (index) {
            case 0:
                return 'bg-yellow-50/50 hover:bg-yellow-50 border-yellow-100';
            case 1:
                return 'bg-slate-50/50 hover:bg-slate-50 border-slate-100';
            case 2:
                return 'bg-amber-50/50 hover:bg-amber-50 border-amber-100';
            default:
                return 'hover:bg-gray-50 border-gray-100';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Ranking Seleksi PPDB" />

            <div className="flex flex-col gap-8 p-6 md:p-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-indigo-600">
                            <Users className="h-4 w-4" /> Penerimaan Siswa Baru
                        </div>
                        <h1 className="mt-2 text-4xl font-black tracking-tight text-gray-900">
                            Hasil Ranking <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">Seleksi Akademik</span>
                        </h1>
                        <p className="mt-2 text-lg text-gray-600">
                            Daftar pendaftar terverifikasi diurutkan berdasarkan nilai rerata tertinggi.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3 text-indigo-600">
                            <div className="rounded-lg bg-indigo-50 p-2">
                                <Users className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold uppercase">Total Seleksi</span>
                        </div>
                        <div className="mt-4 text-3xl font-black">{registrations.length}</div>
                        <div className="text-xs text-gray-500">Kandidat Terverifikasi</div>
                    </div>
                    <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3 text-emerald-600">
                            <div className="rounded-lg bg-emerald-50 p-2">
                                <CheckCircle className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold uppercase">Nilai Tertinggi</span>
                        </div>
                        <div className="mt-4 text-3xl font-black">
                            {registrations[0]?.average_score || '0.00'}
                        </div>
                        <div className="text-xs text-gray-500">Skor Maksimal</div>
                    </div>
                    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-3 text-blue-600">
                            <div className="rounded-lg bg-blue-50 p-2">
                                <Star className="h-5 w-5" />
                            </div>
                            <span className="text-sm font-bold uppercase">Rerata Kelompok</span>
                        </div>
                        <div className="mt-4 text-3xl font-black">
                            {(registrations.reduce((acc, curr) => acc + Number(curr.average_score), 0) / (registrations.length || 1)).toFixed(2)}
                        </div>
                        <div className="text-xs text-gray-500">Pencapaian Kolektif</div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/50">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500">
                                    <th className="px-8 py-5 text-center">Rank</th>
                                    <th className="px-6 py-5">Kandidat</th>
                                    <th className="px-6 py-5">Asal Sekolah</th>
                                    <th className="px-6 py-5 text-center">Skor Akhir</th>
                                    <th className="px-8 py-5 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {registrations.map((reg, index) => (
                                    <tr key={reg.id} className={`transition-colors border-l-4 ${getRowStyle(index).split(' ')[2]} ${getRowStyle(index).split(' ')[0]} ${getRowStyle(index).split(' ')[1]}`}>
                                        <td className="px-8 py-6 text-center">
                                            <div className="flex items-center justify-center font-mono text-xl font-black text-gray-400">
                                                {getRankIcon(index) || (index + 1)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="hidden h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400 md:flex">
                                                    <UserCircle className="h-8 w-8" />
                                                </div>
                                                <div>
                                                    <div className="text-lg font-bold text-gray-900 line-clamp-1 uppercase">{reg.name}</div>
                                                    <div className="text-xs font-mono font-medium text-indigo-600">{reg.registration_number}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="text-sm font-medium text-gray-600 italic">
                                                {reg.asal_sekolah}
                                            </div>
                                        </td>
                                        <td className="px-6 py-6 text-center">
                                            <Badge variant="outline" className={`h-10 px-4 text-xl font-black ${index < 3 ? 'bg-white border-2' : 'bg-gray-50'} border-indigo-200 text-indigo-700 shadow-sm`}>
                                                {Number(reg.average_score).toFixed(2)}
                                            </Badge>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex justify-end gap-3">
                                                <Button size="sm" variant="outline" className="h-10 rounded-xl px-4 font-bold border-gray-200" asChild>
                                                    <Link href={`/admin/ppdb/${reg.id}`}>
                                                        Detail <ArrowUpRight className="ml-2 h-3 w-3" />
                                                    </Link>
                                                </Button>
                                                <Button 
                                                    size="sm" 
                                                    className="h-10 rounded-xl px-4 font-black bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20"
                                                    onClick={() => handleAccept(reg.id)}
                                                    disabled={processing}
                                                >
                                                    Terima
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {registrations.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="rounded-full bg-gray-50 p-6">
                                                    <Users className="h-12 w-12 text-gray-300" />
                                                </div>
                                                <div className="text-gray-500 font-medium">Belum ada pendaftar yang menginput nilai seleksi.</div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
