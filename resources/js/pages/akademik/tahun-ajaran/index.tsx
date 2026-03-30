import { Head, useForm } from '@inertiajs/react';
import { 
    Calendar, 
    Plus, 
    Trash2, 
    CheckCircle2, 
    XCircle,
    Edit2,
    Save,
    RotateCcw
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Akademik',
        href: '#',
    },
    {
        title: 'Tahun Ajaran',
        href: '/admin/academic/tahun-ajaran',
    },
];

interface TahunAjaran {
    id: number;
    name: string;
    is_active: boolean;
    is_ppdb_selective: boolean;
    created_at: string;
}

export default function Index({ tahunAjarans }: { tahunAjarans: TahunAjaran[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);

    const { data, setData, post, put, delete: destroy, processing, reset, errors } = useForm({
        name: '',
        is_active: false,
        is_ppdb_selective: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            put(`/admin/academic/tahun-ajaran/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    reset();
                },
            });
        } else {
            post('/admin/academic/tahun-ajaran', {
                onSuccess: () => {
                    reset();
                },
            });
        }
    };

    const handleEdit = (ta: TahunAjaran) => {
        setEditingId(ta.id);
        setData({
            name: ta.name,
            is_active: ta.is_active,
            is_ppdb_selective: ta.is_ppdb_selective,
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus tahun ajaran ini?')) {
            destroy(`/admin/academic/tahun-ajaran/${id}`);
        }
    };

    const handleToggleActive = (id: number) => {
        post(`/admin/academic/tahun-ajaran/${id}/toggle-active`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Tahun Ajaran" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Tahun Ajaran
                        </h1>
                        <p className="text-gray-600">
                            Kelola periode akademik sekolah.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-bold text-gray-900">
                                {editingId ? 'Edit Tahun Ajaran' : 'Tambah Tahun Ajaran'}
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Nama Tahun Ajaran
                                    </label>
                                    <Input
                                        placeholder="Misal: 2026/2027"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={errors.name ? 'border-red-500' : ''}
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="is_active"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                                        Aktifkan Langsung
                                    </label>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="is_ppdb_selective"
                                        checked={data.is_ppdb_selective}
                                        onChange={(e) => setData('is_ppdb_selective', e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <label htmlFor="is_ppdb_selective" className="text-sm font-medium text-gray-700">
                                        Jalur Seleksi PPDB
                                    </label>
                                </div>
                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" className="flex-1" disabled={processing}>
                                        {editingId ? (
                                            <><Save className="mr-2 h-4 w-4" /> Simpan</>
                                        ) : (
                                            <><Plus className="mr-2 h-4 w-4" /> Tambah</>
                                        )}
                                    </Button>
                                    {editingId && (
                                        <Button type="button" variant="outline" onClick={handleCancel}>
                                            <RotateCcw className="mr-2 h-4 w-4" /> Batal
                                        </Button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Table Section */}
                    <div className="lg:col-span-2">
                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            <div className="w-full overflow-auto text-sm">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-left font-semibold text-gray-600">
                                            <th className="px-6 py-4 uppercase tracking-wider">Tahun Ajaran</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-center">Status</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-center">Jalur Seleksi</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y border-t border-gray-200">
                                        {tahunAjarans.map((ta) => (
                                            <tr key={ta.id} className="group transition-all hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                                            <Calendar className="h-5 w-5" />
                                                        </div>
                                                        <span className="font-bold text-gray-900 uppercase">
                                                            {ta.name}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button 
                                                        onClick={() => handleToggleActive(ta.id)}
                                                        className="inline-flex focus:outline-none"
                                                    >
                                                        {ta.is_active ? (
                                                            <Badge className="bg-emerald-500 hover:bg-emerald-600 shadow-sm shadow-emerald-500/20">
                                                                <CheckCircle2 className="mr-1 h-3 w-3" /> AKTIF
                                                            </Badge>
                                                        ) : (
                                                            <Badge variant="outline" className="text-gray-400 border-gray-200">
                                                                <XCircle className="mr-1 h-3 w-3" /> TIDAK AKTIF
                                                            </Badge>
                                                        )}
                                                    </button>
                                                </td>
                                                <td className="px-6 py-4 text-center font-bold">
                                                    {ta.is_ppdb_selective ? (
                                                        <span className="text-indigo-600 dark:text-indigo-400">SELEKTIF</span>
                                                    ) : (
                                                        <span className="text-gray-400">REGULER</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button 
                                                            variant="ghost" 
                                                            size="icon"
                                                            className="h-8 w-8 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                                            onClick={() => handleEdit(ta)}
                                                        >
                                                            <Edit2 className="h-4 w-4" />
                                                        </Button>
                                                        <Button 
                                                            variant="ghost" 
                                                            size="icon"
                                                            className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700"
                                                            onClick={() => handleDelete(ta.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {tahunAjarans.length === 0 && (
                                            <tr>
                                                <td colSpan={3} className="px-6 py-10 text-center text-gray-500">
                                                    Belum ada data tahun ajaran.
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
