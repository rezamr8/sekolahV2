import { Head, useForm, router } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import debounce from 'lodash/debounce';
import {
    Users,
    Plus,
    Trash2,
    Edit2,
    Save,
    RotateCcw,
    GraduationCap,
    UserCircle,
    Eye,
    Search,
    School
} from 'lucide-react';
import { useState, useCallback, useEffect } from 'react';
import { ConfirmationDialog } from '@/components/confirmation-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Akademik',
        href: '#',
    },
    {
        title: 'Rombongan Belajar',
        href: '/admin/academic/rombel',
    },
];

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
    tahun_ajaran_id: number;
    guru_id: number | null;
    tahun_ajaran: {
        id: number;
        name: string;
    };
    guru?: {
        id: number;
        user: {
            name: string;
        }
    } | null;
}

interface TahunAjaran {
    id: number;
    name: string;
    is_active: boolean;
}

interface Guru {
    id: number;
    user: {
        name: string;
    }
}

export default function Index({ 
    rombels, 
    tahunAjarans, 
    gurus,
    filters
}: { 
    rombels: any, 
    tahunAjarans: TahunAjaran[], 
    gurus: Guru[],
    filters: any
}) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [rombelToDelete, setRombelToDelete] = useState<Rombel | null>(null);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(
                    '/admin/academic/rombel',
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

    const activeTahunAjaran = tahunAjarans.find(ta => ta.is_active);

    const { data, setData, post, put, delete: destroy, processing, reset, errors } = useForm({
        name: '',
        tingkat: '10',
        tahun_ajaran_id: activeTahunAjaran ? activeTahunAjaran.id.toString() : '',
        guru_id: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingId) {
            put(`/admin/academic/rombel/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    reset();
                },
            });
        } else {
            post('/admin/academic/rombel', {
                onSuccess: () => {
                    reset();
                },
            });
        }
    };

    const handleEdit = (rombel: Rombel) => {
        setEditingId(rombel.id);
        setData({
            name: rombel.name,
            tingkat: rombel.tingkat.toString(),
            tahun_ajaran_id: rombel.tahun_ajaran_id.toString(),
            guru_id: rombel.guru_id?.toString() || '',
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        reset();
    };

    const handleConfirmDelete = () => {
        if (rombelToDelete) {
            destroy(`/admin/academic/rombel/${rombelToDelete.id}`, {
                onSuccess: () => setRombelToDelete(null),
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Rombel" />

            <div className="flex h-full flex-1 flex-col gap-6">
                <PageHeader
                    title="Rombongan Belajar (Rombel)"
                    description="Kelola kelas dan penugasan wali kelas."
                    icon={<School className="size-5" />}
                />

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-bold text-foreground">
                                {editingId ? 'Edit Rombel' : 'Tambah Rombel'}
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Tahun Ajaran
                                    </label>
                                    <Select 
                                        value={data.tahun_ajaran_id} 
                                        onValueChange={(val) => setData('tahun_ajaran_id', val)}
                                    >
                                        <SelectTrigger className={errors.tahun_ajaran_id ? 'border-red-500' : ''}>
                                            <SelectValue placeholder="Pilih Tahun Ajaran" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {tahunAjarans.map(ta => (
                                                <SelectItem key={ta.id} value={ta.id.toString()}>
                                                    {ta.name} {ta.is_active && '(Aktif)'}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.tahun_ajaran_id && (
                                        <p className="mt-1 text-xs text-red-500">{errors.tahun_ajaran_id}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Tingkat
                                    </label>
                                    <Select 
                                        value={data.tingkat} 
                                        onValueChange={(val) => setData('tingkat', val)}
                                    >
                                        <SelectTrigger className={errors.tingkat ? 'border-red-500' : ''}>
                                            <SelectValue placeholder="Pilih Tingkat" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="10">Tingkat 10</SelectItem>
                                            <SelectItem value="11">Tingkat 11</SelectItem>
                                            <SelectItem value="12">Tingkat 12</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.tingkat && (
                                        <p className="mt-1 text-xs text-red-500">{errors.tingkat}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Nama Rombel
                                    </label>
                                    <Input
                                        placeholder="Misal: X IPA 1"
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
                                        Wali Kelas
                                    </label>
                                    <Select 
                                        value={data.guru_id} 
                                        onValueChange={(val) => setData('guru_id', val)}
                                    >
                                        <SelectTrigger className={errors.guru_id ? 'border-red-500' : ''}>
                                            <SelectValue placeholder="Pilih Wali Kelas (Opsional)" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="0">-- Tanpa Wali Kelas --</SelectItem>
                                            {gurus.map(guru => (
                                                <SelectItem key={guru.id} value={guru.id.toString()}>
                                                    {guru.user.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.guru_id && (
                                        <p className="mt-1 text-xs text-red-500">{errors.guru_id}</p>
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
                                    placeholder="Cari rombel, wali kelas, atau tahun ajaran..."
                                    className="bg-white pl-9"
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            <div className="w-full overflow-auto text-sm">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 text-left font-semibold text-muted-foreground">
                                            <th className="px-6 py-4 uppercase tracking-wider">Rombel</th>
                                            <th className="px-6 py-4 uppercase tracking-wider">Tahun Ajaran</th>
                                            <th className="px-6 py-4 uppercase tracking-wider">Wali Kelas</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y border-t border-gray-200">
                                        {rombels.data.map((rombel: any) => (
                                            <tr key={rombel.id} className="group transition-all hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                                            <GraduationCap className="h-5 w-5" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-foreground uppercase">
                                                                {rombel.name}
                                                            </span>
                                                            <span className="text-xs text-gray-500">
                                                                Tingkat {rombel.tingkat}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge variant="outline" className="font-mono text-muted-foreground">
                                                        {rombel.tahun_ajaran.name}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {rombel.guru ? (
                                                        <div className="flex items-center gap-2 text-gray-700">
                                                            <UserCircle className="h-4 w-4 text-gray-400" />
                                                            <span className="font-medium">{rombel.guru.user.name}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="italic text-gray-400">Belum ditentukan</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button 
                                                            variant="ghost" 
                                                            size="icon"
                                                            className="h-8 w-8 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700"
                                                            asChild
                                                        >
                                                            <Link href={`/admin/academic/rombel/${rombel.id}`}>
                                                                <Eye className="h-4 w-4" />
                                                            </Link>
                                                        </Button>
                                                        <Button 
                                                            variant="ghost" 
                                                            size="icon"
                                                            className="h-8 w-8 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                                            onClick={() => handleEdit(rombel)}
                                                        >
                                                            <Edit2 className="h-4 w-4" />
                                                        </Button>
                                                        <Button 
                                                            variant="ghost" 
                                                            size="icon"
                                                            className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700"
                                                            onClick={() => setRombelToDelete(rombel)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {rombels.data.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                                                    Belum ada data rombel yang ditemukan.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="flex items-center justify-between border-t bg-gray-50 px-6 py-4">
                                <div className="text-xs text-gray-500 font-medium">
                                    Displaying <span className="text-foreground">{rombels.from || 0}</span> to <span className="text-foreground">{rombels.to || 0}</span> of <span className="text-foreground">{rombels.total}</span> rombels
                                </div>
                                <div className="flex items-center gap-1">
                                    {rombels.links.map((link: any, i: number) => {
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

                {/* Delete Confirmation Dialog */}
                <ConfirmationDialog
                    open={Boolean(rombelToDelete)}
                    onOpenChange={(open) => !open && setRombelToDelete(null)}
                    title="Hapus Rombongan Belajar?"
                    description={
                        <span>
                            Apakah Anda yakin ingin menghapus rombel <strong>{rombelToDelete?.name} (Tingkat {rombelToDelete?.tingkat})</strong>? Tindakan ini tidak dapat dibatalkan.
                        </span>
                    }
                    confirmLabel="Ya, Hapus Rombel"
                    cancelLabel="Batal"
                    variant="destructive"
                    loading={processing}
                    onConfirm={handleConfirmDelete}
                />
            </div>
        </AppLayout>
    );
}
