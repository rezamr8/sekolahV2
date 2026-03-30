import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { BookOpen, Users, GraduationCap, ChevronLeft, Save, AlertTriangle, Printer, CalendarDays, ClipboardCheck, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { students as rcStudents } from '@/routes/admin/academic/report-cards';
import { update as rcUpdate } from '@/routes/admin/academic/report-cards';
import { FormEvent } from 'react';

export default function AdminReportCardShow({ rombel, siswa, grades, subjects, attendanceRecap, reportCard, filters }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Manajemen Rapor', href: '#' },
        { title: `Detail Rapor - ${siswa.user.name}`, href: '#' },
    ];

    const { data, setData, patch, processing, errors } = useForm({
        rombel_id: rombel.id,
        tahun_ajaran_id: rombel.tahun_ajaran_id,
        semester: filters.semester,
        catatan_wali_kelas: reportCard?.catatan_wali_kelas || '',
        status: reportCard?.status || 'draft',
        is_locked: reportCard?.is_locked || false,
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        patch(rcUpdate({ siswa: siswa.id }).url, {
            preserveScroll: true,
        });
    };

    const calculateAverage = (subjectGrades: any[]) => {
        if (!subjectGrades || subjectGrades.length === 0) return 0;
        const sum = subjectGrades.reduce((acc: number, grade: any) => acc + parseFloat(grade.score), 0);
        return (sum / subjectGrades.length).toFixed(2);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Rapor ${siswa.user.name} - ${rombel.tingkat} ${rombel.name}`} />

            <div className="space-y-8 md:space-y-10 w-full max-w-5xl mx-auto pb-20">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={rcStudents({ rombel: rombel.id }).url} className="p-2 border rounded-full hover:bg-slate-100 transition-colors bg-white shadow-sm">
                            <ChevronLeft className="w-5 h-5 text-slate-600" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800">{siswa.user.name}</h1>
                            <p className="text-slate-500 text-lg">Manajemen Rapor Semester {filters.semester}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="col-span-2 space-y-6">
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                            <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-white px-8 py-5 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
                                        <BookOpen className="w-5 h-5" />
                                    </div>
                                    <h2 className="text-lg font-bold text-slate-800">Daftar Mata Pelajaran & Nilai</h2>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="text-slate-500 bg-slate-50 font-medium">
                                        <tr>
                                            <th className="px-8 py-4 border-b border-slate-200">Mata Pelajaran</th>
                                            <th className="px-4 py-4 border-b border-slate-200">Harian</th>
                                            <th className="px-4 py-4 border-b border-slate-200">UTS</th>
                                            <th className="px-4 py-4 border-b border-slate-200">UAS</th>
                                            <th className="px-8 py-4 border-b border-slate-200 text-right">Rerata</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 font-medium">
                                        {subjects.map((subject: any) => {
                                            const subjectGrades = grades[subject.id] || [];
                                            const harian = subjectGrades.filter((g: any) => g.type === 'harian')[0];
                                            const uts = subjectGrades.filter((g: any) => g.type === 'uts')[0];
                                            const uas = subjectGrades.filter((g: any) => g.type === 'uas')[0];
                                            return (
                                                <tr key={subject.id} className="hover:bg-slate-50/50">
                                                    <td className="px-8 py-4 text-slate-800">{subject.name}</td>
                                                    <td className="px-4 py-4 text-slate-600">{harian?.score || '-'}</td>
                                                    <td className="px-4 py-4 text-slate-600">{uts?.score || '-'}</td>
                                                    <td className="px-4 py-4 text-slate-600">{uas?.score || '-'}</td>
                                                    <td className="px-8 py-4 text-right font-bold text-indigo-600">{calculateAverage(subjectGrades)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                            <div className="border-b border-slate-100 bg-gradient-to-r from-red-50 to-white px-8 py-5 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-red-100 rounded-xl text-red-600">
                                        <CalendarDays className="w-5 h-5" />
                                    </div>
                                    <h2 className="text-lg font-bold text-slate-800">Rekapitulasi Kehadiran</h2>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 divide-x divide-slate-100">
                                <div className="p-6 text-center">
                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">Sakit</div>
                                    <div className="text-2xl font-bold text-red-500">{attendanceRecap['sakit'] || 0}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">Izin</div>
                                    <div className="text-2xl font-bold text-yellow-500">{attendanceRecap['izin'] || 0}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">Alfa</div>
                                    <div className="text-2xl font-bold text-slate-800">{attendanceRecap['alfa'] || 0}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                            <div className="border-b border-slate-100 bg-slate-50 px-8 py-5 flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-xl text-slate-600">
                                    <ClipboardCheck className="w-5 h-5" />
                                </div>
                                <h2 className="text-lg font-bold text-slate-800">Status & Catatan</h2>
                            </div>
                            <form onSubmit={submit} className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="catatan" className="text-sm font-semibold text-slate-700">Catatan Wali Kelas</label>
                                    <Textarea 
                                        id="catatan"
                                        placeholder="Berikan catatan singkat tentang perkembangan siswa ini..."
                                        value={data.catatan_wali_kelas}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData('catatan_wali_kelas', e.target.value)}
                                        className="rounded-2xl border-slate-200 focus:border-indigo-500 min-h-[120px]"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Status Portofolio</label>
                                    <select 
                                        value={data.status}
                                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setData('status', e.target.value)}
                                        className="w-full rounded-2xl border-slate-200 focus:border-indigo-500 font-bold"
                                    >
                                        <option value="draft">📁 Draft</option>
                                        <option value="published">🚀 Published (Siswa Bisa Lihat)</option>
                                    </select>
                                    <p className="text-[10px] text-slate-400 italic mt-1 font-medium">
                                        <Info className="w-3 h-3 inline-block -mt-1 mr-1" />
                                        Published akan membuat rapor siswa muncul di portal mereka.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-100 group">
                                    <input 
                                        type="checkbox"
                                        id="is_locked"
                                        checked={data.is_locked}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setData('is_locked', e.target.checked)}
                                        className="size-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <label htmlFor="is_locked" className="text-sm font-bold text-slate-700 cursor-pointer select-none">
                                        🔒 Kunci Rapor (Final)
                                    </label>
                                </div>

                                <Button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="w-full py-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/30 text-white font-bold text-lg"
                                >
                                    <Save className="w-5 h-5 mr-3" />
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </Button>
                            </form>
                        </div>

                        <Button variant="outline" className="w-full py-6 rounded-3xl border-2 border-slate-200 font-bold text-slate-600 hover:bg-slate-50 shadow-lg shadow-slate-200/50 overflow-hidden relative group">
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <Printer className="w-5 h-5 mr-3" />
                            Cetak Rapor (PDF)
                        </Button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
