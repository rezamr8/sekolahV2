import { Head, useForm, router } from '@inertiajs/react';
import {
    Plus,
    Trash2,
    Edit2,
    Save,
    RotateCcw,
    Library,
    Search,
} from 'lucide-react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState, useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Akademik', href: '#' },
    { title: 'Mata Pelajaran', href: '/admin/academic/mata-pelajaran' },
];

interface Subject {
    id: number;
    code: string;
    name: string;
    description: string | null;
}

export default function Index({
    subjects,
    filters,
}: {
    subjects: any;
    filters: any;
}) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(
                    '/admin/academic/mata-pelajaran',
                    { search: searchTerm },
                    { preserveState: true, preserveScroll: true, replace: true },
                );
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const { data, setData, post, put, delete: destroy, processing, reset, errors } = useForm({
        code: '',
        name: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            put(`/admin/academic/mata-pelajaran/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    reset();
                },
            });
        } else {
            post('/admin/academic/mata-pelajaran', {
                onSuccess: () => reset(),
            });
        }
    };

    const handleEdit = (subject: Subject) => {
        setEditingId(subject.id);
        setData({
            code: subject.code,
            name: subject.name,
            description: subject.description || '',
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus mata pelajaran ini?')) {
            destroy(`/admin/academic/mata-pelajaran/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Mata Pelajaran" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Mata Pelajaran
                        </h1>
                        <p className="text-gray-600">
                            Kelola daftar mata pelajaran yang diajarkan.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-bold text-gray-900">
                                {editingId ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran'}
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Kode
                                    </label>
                                    <Input
                                        placeholder="Misal: MTK, BIG, FIS"
                                        value={data.code}
                                        onChange={(e) => setData('code', e.target.value)}
                                        className={errors.code ? 'border-red-500' : ''}
                                    />
                                    {errors.code && (
                                        <p className="mt-1 text-xs text-red-500">{errors.code}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Nama Mata Pelajaran
                                    </label>
                                    <Input
                                        placeholder="Misal: Matematika"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={errors.name ? 'border-red-500' : ''}
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Deskripsi (Opsional)
                                    </label>
                                    <textarea
                                        placeholder="Deskripsi singkat..."
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-xs text-red-500">{errors.description}</p>
                                    )}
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
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                            <div className="relative max-w-sm flex-1">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    placeholder="Cari kode atau nama mata pelajaran..."
                                    className="bg-white pl-9"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            <div className="w-full overflow-auto text-sm">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-left font-semibold text-gray-600">
                                            <th className="px-6 py-4 uppercase tracking-wider">Kode</th>
                                            <th className="px-6 py-4 uppercase tracking-wider">Nama</th>
                                            <th className="px-6 py-4 uppercase tracking-wider">Deskripsi</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y border-t border-gray-200">
                                        {subjects.data.map((subject: Subject) => (
                                            <tr key={subject.id} className="group transition-all hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                                            <Library className="h-5 w-5" />
                                                        </div>
                                                        <span className="font-bold text-gray-900 uppercase">
                                                            {subject.code}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-900">
                                                    {subject.name}
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 max-w-[200px] truncate">
                                                    {subject.description || '-'}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                                            onClick={() => handleEdit(subject)}
                                                        >
                                                            <Edit2 className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700"
                                                            onClick={() => handleDelete(subject.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {subjects.data.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                                                    Belum ada data mata pelajaran.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between border-t bg-gray-50 px-6 py-4">
                                <div className="text-xs text-gray-500 font-medium">
                                    Menampilkan <span className="text-gray-900">{subjects.from || 0}</span> sampai <span className="text-gray-900">{subjects.to || 0}</span> dari <span className="text-gray-900">{subjects.total}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    {subjects.links.map((link: any, i: number) => {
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
        </AppLayout>
    );
}
