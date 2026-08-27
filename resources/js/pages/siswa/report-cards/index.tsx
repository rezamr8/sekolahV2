import { Head, Link } from '@inertiajs/react';
import { BookOpen, CalendarDays, ClipboardCheck, School, FileText, Clock, CheckCircle, BarChart3 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

export default function SiswaReportCardIndex({ reportCard, gradeSummaries, attendanceRecap, filters, selectedSemester, overallAverage }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Laporan Belajar', href: '/siswa/report-cards' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rapor Saya - Laporan Belajar" />

            <div className="space-y-8 md:space-y-10 w-full max-w-5xl mx-auto pb-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-black text-foreground tracking-tight">Rapor Saya</h1>
                        <p className="text-slate-500 text-lg font-medium">Laporan Hasil Belajar (LHB) per semester.</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-xl shadow-slate-200/50 flex flex-wrap items-center gap-4">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest mr-2">Semester</span>
                    {[1, 2].map((s) => (
                        <Link 
                            key={s}
                            href={`?semester=${s}`}
                            className={`px-8 py-2 rounded-2xl font-bold transition-all ${
                                filters.semester === s 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            Semester {s}
                        </Link>
                    ))}
                </div>

                {!reportCard ? (
                    <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-24 text-center">
                        <div className="size-20 bg-white shadow-xl shadow-slate-200/50 rounded-2xl border flex items-center justify-center mx-auto mb-6">
                            <Clock className="w-10 h-10 text-slate-300 animate-pulse" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-400">Rapor Belum Tersedia</h2>
                        <p className="mt-2 text-slate-400 max-w-sm mx-auto">Sekolah atau Wali Kelas belum memublikasikan nilai rapor untuk semester ini.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-8">
                            <div className="overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-2xl shadow-indigo-500/5">
                                <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-white">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-600/20">
                                            <BookOpen className="w-6 h-6" />
                                        </div>
                                        <h2 className="text-xl font-bold text-foreground tracking-tight">Nilai Akademik</h2>
                                    </div>
                                    <div className="size-10 flex items-center justify-center rounded-xl bg-green-50 text-green-600 border border-green-100">
                                        <CheckCircle className="w-5 h-5" />
                                    </div>
                                </div>

                                <div className="p-0">
                                    <table className="w-full text-left">
                                        <thead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 bg-slate-50/50">
                                            <tr>
                                                <th className="px-8 py-4">Mata Pelajaran</th>
                                                <th className="px-8 py-4 text-center">Score Akhir</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {gradeSummaries.map((summary: any) => (
                                                <tr key={summary.subject_id} className="hover:bg-slate-50/50 transition-colors group">
                                                    <td className="px-8 py-6">
                                                        <div className="font-bold text-foreground text-lg group-hover:text-indigo-600 transition-colors">
                                                            {summary.subject_name}
                                                        </div>
                                                        <div className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">
                                                            Pencapaian Kompetensi
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-6 text-center">
                                                        <div className="inline-block px-5 py-2 rounded-2xl bg-indigo-50 text-indigo-700 font-black text-xl border border-indigo-100/50">
                                                            {summary.final_score.toFixed(2)}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="overflow-hidden rounded-3xl border-2 border-slate-100 bg-indigo-600 shadow-2xl shadow-indigo-600/20 text-white">
                                <div className="p-8 space-y-6">
                                    <div className="flex items-center gap-3 opacity-80">
                                        <School className="w-5 h-5" />
                                        <span className="text-xs font-black uppercase tracking-widest">Informasi Rapor</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-3xl font-black">{reportCard.rombel.tingkat} - {reportCard.rombel.name}</div>
                                        <div className="text-indigo-100 font-bold opacity-80">{reportCard.tahun_ajaran.name}</div>
                                        {selectedSemester && <div className="text-sm text-indigo-100/80">{selectedSemester.name}</div>}
                                    </div>
                                    <div className="pt-6 border-t border-white/20 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="size-2 bg-green-400 rounded-full animate-pulse" />
                                            <span className="text-xs font-bold uppercase tracking-wide">Status: Published</span>
                                        </div>
                                        <FileText className="w-5 h-5 opacity-40" />
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-xl shadow-slate-200/50">
                                <div className="p-8 border-b border-slate-50 flex items-center gap-4">
                                    <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600">
                                        <BarChart3 className="w-5 h-5" />
                                    </div>
                                    <h2 className="text-lg font-bold text-foreground tracking-tight">Rata-rata Semester</h2>
                                </div>
                                <div className="p-8">
                                    <div className="text-4xl font-black text-emerald-600">{overallAverage !== null && overallAverage !== undefined ? overallAverage.toFixed(2) : '0.00'}</div>
                                    <p className="mt-2 text-sm text-slate-500">Dihitung dari bobot penilaian semester aktif.</p>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-xl shadow-slate-200/50">
                                <div className="p-8 border-b border-slate-50 flex items-center gap-4">
                                    <div className="p-2 bg-blue-100 rounded-xl text-blue-600">
                                        <CalendarDays className="w-5 h-5" />
                                    </div>
                                    <h2 className="text-lg font-bold text-foreground tracking-tight">Rekap Absensi</h2>
                                </div>
                                <div className="p-8 grid grid-cols-3 gap-4 text-center">
                                    <div className="space-y-1">
                                        <div className="text-2xl font-black text-blue-600">{attendanceRecap.sakit || 0}</div>
                                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sakit</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-2xl font-black text-yellow-500">{attendanceRecap.izin || 0}</div>
                                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Izin</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-2xl font-black text-red-500">{attendanceRecap.alpa || 0}</div>
                                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Alfa</div>
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-xl shadow-slate-200/50">
                                <div className="p-8 border-b border-slate-50 flex items-center gap-4">
                                    <div className="p-2 bg-purple-100 rounded-xl text-purple-600">
                                        <ClipboardCheck className="w-5 h-5" />
                                    </div>
                                    <h2 className="text-lg font-bold text-foreground tracking-tight">Pesan Wali Kelas</h2>
                                </div>
                                <div className="p-8 italic text-slate-600 leading-relaxed font-medium">
                                    "{reportCard.catatan_wali_kelas || 'Tetap semangat dalam belajar dan tingkatkan terus prestasimu!'}"
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
