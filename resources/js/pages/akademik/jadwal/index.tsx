import { Head, useForm, router } from '@inertiajs/react';
import {
    CalendarClock,
    Plus,
    Trash2,
    GripVertical,
    AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState, useRef, useCallback } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Akademik', href: '#' },
    { title: 'Jadwal Pelajaran', href: '/admin/academic/jadwal' },
];

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'] as const;
const TIME_SLOTS = [
    '07:00', '07:45', '08:30', '09:15',
    '10:00', '10:45', '11:30',
    '12:30', '13:15', '14:00', '14:45',
];

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
}

interface Subject {
    id: number;
    code: string;
    name: string;
}

interface Guru {
    id: number;
    user: { name: string };
    subjects?: { id: number }[];
}

interface Schedule {
    id: number;
    rombel_id: number;
    subject_id: number;
    guru_id: number;
    day: string;
    start_time: string;
    end_time: string;
    subject: Subject;
    guru: { id: number; user: { name: string } };
}

interface TahunAjaran {
    id: number;
    name: string;
    is_active: boolean;
}

const SUBJECT_COLORS = [
    'bg-blue-100 border-blue-300 text-blue-800',
    'bg-emerald-100 border-emerald-300 text-emerald-800',
    'bg-violet-100 border-violet-300 text-violet-800',
    'bg-amber-100 border-amber-300 text-amber-800',
    'bg-rose-100 border-rose-300 text-rose-800',
    'bg-cyan-100 border-cyan-300 text-cyan-800',
    'bg-fuchsia-100 border-fuchsia-300 text-fuchsia-800',
    'bg-lime-100 border-lime-300 text-lime-800',
    'bg-orange-100 border-orange-300 text-orange-800',
    'bg-teal-100 border-teal-300 text-teal-800',
];

function getSubjectColor(subjectId: number): string {
    return SUBJECT_COLORS[subjectId % SUBJECT_COLORS.length];
}

function timeToMinutes(time: string): number {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
}

function getSlotSpan(startTime: string, endTime: string): number {
    const startMin = timeToMinutes(startTime);
    const endMin = timeToMinutes(endTime);
    const slotDuration = 45;
    return Math.max(1, Math.round((endMin - startMin) / slotDuration));
}

