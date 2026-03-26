import { Head, useForm, router } from '@inertiajs/react';
import { 
    Users, 
    Search,
    UserPlus,
    AlertCircle,
    CheckCircle2,
    GraduationCap,
    ChevronRight,
    UserCircle,
    ClipboardList
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState, useMemo } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Akademik',
        href: '#',
    },
    {
        title: 'Penempatan Siswa',
        href: '/admin/academic/penempatan',
    },
];

interface Siswa {
    id: number;
    user: {
        name: string;
    };
    nis: string;
    registration: {
        asal_sekolah: string;
        registration_number: string;
    };
}

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
}

interface TahunAjaran {
    id: number;
    name: string;
}

export default function Index({ 
    activeTahunAjaran, 
    rombels, 
    siswas,
    error
}: { 
    activeTahunAjaran?: TahunAjaran, 
    rombels: Rombel[], 
    siswas: Siswa[],
    error?: string
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSiswaIds, setSelectedSiswaIds] = useState<number[]>([]);

    const { data, setData, post, processing, reset } = useForm({
        rombel_id: '',
        siswa_ids: [] as number[],
    });

    const filteredSiswas = useMemo(() => {
        return siswas.filter(s => 
            s.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.nis.includes(searchTerm) ||
            s.registration.registration_number.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [siswas, searchTerm]);

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedSiswaIds(filteredSiswas.map(s => s.id));
        } else {
            setSelectedSiswaIds([]);
        }
    };

    const handleSelectSiswa = (id: number, checked: boolean) => {
        if (checked) {
            setSelectedSiswaIds(prev => [...prev, id]);
        } else {
            setSelectedSiswaIds(prev => prev.filter(item => item !== id));
        }
    };

    const handleAssign = () => {
        if (!data.rombel_id) {
            alert('Pilih Rombel terlebih dahulu.');
            return;
        }

        if (selectedSiswaIds.length === 0) {
            alert('Pilih minimal satu siswa.');
            return;
        }

        router.post('/admin/academic/penempatan', {
            rombel_id: data.rombel_id,
            siswa_ids: selectedSiswaIds
        }, {
            onSuccess: () => {
                setSelectedSiswaIds([]);
                reset('rombel_id');
            },
        });
    };

    if (error) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Penempatan Siswa" />
                <div className="flex h-full items-center justify-center p-8 text-center">
                    <div className="max-w-md rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
                        <AlertCircle className="mx-auto mb-4 h-12 w-12 text-amber-500" />
                        <h2 className="text-xl font-bold">Tahun Ajaran Aktif Belum Ada</h2>
                        <p className="mt-2 font-medium">{error}</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Penempatan Siswa Baru" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Penempatan Siswa Baru
                        </h1>
                        <p className="text-gray-600">
                            Tempatkan siswa yang sudah diterima (Accepted) ke dalam Rombel untuk tahun ajaran <span className="font-bold text-blue-600">{activeTahunAjaran?.name}</span>.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-4">
                    {/* Toolbar / Assignment Control */}
                    <div className="lg:col-span-4 rounded-xl border border-blue-100 bg-blue-50/50 p-6 shadow-sm">
                        <div className="flex flex-col gap-4 md:flex-row md:items-end">
                            <div className="flex-1 space-y-2">
                                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                                    1. Cari Siswa
                                </label>
                                <div className="relative">
                                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <Input 
                                        placeholder="Cari siswa..." 
                                        className="h-11 bg-white pl-10"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-64 space-y-2">
                                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                                    2. Pilih Rombel Tujuan
                                </label>
                                <Select onValueChange={(val) => setData('rombel_id', val)}>
                                    <SelectTrigger className="h-11 bg-white">
                                        <SelectValue placeholder="Pilih Rombel" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {rombels.map(rombel => (
                                            <SelectItem key={rombel.id} value={rombel.id.toString()}>
                                                {rombel.name} (Tingkat {rombel.tingkat})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="md:w-48">
                                <Button 
                                    className="h-11 w-full shadow-lg shadow-blue-500/20" 
                                    disabled={selectedSiswaIds.length === 0 || processing}
                                    onClick={handleAssign}
                                >
                                    <UserPlus className="mr-2 h-4 w-4" /> 
                                    Tempatkan ({selectedSiswaIds.length})
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Siswa List */}
                    <div className="lg:col-span-4">
                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            <div className="w-full overflow-auto text-sm">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-left font-semibold text-gray-600">
                                            <th className="px-6 py-4 w-12">
                                                <Checkbox 
                                                    checked={selectedSiswaIds.length > 0 && selectedSiswaIds.length === filteredSiswas.length}
                                                    onCheckedChange={handleSelectAll}
                                                />
                                            </th>
                                            <th className="px-6 py-4 uppercase tracking-wider">Data Siswa</th>
                                            <th className="px-6 py-4 uppercase tracking-wider">Asal Sekolah</th>
                                            <th className="px-6 py-4 uppercase tracking-wider">No. Registrasi</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y border-t border-gray-200">
                                        {filteredSiswas.map((siswa) => (
                                            <tr 
                                                key={siswa.id} 
                                                className={`group transition-all hover:bg-gray-50 ${selectedSiswaIds.includes(siswa.id) ? 'bg-blue-50/30' : ''}`}
                                            >
                                                <td className="px-6 py-4">
                                                    <Checkbox 
                                                        checked={selectedSiswaIds.includes(siswa.id)}
                                                        onCheckedChange={(checked) => handleSelectSiswa(siswa.id, checked as boolean)}
                                                    />
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                                                            <UserCircle className="h-6 w-6" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                                                {siswa.user.name}
                                                            </span>
                                                            <span className="text-xs font-mono text-gray-500">
                                                                NIS: {siswa.nis}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 italic text-gray-600">
                                                    {siswa.registration.asal_sekolah}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge variant="secondary" className="font-mono text-[10px]">
                                                        {siswa.registration.registration_number}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <ChevronRight className="ml-auto h-4 w-4 text-gray-300 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                                </td>
                                            </tr>
                                        ))}
                                        {filteredSiswas.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-20 text-center">
                                                    <div className="flex flex-col items-center">
                                                        <ClipboardList className="mb-4 h-12 w-12 text-gray-200" />
                                                        <h3 className="text-lg font-bold text-gray-400 uppercase tracking-widest">Tidak Ada Siswa</h3>
                                                        <p className="text-sm text-gray-400">Semua siswa sudah ditempatkan atau tidak ada pendaftar baru yang diterima.</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
