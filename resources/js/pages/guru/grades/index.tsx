import { Head, Link } from '@inertiajs/react';
import { BookOpen, Users, GraduationCap, ChevronRight } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { index as gradesIndex } from '@/routes/guru/grades';
import { show as gradesShow } from '@/routes/guru/grades';
import type { BreadcrumbItem } from '@/types';

export default function GuruGradesIndex({ schedules }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Input Nilai',
            href: gradesIndex().url,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pilih Kelas & Mapel - Input Nilai" />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Manajemen Nilai
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Silakan pilih kelas dan mata pelajaran untuk menginput nilai.
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30">
                                <GraduationCap className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {schedules.map((schedule: any) => (
                        <Link 
                            key={`${schedule.rombel_id}-${schedule.subject_id}`}
                            href={gradesShow({ rombel: schedule.rombel_id, subject: schedule.subject_id }).url}
                            className="group relative overflow-hidden flex flex-col rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 hover:border-indigo-400 hover:shadow-indigo-500/10 transition-all duration-300"
                        >
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 blur-2xl group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-colors" />
                            
                            <div className="relative space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                        <BookOpen className="w-6 h-6" />
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transform group-hover:translate-x-1 transition-all" />
                                </div>

                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold text-foreground group-hover:text-indigo-600 transition-colors">
                                        {schedule.subject.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                        <Users className="w-4 h-4" />
                                        <span>Kelas {schedule.rombel.tingkat} - {schedule.rombel.name}</span>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-slate-400">
                                    <span>Input Nilai</span>
                                    <span className="text-indigo-500 group-hover:underline">Buka</span>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {schedules.length === 0 && (
                        <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-12 text-center">
                            <GraduationCap className="mx-auto h-16 w-16 text-slate-300 mb-4" />
                            <h2 className="text-xl font-bold text-slate-500">Belum Ada Jadwal</h2>
                            <p className="mt-2 text-slate-400 text-sm">Anda belum memiliki jadwal mengajar yang terdaftar.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
