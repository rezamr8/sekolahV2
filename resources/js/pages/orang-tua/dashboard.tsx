import { Head } from '@inertiajs/react';
import { Calendar, Clock, Users, AlertCircle, FileText, BarChart3, ClipboardCheck } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { dashboard as orangTuaDashboard } from '@/routes/orang-tua';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Orang Tua',
        href: orangTuaDashboard(),
    },
];

interface Schedule {
    id: number;
    day: string;
    start_time: string;
    end_time: string;
    subject: {
        id: number;
        name: string;
    };
    guru: {
        id: number;
        user: {
            name: string;
        };
    };
}

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
    schedules: Schedule[];
}

interface Anak {
    id: number;
    nis: string;
    user: {
        name: string;
    };
    rombels: Rombel[];
    active_report_card: {
        status: string;
    } | null;
    attendance_recap: {
        sakit: number;
        izin: number;
        alpa: number;
    } | null;
    overall_average: number | null;
}

interface PageProps {
    anakList: Anak[];
    activeSemester: {
        name: string;
    } | null;
}

export default function OrangTuaDashboard({ anakList, activeSemester }: PageProps) {
    const daysOrder = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard Orang Tua" />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Portal Orang Tua
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Pantau jadwal, absensi, dan ringkasan rapor anak Anda
                                </p>
                                {activeSemester && (
                                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">
                                        Periode aktif: {activeSemester.name}
                                    </p>
                                )}
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                <Users className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {anakList.length === 0 ? (
                    <div className="rounded-3xl border-2 border-slate-200 bg-slate-50 p-10 text-center shadow-lg shadow-slate-200/50">
                        <AlertCircle className="mx-auto h-16 w-16 text-slate-400 mb-4" />
                        <h2 className="text-2xl font-bold text-slate-600">Data Anak Belum Terasosiasi</h2>
                        <p className="mt-2 text-slate-500">Sistem belum menemukan data siswa yang tertaut dengan akun Anda. Silakan hubungi administrator.</p>
                    </div>
                ) : (
                    anakList.map((anak) => {
                        const rombel = anak.rombels[0];

                        // Helper to group schedules by day
                        const groupedSchedules = rombel?.schedules.reduce((acc, schedule) => {
                            if (!acc[schedule.day]) {
                                acc[schedule.day] = [];
                            }

                            acc[schedule.day].push(schedule);

                            return acc;
                        }, {} as Record<string, Schedule[]>) || {};

                        return (
                            <div key={anak.id} className="mb-12">
                                <div className="mb-6 flex items-center justify-between bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm">
                                    <div>
                                        <h2 className="text-2xl font-bold text-foreground">{anak.user?.name || `Siswa NIS: ${anak.nis}`}</h2>
                                        <p className="text-slate-500">NIS: {anak.nis}</p>
                                    </div>
                                    <div className="px-5 py-2 rounded-full border-2 border-indigo-100 bg-indigo-50 text-indigo-700 font-bold">
                                        {rombel ? `Kelas ${rombel.tingkat} - ${rombel.name}` : 'Belum Ada Kelas'}
                                    </div>
                                </div>

                                {!rombel ? (
                                    <div className="rounded-3xl border-2 border-yellow-200 bg-yellow-50 p-8 text-center shadow-sm">
                                        <h2 className="text-xl font-bold text-yellow-800">Menunggu Penempatan Kelas</h2>
                                        <p className="mt-1 text-yellow-700">Anak Anda belum ditempatkan di rombongan belajar aktif.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="grid gap-6 md:grid-cols-3">
                                            <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50">
                                                <div className="flex items-center gap-3 text-emerald-600">
                                                    <BarChart3 className="h-5 w-5" />
                                                    <span className="text-xs font-black uppercase tracking-[0.2em]">Nilai</span>
                                                </div>
                                                <div className="mt-4 text-4xl font-black text-slate-900">
                                                    {anak.overall_average !== null && anak.overall_average !== undefined ? anak.overall_average.toFixed(2) : '--'}
                                                </div>
                                                <p className="mt-2 text-sm text-slate-500">Rata-rata semester aktif.</p>
                                            </div>

                                            <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50">
                                                <div className="flex items-center gap-3 text-blue-600">
                                                    <FileText className="h-5 w-5" />
                                                    <span className="text-xs font-black uppercase tracking-[0.2em]">Rapor</span>
                                                </div>
                                                <div className="mt-4 text-2xl font-black text-slate-900">
                                                    {anak.active_report_card ? anak.active_report_card.status.toUpperCase() : 'BELUM TERSEDIA'}
                                                </div>
                                                <p className="mt-2 text-sm text-slate-500">Status rapor semester aktif.</p>
                                            </div>

                                            <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50">
                                                <div className="flex items-center gap-3 text-amber-600">
                                                    <ClipboardCheck className="h-5 w-5" />
                                                    <span className="text-xs font-black uppercase tracking-[0.2em]">Absensi</span>
                                                </div>
                                                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                                                    <div>
                                                        <div className="text-xl font-black text-slate-900">{anak.attendance_recap?.sakit ?? 0}</div>
                                                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sakit</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-xl font-black text-slate-900">{anak.attendance_recap?.izin ?? 0}</div>
                                                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Izin</div>
                                                    </div>
                                                    <div>
                                                        <div className="text-xl font-black text-slate-900">{anak.attendance_recap?.alpa ?? 0}</div>
                                                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Alpa</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                            {daysOrder.map((day) => {
                                                const daySchedules = groupedSchedules[day];

                                                if (!daySchedules || daySchedules.length === 0) {
return null;
}

                                                return (
                                                    <div key={day} className="overflow-hidden rounded-3xl border-2 border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                                                        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                                                            <h3 className="font-bold text-foreground flex items-center gap-2">
                                                                <Calendar className="h-5 w-5 text-indigo-500" />
                                                                {day}
                                                            </h3>
                                                        </div>
                                                        <div className="p-6 space-y-4">
                                                            {daySchedules.sort((a, b) => a.start_time.localeCompare(b.start_time)).map((schedule) => (
                                                                <div key={schedule.id} className="flex flex-col rounded-xl bg-slate-50 p-4 border border-slate-100">
                                                                    <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1 mb-1">
                                                                        <Clock className="w-3 h-3" />
                                                                        {schedule.start_time.slice(0, 5)} - {schedule.end_time.slice(0, 5)}
                                                                    </span>
                                                                    <strong className="text-slate-900 mb-1">{schedule.subject.name}</strong>
                                                                    <span className="text-sm text-slate-500">{schedule.guru?.user?.name || 'Guru Belum Ditentukan'}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </AppLayout>
    );
}
