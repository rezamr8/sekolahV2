import { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { Calendar, Plus, Search, Trash2, BookOpen, Clock, UserCheck, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Guru Inval', href: '/admin/academic/guru-inval' },
];

export default function Index({ invals, gurus, schedules, filters }: any) {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm<{
        schedule_id: string;
        guru_id: string;
        date: string;
        reason: string;
    }>({
        schedule_id: '',
        guru_id: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        reason: '',
    });

    const selectedSchedule = schedules.find((s: any) => s.id.toString() === data.schedule_id);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/admin/academic/guru-inval', { search: searchTerm }, { preserveState: true });
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/academic/guru-inval', {
            onSuccess: () => {
                setIsAddModalOpen(false);
                reset();
                clearErrors();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus data inval ini?')) {
            router.delete(`/admin/academic/guru-inval/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Guru Inval" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Guru Inval (Pengganti)</h1>
                        <p className="text-muted-foreground">Kelola penugasan guru pengganti (inval) untuk jadwal kelas.</p>
                    </div>
                    <Button onClick={() => setIsAddModalOpen(true)} className="bg-amber-600 hover:bg-amber-700 text-white">
                        <Plus className="mr-2 h-4 w-4" /> Tugaskan Guru Inval
                    </Button>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <div className="flex items-center justify-between border-b bg-muted/30 p-4">
                        <form onSubmit={handleSearch} className="relative w-full max-w-sm">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Cari..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9"
                            />
                        </form>
                    </div>
                    
                    <div className="w-full overflow-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50 text-left text-muted-foreground">
                                <tr>
                                    <th className="px-6 py-4 font-medium uppercase">Tanggal & Waktu</th>
                                    <th className="px-6 py-4 font-medium uppercase">Guru Utama (Berhalangan)</th>
                                    <th className="px-6 py-4 font-medium uppercase">Kelas & Mata Pelajaran</th>
                                    <th className="px-6 py-4 font-medium uppercase">Guru Pengganti (Inval)</th>
                                    <th className="px-6 py-4 text-right font-medium uppercase">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {invals.data.map((inval: any) => (
                                    <tr key={inval.id} className="hover:bg-muted/30">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-foreground">
                                                {format(new Date(inval.date), 'dd MMMM yyyy', { locale: id })}
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                                <Clock className="w-3 h-3" />
                                                {inval.schedule.start_time.substring(0, 5)} - {inval.schedule.end_time.substring(0, 5)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 border border-rose-200">
                                                    <AlertTriangle className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-rose-600">{inval.schedule.guru.user.name}</div>
                                                    <div className="text-xs text-muted-foreground">{inval.reason || 'Tanpa Keterangan'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-semibold">{inval.schedule.rombel.name}</div>
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                                <BookOpen className="w-3 h-3" />
                                                {inval.schedule.subject.name}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 bg-amber-50/30">
                                            <div className="flex items-center gap-2">
                                                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-200">
                                                    <UserCheck className="h-4 w-4" />
                                                </div>
                                                <div className="font-semibold text-emerald-700">{inval.guru.user.name}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="sm" onClick={() => handleDelete(inval.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        
                        {invals.data.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                                <Calendar className="h-8 w-8 mb-4 opacity-20" />
                                <p>Belum ada data guru inval.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal Tambah */}
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tugaskan Guru Inval</DialogTitle>
                        <DialogDescription>Pilih jadwal kelas yang berhalangan hadir dan guru penggantinya.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-2">
                            <Label>Tanggal</Label>
                            <Input type="date" value={data.date} onChange={e => setData('date', e.target.value)} required />
                            <InputError message={errors.date} />
                        </div>
                        
                        <div className="grid gap-2">
                            <Label>Pilih Jadwal Regulernya</Label>
                            <Select value={data.schedule_id} onValueChange={v => setData('schedule_id', v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih Jadwal..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {schedules.map((s: any) => (
                                        <SelectItem key={s.id} value={s.id.toString()}>
                                            {s.day} ({s.start_time.substring(0, 5)}-{s.end_time.substring(0, 5)}) - {s.rombel.name} - {s.subject.name} (Guru: {s.guru.user.name})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.schedule_id} />
                            
                            {selectedSchedule && (
                                <div className="mt-2 text-sm text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
                                    <strong>Perhatian:</strong> Guru utama <strong>{selectedSchedule.guru.user.name}</strong> akan digantikan untuk kelas <strong>{selectedSchedule.rombel.name}</strong>.
                                </div>
                            )}
                        </div>

                        <div className="grid gap-2">
                            <Label>Pilih Guru Pengganti (Inval)</Label>
                            <Select value={data.guru_id} onValueChange={v => setData('guru_id', v)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih Guru..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {gurus.map((g: any) => (
                                        <SelectItem key={g.id} value={g.id.toString()}>
                                            {g.user.name} 
                                            {selectedSchedule && selectedSchedule.guru_id === g.id && " (TIDAK BISA PILIH DIRI SENDIRI)"}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.guru_id} />
                        </div>

                        <div className="grid gap-2">
                            <Label>Keterangan / Alasan (Opsional)</Label>
                            <Input placeholder="Sakit / Izin Dinas" value={data.reason} onChange={e => setData('reason', e.target.value)} />
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>Batal</Button>
                            <Button type="submit" disabled={processing} className="bg-amber-600 hover:bg-amber-700">Simpan Penugasan</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
