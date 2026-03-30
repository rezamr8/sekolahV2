import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { FileText, School, ChevronRight, GraduationCap } from 'lucide-react';
import { index as rcIndex } from '@/routes/admin/academic/report-cards';
import { students as rcStudents } from '@/routes/admin/academic/report-cards';

export default function AdminReportCardIndex({ rombels }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Akademik', href: '#' },
        { title: 'Manajemen Rapor', href: rcIndex().url },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pilih Rombel - Manajemen Rapor" />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Manajemen Rapor
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Pilih rombel untuk mengelola laporan hasil belajar siswa.
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                <FileText className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rombels.map((rombel: any) => (
                        <Link 
                            key={rombel.id}
                            href={rcStudents({ rombel: rombel.id }).url}
                            className="group relative overflow-hidden flex flex-col rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 hover:border-blue-400 hover:shadow-blue-500/10 transition-all duration-300"
                        >
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-gradient-to-br from-blue-500/10 to-indigo-500/10 blur-2xl group-hover:from-blue-500/20 group-hover:to-indigo-500/20 transition-colors" />
                            
                            <div className="relative space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <School className="w-6 h-6" />
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all" />
                                </div>

                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                                        {rombel.tingkat} - {rombel.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                        <GraduationCap className="w-4 h-4" />
                                        <span>Wali Kelas: {rombel.guru.user.name}</span>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-slate-400">
                                    <span>Tahun Ajaran: {rombel.tahun_ajaran.name}</span>
                                    <span className="text-blue-500 group-hover:underline">Buka</span>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {rombels.length === 0 && (
                        <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-12 text-center">
                            <FileText className="mx-auto h-16 w-16 text-slate-300 mb-4" />
                            <h2 className="text-xl font-bold text-slate-500">Belum Ada Rombel</h2>
                            <p className="mt-2 text-slate-400 text-sm">Anda tidak terdaftar sebagai Wali Kelas atau data Rombel belum tersedia.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
