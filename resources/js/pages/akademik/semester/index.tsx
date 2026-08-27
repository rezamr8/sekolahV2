import { Head, useForm } from '@inertiajs/react';
import {
    CalendarRange,
    CheckCircle2,
    Edit2,
    Plus,
    RotateCcw,
    Save,
    Trash2,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Akademik',
        href: '#',
    },
    {
        title: 'Semester',
        href: '/admin/academic/semester',
    },
];

interface TahunAjaran {
    id: number;
    name: string;
    is_active: boolean;
}

interface Semester {
    id: number;
    tahun_ajaran_id: number;
    name: string;
    sequence: number;
    start_date: string;
    end_date: string;
    is_active: boolean;
    grade_weights: {
        harian: number;
        uts: number;
        uas: number;
    };
    tahun_ajaran: TahunAjaran;
}

interface PageProps {
    semesters: Semester[];
    tahunAjarans: TahunAjaran[];
}

export default function SemesterIndex({ semesters, tahunAjarans }: PageProps) {
    const [editingId, setEditingId] = useState<number | null>(null);

    const { data, setData, post, put, delete: destroy, processing, reset, errors } = useForm({
        tahun_ajaran_id: tahunAjarans.find((tahunAjaran) => tahunAjaran.is_active)?.id ?? tahunAjarans[0]?.id ?? 0,
        name: 'Semester Ganjil',
        sequence: 1,
        start_date: '',
        end_date: '',
        is_active: false,
        grade_weights: {
            harian: 40,
            uts: 30,
            uas: 30,
        },
    });

    const resetForm = () => {
        reset();
        setData({
            tahun_ajaran_id: tahunAjarans.find((tahunAjaran) => tahunAjaran.is_active)?.id ?? tahunAjarans[0]?.id ?? 0,
            name: 'Semester Ganjil',
            sequence: 1,
            start_date: '',
            end_date: '',
            is_active: false,
            grade_weights: {
                harian: 40,
                uts: 30,
                uas: 30,
            },
        });
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (editingId) {
            put(`/admin/academic/semester/${editingId}`, {
                onSuccess: () => {
                    setEditingId(null);
                    resetForm();
                },
            });

            return;
        }

        post('/admin/academic/semester', {
            onSuccess: () => {
                resetForm();
            },
        });
    };

    const handleEdit = (semester: Semester) => {
        setEditingId(semester.id);
        setData({
            tahun_ajaran_id: semester.tahun_ajaran_id,
            name: semester.name,
            sequence: semester.sequence,
            start_date: semester.start_date,
            end_date: semester.end_date,
            is_active: semester.is_active,
            grade_weights: semester.grade_weights,
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        resetForm();
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus semester ini?')) {
            destroy(`/admin/academic/semester/${id}`);
        }
    };

    const handleToggleActive = (id: number) => {
        post(`/admin/academic/semester/${id}/toggle-active`);
    };

    const totalWeight = data.grade_weights.harian + data.grade_weights.uts + data.grade_weights.uas;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Semester" />

            <div className="flex h-full flex-1 flex-col gap-6">
                <PageHeader
                    title="Semester & Periode Belajar"
                    description="Kelola semester aktif, rentang tanggal, dan bobot penilaian rapor."
                    icon={<CalendarRange className="size-5" />}
                />

                <div className="grid gap-6 xl:grid-cols-[1.1fr_1.9fr]">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-6 flex items-start justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">
                                    {editingId ? 'Edit Semester' : 'Tambah Semester'}
                                </h2>
                                <p className="text-sm text-slate-500">Pastikan bobot nilai berjumlah tepat 100%.</p>
                            </div>
                            <Badge className={totalWeight === 100 ? 'bg-emerald-500' : 'bg-amber-500'}>
                                Total Bobot {totalWeight}%
                            </Badge>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Tahun Ajaran</label>
                                <select
                                    value={data.tahun_ajaran_id}
                                    onChange={(event) => setData('tahun_ajaran_id', Number(event.target.value))}
                                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                >
                                    {tahunAjarans.map((tahunAjaran) => (
                                        <option key={tahunAjaran.id} value={tahunAjaran.id}>
                                            {tahunAjaran.name} {tahunAjaran.is_active ? '(Aktif)' : ''}
                                        </option>
                                    ))}
                                </select>
                                {errors.tahun_ajaran_id && <p className="text-xs text-red-500">{errors.tahun_ajaran_id}</p>}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Nama Semester</label>
                                    <Input value={data.name} onChange={(event) => setData('name', event.target.value)} />
                                    {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Urutan</label>
                                    <select
                                        value={data.sequence}
                                        onChange={(event) => setData('sequence', Number(event.target.value))}
                                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                    >
                                        <option value={1}>Semester 1</option>
                                        <option value={2}>Semester 2</option>
                                    </select>
                                    {errors.sequence && <p className="text-xs text-red-500">{errors.sequence}</p>}
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Tanggal Mulai</label>
                                    <Input type="date" value={data.start_date} onChange={(event) => setData('start_date', event.target.value)} />
                                    {errors.start_date && <p className="text-xs text-red-500">{errors.start_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Tanggal Selesai</label>
                                    <Input type="date" value={data.end_date} onChange={(event) => setData('end_date', event.target.value)} />
                                    {errors.end_date && <p className="text-xs text-red-500">{errors.end_date}</p>}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                <div className="mb-4">
                                    <h3 className="font-semibold text-foreground">Bobot Penilaian</h3>
                                    <p className="text-xs text-slate-500">Digunakan untuk menghitung nilai akhir rapor.</p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-3">
                                    {(['harian', 'uts', 'uas'] as const).map((key) => (
                                        <div key={key} className="space-y-2">
                                            <label className="text-sm font-medium capitalize text-slate-700">{key}</label>
                                            <Input
                                                type="number"
                                                min={0}
                                                max={100}
                                                value={data.grade_weights[key]}
                                                onChange={(event) =>
                                                    setData('grade_weights', {
                                                        ...data.grade_weights,
                                                        [key]: Number(event.target.value),
                                                    })
                                                }
                                            />
                                        </div>
                                    ))}
                                </div>
                                {errors.grade_weights && <p className="mt-3 text-xs text-red-500">{errors.grade_weights}</p>}
                            </div>

                            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(event) => setData('is_active', event.target.checked)}
                                    className="size-4 rounded border-slate-300 text-blue-600"
                                />
                                <div>
                                    <div className="text-sm font-medium text-foreground">Jadikan semester aktif</div>
                                    <div className="text-xs text-slate-500">Sekaligus akan dipakai untuk rekap absensi dan rapor berjalan.</div>
                                </div>
                            </label>

                            <div className="flex gap-2 pt-2">
                                <Button type="submit" className="flex-1" disabled={processing}>
                                    {editingId ? (
                                        <>
                                            <Save className="mr-2 h-4 w-4" /> Simpan
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="mr-2 h-4 w-4" /> Tambah
                                        </>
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

                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                                    <CalendarRange className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">Daftar Semester</h2>
                                    <p className="text-sm text-slate-500">Periode aktif menentukan bobot rapor dan rekap absensi semester berjalan.</p>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-sm">
                                <thead>
                                    <tr className="bg-white text-left font-semibold text-slate-500">
                                        <th className="px-6 py-4">Semester</th>
                                        <th className="px-6 py-4">Periode</th>
                                        <th className="px-6 py-4">Bobot</th>
                                        <th className="px-6 py-4 text-center">Status</th>
                                        <th className="px-6 py-4 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {semesters.map((semester) => (
                                        <tr key={semester.id} className="hover:bg-slate-50/70">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-slate-900">{semester.name}</div>
                                                <div className="text-xs uppercase tracking-wide text-slate-500">
                                                    {semester.tahun_ajaran.name} • Semester {semester.sequence}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">
                                                <div className="font-medium text-foreground">
                                                    {new Date(semester.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                </div>
                                                <div className="text-xs text-slate-500">
                                                    s/d {new Date(semester.end_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-slate-600">
                                                H {semester.grade_weights.harian}% • UTS {semester.grade_weights.uts}% • UAS {semester.grade_weights.uas}%
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <button onClick={() => handleToggleActive(semester.id)} className="inline-flex">
                                                    {semester.is_active ? (
                                                        <Badge className="bg-emerald-500 hover:bg-emerald-600">
                                                            <CheckCircle2 className="mr-1 h-3 w-3" /> Aktif
                                                        </Badge>
                                                    ) : (
                                                        <Badge variant="outline" className="border-slate-200 text-slate-400">
                                                            <XCircle className="mr-1 h-3 w-3" /> Nonaktif
                                                        </Badge>
                                                    )}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="ghost" size="icon" className="text-blue-600 hover:bg-blue-50" onClick={() => handleEdit(semester)}>
                                                        <Edit2 className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="text-red-600 hover:bg-red-50" onClick={() => handleDelete(semester.id)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {semesters.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-16 text-center text-slate-500">
                                                Belum ada semester. Tambahkan semester aktif agar modul rapor memakai periode yang jelas.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
