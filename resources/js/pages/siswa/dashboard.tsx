import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { dashboard as siswaDashboard } from '@/routes/siswa';
import type { BreadcrumbItem } from '@/types';
import { BookOpen, Calendar, Clock, GraduationCap, AlertCircle, Home } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Siswa',
        href: siswaDashboard(),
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
}

interface PageProps {
    rombel: Rombel | null;
    schedules: Schedule[];
    siswa: any; // Add more specific type if beneficial
    activeReportCard: any;
}

export default function SiswaDashboard({ rombel, schedules, siswa, activeReportCard }: PageProps) {
    // Helper to group schedules by day
    const groupedSchedules = schedules.reduce((acc, schedule) => {
        if (!acc[schedule.day]) {
            acc[schedule.day] = [];
        }
        acc[schedule.day].push(schedule);
        return acc;
    }, {} as Record<string, Schedule[]>);

    const daysOrder = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard Siswa" />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto pb-20">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Portal Siswa
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Selamat datang di halaman informasi akademik Anda
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                <GraduationCap className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {activeReportCard && (
                    <div className="overflow-hidden rounded-3xl bg-indigo-600 shadow-2xl shadow-indigo-600/20 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="size-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                                <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black tracking-tight">Laporan Belajar Tersedia!</h2>
                                <p className="text-indigo-100 font-medium opacity-80 mt-1">
                                    Hasil belajar Anda untuk Semester {activeReportCard.semester} telah dipublikasikan.
                                </p>
                            </div>
                        </div>
                        <Link 
                            href={`/siswa/report-cards?semester=${activeReportCard.semester}`}
                            className="px-10 py-4 bg-white text-indigo-600 rounded-2xl font-black text-lg shadow-xl shadow-black/10 hover:bg-slate-50 transition-all active:scale-95"
                        >
                            Lihat Rapor
                        </Link>
                    </div>
                )}

                {!rombel ? (
                    <div className="rounded-3xl border-2 border-yellow-200 bg-yellow-50 p-10 text-center shadow-lg shadow-yellow-500/10">
                        <AlertCircle className="mx-auto h-16 w-16 text-yellow-500 mb-4" />
                        <h2 className="text-2xl font-bold text-yellow-800">Menunggu Penempatan Kelas</h2>
                        <p className="mt-2 text-yellow-700">Saat ini Anda belum ditempatkan di rombongan belajar yang aktif untuk tahun ajaran ini. Silakan hubungi staf akademik.</p>
                    </div>
                ) : (
                    <div>
                        <div className="mb-8 flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">Kelas {rombel.tingkat} - {rombel.name}</h2>
                                <p className="text-slate-500">Jadwal pelajaran aktif</p>
                            </div>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {daysOrder.map((day) => {
                                const daySchedules = groupedSchedules[day];
                                if (!daySchedules || daySchedules.length === 0) return null;

                                return (
                                    <div key={day} className="overflow-hidden rounded-3xl border-2 border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                                        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                                            <h3 className="font-bold text-slate-800 flex items-center gap-2">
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
        </AppLayout>
    );
}