export default function Index({
    activeTahunAjaran,
    rombels,
    schedules,
    subjects,
    gurus,
    selectedRombelId,
    isOperator,
    error,
}: {
    activeTahunAjaran?: TahunAjaran;
    rombels?: Rombel[];
    schedules?: Schedule[];
    subjects?: Subject[];
    gurus?: Guru[];
    selectedRombelId?: number | null;
    isOperator?: boolean;
    error?: string;
}) {
    const [showForm, setShowForm] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
    const dragItem = useRef<Schedule | null>(null);
    const [dragOverSlot, setDragOverSlot] = useState<{ day: string; time: string } | null>(null);

    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        rombel_id: selectedRombelId?.toString() || '',
        subject_id: '',
        guru_id: '',
        day: '',
        start_time: '',
        end_time: '',
    });

    if (error) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Jadwal Pelajaran" />
                <div className="flex h-full flex-1 items-center justify-center p-8">
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-center max-w-md">
                        <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-amber-500" />
                        <h2 className="text-lg font-bold text-amber-800 mb-2">Perhatian</h2>
                        <p className="text-amber-700">{error}</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    const handleRombelChange = (rombelId: string) => {
        router.get(
            '/admin/academic/jadwal',
            { rombel_id: rombelId },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingSchedule) {
            put(`/admin/academic/jadwal/${editingSchedule.id}`, {
                onSuccess: () => {
                    setEditingSchedule(null);
                    setShowForm(false);
                    reset();
                },
            });
        } else {
            post('/admin/academic/jadwal', {
                onSuccess: () => {
                    reset();
                    setShowForm(false);
                },
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Hapus jadwal ini?')) {
            destroy(`/admin/academic/jadwal/${id}`);
        }
    };

    const openCreateForm = (day: string, time: string) => {
        if (!isOperator || !selectedRombelId) return;
        const endMinutes = timeToMinutes(time) + 45;
        const endTime = `${String(Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`;
        setEditingSchedule(null);
        setData({
            rombel_id: selectedRombelId.toString(),
            subject_id: '',
            guru_id: '',
            day: day,
            start_time: time,
            end_time: endTime,
        });
        setShowForm(true);
    };

    const openEditForm = (schedule: Schedule) => {
        if (!isOperator) return;
        setEditingSchedule(schedule);
        setData({
            rombel_id: schedule.rombel_id.toString(),
            subject_id: schedule.subject_id.toString(),
            guru_id: schedule.guru_id.toString(),
            day: schedule.day,
            start_time: schedule.start_time.substring(0, 5),
            end_time: schedule.end_time.substring(0, 5),
        });
        setShowForm(true);
    };

    const handleDragStart = (e: React.DragEvent, schedule: Schedule) => {
        if (!isOperator) return;
        dragItem.current = schedule;
        e.dataTransfer.effectAllowed = 'move';
        const el = e.currentTarget as HTMLElement;
        el.style.opacity = '0.5';
    };

    const handleDragEnd = (e: React.DragEvent) => {
        const el = e.currentTarget as HTMLElement;
        el.style.opacity = '1';
        dragItem.current = null;
        setDragOverSlot(null);
    };

    const handleDragOver = (e: React.DragEvent, day: string, time: string) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverSlot({ day, time });
    };

    const handleDragLeave = () => {
        setDragOverSlot(null);
    };

    const handleDrop = (e: React.DragEvent, day: string, time: string) => {
        e.preventDefault();
        setDragOverSlot(null);
        const schedule = dragItem.current;
        if (!schedule || !isOperator) return;

        const originalStart = schedule.start_time.substring(0, 5);
        const originalEnd = schedule.end_time.substring(0, 5);
        const durationMinutes = timeToMinutes(originalEnd) - timeToMinutes(originalStart);
        const newEndMinutes = timeToMinutes(time) + durationMinutes;
        const newEndTime = `${String(Math.floor(newEndMinutes / 60)).padStart(2, '0')}:${String(newEndMinutes % 60).padStart(2, '0')}`;

        router.put(`/admin/academic/jadwal/${schedule.id}`, {
            rombel_id: schedule.rombel_id,
            subject_id: schedule.subject_id,
            guru_id: schedule.guru_id,
            day: day,
            start_time: time,
            end_time: newEndTime,
        }, {
            preserveScroll: true,
        });

        dragItem.current = null;
    };

    const getScheduleForSlot = (day: string, time: string): Schedule | undefined => {
        return schedules?.find(
            (s) => s.day === day && s.start_time.substring(0, 5) === time,
        );
    };

    const isSlotOccupied = (day: string, time: string): boolean => {
        const timeMin = timeToMinutes(time);
        return !!schedules?.some((s) => {
            const startMin = timeToMinutes(s.start_time.substring(0, 5));
            const endMin = timeToMinutes(s.end_time.substring(0, 5));
            return s.day === day && timeMin >= startMin && timeMin < endMin;
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Jadwal Pelajaran" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Jadwal Pelajaran
                        </h1>
                        <p className="text-gray-600">
                            {isOperator
                                ? 'Kelola jadwal pelajaran per kelas. Drag & drop untuk memindahkan.'
                                : 'Lihat jadwal pelajaran per kelas.'}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Select
                            value={selectedRombelId?.toString() || ''}
                            onValueChange={handleRombelChange}
                        >
                            <SelectTrigger className="w-[220px] bg-white">
                                <SelectValue placeholder="Pilih Kelas" />
                            </SelectTrigger>
                            <SelectContent>
                                {rombels?.map((r) => (
                                    <SelectItem key={r.id} value={r.id.toString()}>
                                        {r.name} (Tingkat {r.tingkat})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {!selectedRombelId ? (
                    <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 p-12">
                        <div className="text-center">
                            <CalendarClock className="mx-auto mb-4 h-16 w-16 text-gray-300" />
                            <h3 className="text-lg font-semibold text-gray-600">Pilih Kelas</h3>
                            <p className="text-sm text-gray-400">Pilih rombel untuk melihat jadwalnya.</p>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Schedule Grid */}
                        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                            <table className="w-full border-collapse min-w-[900px]">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="w-20 border-b border-r border-gray-200 px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Waktu
                                        </th>
                                        {DAYS.map((day) => (
                                            <th
                                                key={day}
                                                className="border-b border-r border-gray-200 px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500 last:border-r-0"
                                            >
                                                {day}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {TIME_SLOTS.map((time, timeIdx) => (
                                        <tr key={time} className={timeIdx % 2 === 0 ? '' : 'bg-gray-50/50'}>
                                            <td className="border-b border-r border-gray-200 px-3 py-2 text-center text-xs font-mono font-medium text-gray-500 whitespace-nowrap">
                                                {time}
                                            </td>
                                            {DAYS.map((day) => {
                                                const schedule = getScheduleForSlot(day, time);
                                                const occupied = !schedule && isSlotOccupied(day, time);
                                                const isDragOver =
                                                    dragOverSlot?.day === day && dragOverSlot?.time === time;

                                                if (occupied) {
                                                    return null;
                                                }

                                                const slotSpan = schedule ? getSlotSpan(schedule.start_time, schedule.end_time) : 1;

                                                return (
                                                    <td
                                                        key={day}
                                                        rowSpan={slotSpan}
                                                        className={`border-b border-r border-gray-200 p-1 last:border-r-0 relative transition-colors ${
                                                            isDragOver
                                                                ? 'bg-blue-50 ring-2 ring-inset ring-blue-300'
                                                                : isOperator && !schedule
                                                                    ? 'hover:bg-blue-50/50 cursor-pointer'
                                                                    : ''
                                                        }`}
                                                        style={{ height: `${slotSpan * 52}px` }}
                                                        onClick={() => !schedule && openCreateForm(day, time)}
                                                        onDragOver={(e) => handleDragOver(e, day, time)}
                                                        onDragLeave={handleDragLeave}
                                                        onDrop={(e) => handleDrop(e, day, time)}
                                                    >
                                                        {schedule && (
                                                            <div
                                                                draggable={isOperator}
                                                                onDragStart={(e) => handleDragStart(e, schedule)}
                                                                onDragEnd={handleDragEnd}
                                                                className={`group/card rounded-lg border px-2 py-1.5 text-xs transition-all flex flex-col h-full ${getSubjectColor(schedule.subject_id)} ${
                                                                    isOperator ? 'cursor-grab active:cursor-grabbing hover:shadow-md' : ''
                                                                }`}
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    openEditForm(schedule);
                                                                }}
                                                            >
                                                                <div className="flex items-start justify-between gap-1">
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="font-bold truncate leading-tight">
                                                                            {schedule.subject.code}
                                                                        </div>
                                                                        <div className="truncate opacity-80 leading-tight mt-0.5">
                                                                            {schedule.guru.user.name}
                                                                        </div>
                                                                    </div>
                                                                    {isOperator && (
                                                                        <div className="flex items-center gap-0.5 opacity-0 group-hover/card:opacity-100 transition-opacity shrink-0">
                                                                            <GripVertical className="h-3 w-3 opacity-40" />
                                                                            <button
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    handleDelete(schedule.id);
                                                                                }}
                                                                                className="p-0.5 rounded hover:bg-red-200 text-red-600"
                                                                            >
                                                                                <Trash2 className="h-3 w-3" />
                                                                            </button>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                                <div className="mt-auto pt-1 font-mono text-[10px] items-center flex justify-between opacity-70">
                                                                    <span>{schedule.start_time.substring(0, 5)}-{schedule.end_time.substring(0, 5)}</span>
                                                                    {slotSpan > 1 && (
                                                                        <span className="bg-white/30 px-1 rounded text-[9px] uppercase font-bold">{slotSpan} Jam</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                        {!schedule && isOperator && isDragOver && (
                                                            <div className="absolute inset-1 rounded-lg border-2 border-dashed border-blue-300 flex items-center justify-center">
                                                                <Plus className="h-4 w-4 text-blue-400" />
                                                            </div>
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Create/Edit Form Modal */}
                {showForm && isOperator && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                        <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-2xl mx-4">
                            <h2 className="mb-4 text-lg font-bold text-gray-900">
                                {editingSchedule ? 'Edit Jadwal' : 'Tambah Jadwal'}
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Mata Pelajaran
                                    </label>
                                    <Select
                                        value={data.subject_id}
                                        onValueChange={(val) => {
                                            const filteredGurus = gurus?.filter(g => g.subjects?.some(s => s.id.toString() === val));
                                            if (filteredGurus?.length === 1) {
                                                setData(d => ({ ...d, subject_id: val, guru_id: filteredGurus[0].id.toString() }));
                                            } else {
                                                setData(d => ({ ...d, subject_id: val, guru_id: '' }));
                                            }
                                        }}
                                    >
                                        <SelectTrigger className={errors.subject_id ? 'border-red-500' : ''}>
                                            <SelectValue placeholder="Pilih Mata Pelajaran" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects?.map((s) => (
                                                <SelectItem key={s.id} value={s.id.toString()}>
                                                    {s.code} - {s.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.subject_id && (
                                        <p className="mt-1 text-xs text-red-500">{errors.subject_id}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Guru Pengajar
                                    </label>
                                    <Select
                                        value={data.guru_id}
                                        onValueChange={(val) => setData('guru_id', val)}
                                        disabled={!data.subject_id}
                                    >
                                        <SelectTrigger className={errors.guru_id ? 'border-red-500' : ''}>
                                            <SelectValue placeholder={!data.subject_id ? "Pilih Mapel Dahulu" : "Pilih Guru"} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {gurus?.filter(g => 
                                                !data.subject_id || g.subjects?.some(s => s.id.toString() === data.subject_id)
                                            ).map((g) => (
                                                <SelectItem key={g.id} value={g.id.toString()}>
                                                    {g.user.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.guru_id && (
                                        <p className="mt-1 text-xs text-red-500">{errors.guru_id}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Hari
                                    </label>
                                    <Select
                                        value={data.day}
                                        onValueChange={(val) => setData('day', val)}
                                    >
                                        <SelectTrigger className={errors.day ? 'border-red-500' : ''}>
                                            <SelectValue placeholder="Pilih Hari" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {DAYS.map((day) => (
                                                <SelectItem key={day} value={day}>
                                                    {day}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.day && (
                                        <p className="mt-1 text-xs text-red-500">{errors.day}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Jam Mulai
                                        </label>
                                        <Input
                                            type="time"
                                            value={data.start_time}
                                            onChange={(e) => setData('start_time', e.target.value)}
                                            className={errors.start_time ? 'border-red-500' : ''}
                                        />
                                        {errors.start_time && (
                                            <p className="mt-1 text-xs text-red-500">{errors.start_time}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            Jam Selesai
                                        </label>
                                        <Input
                                            type="time"
                                            value={data.end_time}
                                            onChange={(e) => setData('end_time', e.target.value)}
                                            className={errors.end_time ? 'border-red-500' : ''}
                                        />
                                        {errors.end_time && (
                                            <p className="mt-1 text-xs text-red-500">{errors.end_time}</p>
                                        )}
                                    </div>
                                </div>

                                {errors.rombel_id && (
                                    <p className="text-xs text-red-500">{errors.rombel_id}</p>
                                )}

                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" className="flex-1" disabled={processing}>
                                        {editingSchedule ? 'Simpan' : 'Tambah'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            setShowForm(false);
                                            setEditingSchedule(null);
                                            reset();
                                        }}
                                    >
                                        Batal
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
