import { Head, useForm, Link } from '@inertiajs/react';
import { BookOpen, Users, GraduationCap, ChevronLeft, Save, AlertTriangle } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import { index as gradesIndex } from '@/routes/guru/grades';
import { store as gradesStore } from '@/routes/guru/grades';
import type { BreadcrumbItem } from '@/types';

export default function GuruGradesForm({ rombel, subject, siswas, grades, filters, tahunAjaranId }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Input Nilai', href: gradesIndex().url },
        { title: `${subject.name} - ${rombel.tingkat} ${rombel.name}`, href: '#' },
    ];

    const { data, setData, post, processing, errors } = useForm({
        semester: filters.semester,
        type: filters.type,
        tahun_ajaran_id: tahunAjaranId,
        grades: siswas.map((siswa: any) => ({
            siswa_id: siswa.id,
            score: grades[siswa.id]?.score || '',
            notes: grades[siswa.id]?.notes || '',
        })),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(gradesStore({ rombel: rombel.id, subject: subject.id }).url, {
            preserveScroll: true,
        });
    };

    const handleScoreChange = (index: number, score: string) => {
        const newGrades = [...data.grades];
        newGrades[index].score = score;
        setData('grades', newGrades);
    };

    const handleNotesChange = (index: number, notes: string) => {
        const newGrades = [...data.grades];
        newGrades[index].notes = notes;
        setData('grades', newGrades);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Input Nilai ${subject.name} - ${rombel.tingkat} ${rombel.name}`} />

            <div className="space-y-8 md:space-y-10 w-full max-w-5xl mx-auto pb-20">
                <div className="flex items-center gap-3">
                    <Link href={gradesIndex().url} className="flex size-9 shrink-0 items-center justify-center rounded-full border bg-white shadow-sm transition-[background-color] hover:bg-slate-100">
                        <ChevronLeft className="size-4 text-slate-600" />
                    </Link>
                    <PageHeader
                        title={subject.name}
                        description={`Kelas ${rombel.tingkat} - ${rombel.name}`}
                        icon={<GraduationCap className="size-5" />}
                        className="flex-1"
                    />
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6" method="get" action="">
                        <div className="space-y-2">
                            <label htmlFor="semester" className="text-sm font-semibold text-slate-700">Pilih Semester</label>
                            <select 
                                id="semester"
                                name="semester"
                                defaultValue={filters.semester}
                                className="w-full rounded-xl border-slate-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                onChange={(e) => window.location.href = `?semester=${e.target.value}&type=${filters.type}`}
                            >
                                <option value="1">Semester 1 (Ganjil)</option>
                                <option value="2">Semester 2 (Genap)</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="type" className="text-sm font-semibold text-slate-700">Kategori Nilai</label>
                            <select 
                                id="type"
                                name="type"
                                defaultValue={filters.type}
                                className="w-full rounded-xl border-slate-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                onChange={(e) => window.location.href = `?semester=${filters.semester}&type=${e.target.value}`}
                            >
                                <option value="harian">Penilaian Harian (Tugas/UH)</option>
                                <option value="uts">UTS (Tengah Semester)</option>
                                <option value="uas">UAS (Akhir Semester)</option>
                            </select>
                        </div>
                    </form>
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                    <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-8 py-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
                                <Users className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold text-foreground">Daftar Siswa</h2>
                        </div>
                        <div className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest border border-slate-200">
                            {siswas.length} Siswa
                        </div>
                    </div>

                    <form onSubmit={submit}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="text-slate-500 bg-slate-50 font-medium">
                                    <tr>
                                        <th className="px-8 py-4 border-b border-slate-200">Nama Siswa</th>
                                        <th className="px-8 py-4 border-b border-slate-200 w-32">Skor (0-100)</th>
                                        <th className="px-8 py-4 border-b border-slate-200">Catatan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {siswas.map((siswa: any, index: number) => (
                                        <tr key={siswa.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-4">
                                                <div className="font-bold text-foreground">{siswa.user.name}</div>
                                                <div className="text-xs text-slate-400 font-mono tracking-wider">{siswa.nis}</div>
                                            </td>
                                            <td className="px-8 py-4">
                                                <Input 
                                                    type="number" 
                                                    min="0" 
                                                    max="100" 
                                                    step="0.01"
                                                    value={data.grades[index].score}
                                                    onChange={(e) => handleScoreChange(index, e.target.value)}
                                                    className="w-24 text-center font-bold text-indigo-600 rounded-xl border-slate-200 focus:border-indigo-500"
                                                    placeholder="0"
                                                />
                                            </td>
                                            <td className="px-8 py-4">
                                                <Input 
                                                    type="text" 
                                                    value={data.grades[index].notes}
                                                    onChange={(e) => handleNotesChange(index, e.target.value)}
                                                    className="w-full rounded-xl border-slate-200 focus:border-indigo-500"
                                                    placeholder="Catatan..."
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {siswas.length === 0 && (
                            <div className="p-20 text-center">
                                <AlertTriangle className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                                <p className="text-slate-400">Tidak ada siswa terdaftar dalam rombel ini.</p>
                            </div>
                        )}

                        <div className="p-8 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                            <Link href={gradesIndex().url} className="px-6 py-2 border rounded-xl hover:bg-slate-100 transition-colors bg-white font-medium text-slate-600">
                                Batal
                            </Link>
                            <Button 
                                type="submit" 
                                disabled={processing || siswas.length === 0} 
                                className="px-10 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/30 text-white font-bold"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                {processing ? 'Menyimpan...' : 'Simpan Semua Nilai'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
