import { Head, useForm, Link, router } from '@inertiajs/react';
import { BookOpen, ChevronLeft, Save, Printer, CalendarDays, ClipboardCheck, Info, BarChart3 } from 'lucide-react';
import type { FormEvent} from 'react';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { update as gradeUpdate } from '@/routes/admin/academic/grades';
import { students as rcStudents } from '@/routes/admin/academic/report-cards';
import { update as rcUpdate } from '@/routes/admin/academic/report-cards';
import { print as rcPrint } from '@/routes/admin/academic/report-cards';
import type { BreadcrumbItem } from '@/types';

type EditableGrade = {
    id: number;
    subject_id: number;
    type: 'harian' | 'uts' | 'uas';
    score: number;
    subject_name: string;
};

export default function AdminReportCardShow({ rombel, siswa, gradeSummaries, editableGrades, attendanceRecap, reportCard, filters, selectedSemester, overallAverage }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Manajemen Rapor', href: '#' },
        { title: `Detail Rapor - ${siswa.user.name}`, href: '#' },
    ];

    const { data, setData, patch, processing } = useForm({
        rombel_id: rombel.id,
        tahun_ajaran_id: rombel.tahun_ajaran_id,
        semester: filters.semester,
        catatan_wali_kelas: reportCard?.catatan_wali_kelas || '',
        status: reportCard?.status || 'draft',
        is_locked: reportCard?.is_locked || false,
    });

    // Inline grade editing state
    const grades = editableGrades as EditableGrade[];
    const [editingGradeId, setEditingGradeId] = useState<number | null>(null);
    const [draftScore, setDraftScore] = useState<string>('');
    const [savingGradeId, setSavingGradeId] = useState<number | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (editingGradeId !== null) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [editingGradeId]);

    const startEdit = (grade: EditableGrade) => {
        setEditingGradeId(grade.id);
        setDraftScore(String(grade.score));
    };

    const cancelEdit = () => {
        setEditingGradeId(null);
        setDraftScore('');
    };

    const saveGrade = (gradeId: number) => {
        const parsed = parseFloat(draftScore);

        if (Number.isNaN(parsed) || parsed < 0 || parsed > 100) {
            return;
        }

        setSavingGradeId(gradeId);
        router.patch(
            gradeUpdate({ grade: gradeId }).url,
            { score: parsed },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => {
                    setSavingGradeId(null);
                    setEditingGradeId(null);
                    setDraftScore('');
                },
            },
        );
    };

    const scoreFor = (subjectId: number, type: 'harian' | 'uts' | 'uas'): EditableGrade | undefined =>
        grades.find(g => g.subject_id === subjectId && g.type === type);

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        patch(rcUpdate({ siswa: siswa.id }).url, {
            preserveScroll: true,
        });
    };

    const renderGradeCell = (subjectId: number, type: 'harian' | 'uts' | 'uas') => {
        const grade = scoreFor(subjectId, type);

        if (!grade) {
            return <span className="text-slate-300">-</span>;
        }

        if (editingGradeId === grade.id) {
            return (
                <Input
                    ref={inputRef}
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={draftScore}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraftScore(e.target.value)}
                    onBlur={() => saveGrade(grade.id)}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            saveGrade(grade.id);
                        }

                        if (e.key === 'Escape') {
                            e.preventDefault();
                            cancelEdit();
                        }
                    }}
                    disabled={savingGradeId === grade.id}
                    className="h-8 w-20 rounded-lg border-indigo-300 text-center font-bold focus:border-indigo-500 focus:ring-indigo-200"
                />
            );
        }

        return (
            <button
                type="button"
                onClick={() => startEdit(grade)}
                disabled={savingGradeId !== null || data.is_locked}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                title={data.is_locked ? 'Rapor dikunci, unlock untuk edit' : 'Klik untuk edit nilai'}
            >
                {savingGradeId === grade.id ? (
                    <span className="text-xs italic text-slate-400">...</span>
                ) : (
                    <>
                        {grade.score.toFixed(2).replace(/\.00$/, '')}
                        <PencilIcon />
                    </>
                )}
            </button>
        );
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
                            <h1 className="text-3xl font-bold text-foreground">{siswa.user.name}</h1>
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
                                    <h2 className="text-lg font-bold text-foreground">Daftar Mata Pelajaran & Nilai</h2>
                                </div>
                                <div className="flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                                    <Info className="w-3.5 h-3.5" />
                                    Klik nilai untuk edit (admin override)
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
                                        {gradeSummaries.map((summary: any) => (
                                            <tr key={summary.subject_id} className="hover:bg-slate-50/50">
                                                <td className="px-8 py-4 text-foreground">{summary.subject_name}</td>
                                                <td className="px-4 py-4 text-slate-600">{renderGradeCell(summary.subject_id, 'harian')}</td>
                                                <td className="px-4 py-4 text-slate-600">{renderGradeCell(summary.subject_id, 'uts')}</td>
                                                <td className="px-4 py-4 text-slate-600">{renderGradeCell(summary.subject_id, 'uas')}</td>
                                                <td className="px-8 py-4 text-right font-bold text-indigo-600">{summary.final_score.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                        {gradeSummaries.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-8 py-10 text-center text-slate-400">
                                                    Belum ada nilai. Guru perlu input nilai terlebih dahulu via menu Grades.
                                                </td>
                                            </tr>
                                        )}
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
                                    <h2 className="text-lg font-bold text-foreground">Rekapitulasi Kehadiran</h2>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 divide-x divide-slate-100">
                                <div className="p-6 text-center">
                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">Sakit</div>
                                    <div className="text-2xl font-bold text-red-500">{attendanceRecap.sakit || 0}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">Izin</div>
                                    <div className="text-2xl font-bold text-yellow-500">{attendanceRecap.izin || 0}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">Alfa</div>
                                    <div className="text-2xl font-bold text-foreground">{attendanceRecap.alpa || 0}</div>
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
                                <div>
                                    <h2 className="text-lg font-bold text-foreground">Status & Catatan</h2>
                                    <p className="text-xs text-slate-500">
                                        {selectedSemester
                                            ? `${selectedSemester.name} · ${new Date(selectedSemester.start_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} s/d ${new Date(selectedSemester.end_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`
                                            : 'Periode semester belum dikonfigurasi.'}
                                    </p>
                                </div>
                            </div>
                            <form onSubmit={submit} className="p-8 space-y-6">
                                <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                                    <div className="flex items-center gap-3 text-indigo-700">
                                        <BarChart3 className="h-5 w-5" />
                                        <div>
                                            <div className="text-xs font-semibold uppercase tracking-widest">Nilai Akhir Rata-rata</div>
                                            <div className="text-2xl font-black">{overallAverage !== null && overallAverage !== undefined ? overallAverage.toFixed(2) : '0.00'}</div>
                                        </div>
                                    </div>
                                </div>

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

                        <Button asChild variant="outline" className="w-full py-6 rounded-3xl border-2 border-slate-200 font-bold text-slate-600 hover:bg-slate-50 shadow-lg shadow-slate-200/50 overflow-hidden relative group">
                            <a href={rcPrint({ rombel: rombel.id, siswa: siswa.id }).url} target="_blank" rel="noopener">
                                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <Printer className="w-5 h-5 mr-3" />
                                Cetak Rapor
                            </a>
                        </Button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

function PencilIcon() {
    return (
        <svg className="w-3 h-3 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
    );
}
