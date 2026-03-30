import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Users, ChevronLeft, ChevronRight, UserCircle, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { index as rcIndex } from '@/routes/admin/academic/report-cards';
import { show as rcShow } from '@/routes/admin/academic/report-cards';

export default function AdminReportCardStudents({ rombel, students }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Manajemen Rapor', href: rcIndex().url },
        { title: `Siswa - ${rombel.tingkat} ${rombel.name}`, href: '#' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Daftar Siswa Rapor - ${rombel.tingkat} ${rombel.name}`} />

            <div className="space-y-8 md:space-y-10 w-full max-w-5xl mx-auto">
                <div className="flex items-center gap-4">
                    <Link href={rcIndex().url} className="p-2 border rounded-full hover:bg-slate-100 transition-colors bg-white shadow-sm">
                        <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Daftar Siswa</h1>
                        <p className="text-slate-500 text-lg">Manajemen Rapor Kelas {rombel.tingkat} - {rombel.name}</p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                    <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-8 py-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
                                <Users className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">Daftar Siswa</h2>
                        </div>
                        <div className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest border border-slate-200">
                            {students.length} Siswa
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-slate-500 bg-slate-50 font-medium">
                                <tr>
                                    <th className="px-8 py-4 border-b border-slate-200">NIS / Nama</th>
                                    <th className="px-8 py-4 border-b border-slate-200">Status Rapor S1</th>
                                    <th className="px-8 py-4 border-b border-slate-200 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {students.map((student: any) => {
                                    const rc1 = student.report_cards.find((r: any) => r.semester === 1);
                                    return (
                                        <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="size-10 rounded-full bg-slate-100 border flex items-center justify-center text-slate-400">
                                                        <UserCircle className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-800">{student.user.name}</div>
                                                        <div className="text-xs text-slate-400 font-mono tracking-wider">{student.nis}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4">
                                                {rc1 ? (
                                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                                        rc1.status === 'published' 
                                                        ? 'bg-green-100 text-green-700 border border-green-200' 
                                                        : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                                                    }`}>
                                                        {rc1.status === 'published' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                                        {rc1.status}
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-400 italic text-xs">Belum ada data</span>
                                                )}
                                            </td>
                                            <td className="px-8 py-4 text-right">
                                                <Button variant="ghost" className="rounded-xl group" asChild>
                                                    <Link href={rcShow({ rombel: rombel.id, siswa: student.id }).url}>
                                                        Kelola
                                                        <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                    </Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {students.length === 0 && (
                        <div className="p-20 text-center text-slate-400">
                            Tidak ada siswa di rombel ini.
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
