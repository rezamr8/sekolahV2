import { Head, Link } from '@inertiajs/react';
import { Calendar, Clock, Users, CheckCircle, BookOpen, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { index as jadwalIndex } from '@/routes/guru/jadwal';
import { show as attendanceShow } from '@/routes/guru/jadwal/attendance';
import { show as journalShow } from '@/routes/guru/jadwal/journal';
import type { BreadcrumbItem } from '@/types';

export default function GuruJadwalIndex({ schedules, date, dayName }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Jadwal Harian',
            href: jadwalIndex().url,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Jadwal Harian - ${dayName}`} />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Jadwal & KBM
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Hari ini: <strong className="font-bold text-foreground">{dayName}, {date}</strong>
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                <Calendar className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white p-6 rounded-2xl border border-dashed border-slate-300 shadow-inner">
                    <div className="flex flex-col flex-1">
                        <label htmlFor="date" className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Pilih Hari Mengajar</label>
                        <form className="flex items-center gap-3" method="get" action={jadwalIndex().url}>
                            <input 
                                type="date" 
                                id="date"
                                name="date" 
                                defaultValue={date}
                                className="rounded-xl border-slate-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 bg-slate-50/50"
                            />
                            <Button type="submit" variant="default" className="bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 rounded-xl px-6">
                                Update
                            </Button>
                        </form>
                    </div>

                    <div className="flex items-center gap-3 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-6">
                        <div className="hidden md:block text-right">
                            <p className="text-xs font-bold text-slate-400 uppercase">Butuh Tampilan Penuh?</p>
                            <p className="text-[10px] text-slate-400">Lihat jadwal seluruh kelas per minggu</p>
                        </div>
                        <Button variant="outline" className="rounded-xl border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold" asChild>
                            <Link href="/admin/academic/jadwal">
                                <CalendarDays className="w-4 h-4 mr-2" />
                                Lihat Jadwal Mingguan
                            </Link>
                        </Button>
                    </div>
                </div>

                {schedules.length === 0 ? (
                    <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-16 text-center shadow-inner">
                        <div className="inline-flex items-center justify-center size-20 rounded-full bg-slate-100 mb-6 animate-pulse">
                            <Calendar className="h-10 w-10 text-slate-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-foreground tracking-tight">Tidak Ada Jadwal Hari Ini</h2>
                        <p className="mt-3 text-slate-500 text-lg max-w-sm mx-auto leading-relaxed">
                            Anda tidak memiliki jadwal mengajar pada <span className="font-bold text-slate-700">{dayName}</span>. 
                            Gunakan kalender di atas untuk melihat hari lainnya.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {schedules.map((schedule: any) => (
                            <div key={schedule.id} className="overflow-hidden flex flex-col rounded-3xl border-2 border-slate-200 bg-white shadow-xl shadow-slate-200/50 hover:border-indigo-300 transition-colors">
                                <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-bold text-foreground text-lg">
                                            {schedule.subject.name}
                                        </h3>
                                        <span className="px-3 py-1 flex items-center gap-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                                            <Clock className="w-3 h-3" />
                                            {schedule.start_time.slice(0, 5)} - {schedule.end_time.slice(0, 5)}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6 space-y-4 flex-1">
                                    <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl">
                                        <Users className="w-5 h-5 text-indigo-500" />
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Kelas</p>
                                            <p className="font-medium text-slate-900">{schedule.rombel.tingkat} - {schedule.rombel.name}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-slate-50 border-t border-slate-100 mt-auto flex flex-col gap-2">
                                    <Link href={attendanceShow({ schedule: schedule.id }, { query: { date } }).url} className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700">
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        Isi & Lihat Absensi
                                    </Link>
                                    <Link href={journalShow({ schedule: schedule.id }, { query: { date } }).url} className="w-full inline-flex justify-center items-center px-4 py-2 border-2 border-emerald-200 shadow-sm text-sm font-medium rounded-xl text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors">
                                        <BookOpen className="w-4 h-4 mr-2" />
                                        Isi Jurnal KBM
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
