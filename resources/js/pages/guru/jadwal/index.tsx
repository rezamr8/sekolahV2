import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Calendar, Clock, Users, CheckCircle, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { index as jadwalIndex } from '@/routes/guru/jadwal';
import { show as attendanceShow } from '@/routes/guru/jadwal/attendance';
import { show as journalShow } from '@/routes/guru/jadwal/journal';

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
                                    Hari ini: <strong className="font-bold text-slate-800">{dayName}, {date}</strong>
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                <Calendar className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
                    <form className="flex items-center gap-4" method="get" action={jadwalIndex().url}>
                        <div className="flex items-center gap-2">
                            <label htmlFor="date" className="text-sm font-medium text-slate-700">Pilih Tanggal</label>
                            <input 
                                type="date" 
                                id="date"
                                name="date" 
                                defaultValue={date}
                                className="rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                        </div>
                        <Button type="submit" variant="secondary">Ubah Tanggal</Button>
                    </form>
                </div>

                {schedules.length === 0 ? (
                    <div className="rounded-3xl border-2 border-slate-200 bg-slate-50 p-10 text-center shadow-lg shadow-slate-200/50">
                        <Calendar className="mx-auto h-16 w-16 text-slate-400 mb-4" />
                        <h2 className="text-2xl font-bold text-slate-600">Tidak Ada Jadwal</h2>
                        <p className="mt-2 text-slate-500">Anda tidak memiliki jadwal mengajar pada hari {dayName}.</p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {schedules.map((schedule: any) => (
                            <div key={schedule.id} className="overflow-hidden flex flex-col rounded-3xl border-2 border-slate-200 bg-white shadow-xl shadow-slate-200/50 hover:border-indigo-300 transition-colors">
                                <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-bold text-slate-800 text-lg">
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
