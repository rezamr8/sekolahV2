import { Head, useForm } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Calendar, Save, CheckCircle, ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import { index as jadwalIndex } from '@/routes/guru/jadwal';
import { store as attendanceStore } from '@/routes/guru/jadwal/attendance';
import type { BreadcrumbItem } from '@/types';

interface Student {
    id: number;
    nis: string;
    name: string;
    status: 'hadir' | 'izin' | 'sakit' | 'alpa' | 'terlambat';
    notes: string;
}

interface PageProps {
    schedule: any;
    date: string;
    students: Student[];
}

export default function AttendanceForm({ schedule, date, students }: PageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Jadwal Harian', href: jadwalIndex().url },
        { title: 'Isi Absensi', href: '#' },
    ];

    const { data, setData, post, processing, errors } = useForm({
        date: date,
        students: students,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(attendanceStore({ schedule: schedule.id }).url, {
            preserveScroll: true,
        });
    };

    const handleStatusChange = (index: number, status: Student['status']) => {
        const newStudents = [...data.students];
        newStudents[index].status = status;
        setData('students', newStudents);
    };

    const handleNotesChange = (index: number, notes: string) => {
        const newStudents = [...data.students];
        newStudents[index].notes = notes;
        setData('students', newStudents);
    };

    const setAllStatus = (status: Student['status']) => {
        setData('students', data.students.map(s => ({ ...s, status })));
    };

    const statusOptions: { value: Student['status']; label: string; color: string }[] = [
        { value: 'hadir', label: 'Hadir', color: 'bg-green-100 text-green-800 border-green-200' },
        { value: 'izin', label: 'Izin', color: 'bg-blue-100 text-blue-800 border-blue-200' },
        { value: 'sakit', label: 'Sakit', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
        { value: 'alpa', label: 'Alpa', color: 'bg-red-100 text-red-800 border-red-200' },
        { value: 'terlambat', label: 'Terlambat', color: 'bg-orange-100 text-orange-800 border-orange-200' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Absensi ${schedule.subject.name}`} />

            <div className="space-y-6 md:space-y-8 w-full max-w-5xl mx-auto pb-20">
                <div className="flex items-center gap-3">
                    <Link href={jadwalIndex({ query: { date } }).url} className="flex size-9 shrink-0 items-center justify-center rounded-full border bg-white shadow-sm transition-[background-color] hover:bg-slate-100">
                        <ArrowLeft className="size-4 text-slate-600" />
                    </Link>
                    <PageHeader
                        title={`Absensi: ${schedule.subject.name}`}
                        description={`Kelas ${schedule.rombel.tingkat} - ${schedule.rombel.name} • Tanggal: ${date}`}
                        icon={<Calendar className="size-5" />}
                        className="flex-1"
                    />
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid">
                    <form onSubmit={submit}>
                        <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
                            <div>
                                <h2 className="text-lg font-bold text-foreground">Daftar Siswa</h2>
                                <p className="text-sm text-slate-500">Total {students.length} siswa dalam rombongan belajar ini.</p>
                            </div>
                            <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1">
                                <button type="button" onClick={() => setAllStatus('hadir')} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-green-50 text-green-700 transition-colors">Set Semua Hadir</button>
                                <button type="button" onClick={() => setAllStatus('izin')} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-blue-50 text-blue-700 transition-colors">Set Semua Izin</button>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="text-slate-500 bg-slate-50 font-medium">
                                    <tr>
                                        <th className="px-6 py-4 border-b border-slate-200">#</th>
                                        <th className="px-6 py-4 border-b border-slate-200">NIS & Nama</th>
                                        <th className="px-6 py-4 border-b border-slate-200 text-center">Status Kehadiran</th>
                                        <th className="px-6 py-4 border-b border-slate-200">Catatan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {data.students.map((student, index) => (
                                        <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4 font-mono text-slate-400">{index + 1}</td>
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-slate-900">{student.name}</div>
                                                <div className="text-xs text-slate-500 font-mono">{student.nis}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    {statusOptions.map(opt => {
                                                        const isSelected = student.status === opt.value;

                                                        return (
                                                            <button
                                                                key={opt.value}
                                                                type="button"
                                                                onClick={() => handleStatusChange(index, opt.value)}
                                                                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all ${
                                                                    isSelected 
                                                                    ? opt.color + ' ring-2 ring-offset-1 ring-' + opt.color.split('-')[1] + '-400 shadow-sm'
                                                                    : 'bg-white text-slate-500 hover:bg-slate-50 border-slate-200 hover:border-slate-300'
                                                                }`}
                                                            >
                                                                {opt.label}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <Input 
                                                    type="text" 
                                                    placeholder="Opsional..." 
                                                    value={student.notes || ''}
                                                    onChange={(e) => handleNotesChange(index, e.target.value)}
                                                    className="w-full min-w-[150px] shadow-none h-9 text-sm"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                    {data.students.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                                                Belum ada data siswa di rombongan belajar ini.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-b-3xl">
                            <Button type="button" variant="outline" className="px-6">Batal</Button>
                            <Button type="submit" disabled={processing} className="px-8 bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20">
                                <Save className="w-4 h-4 mr-2" />
                                {processing ? 'Menyimpan...' : 'Simpan Absensi'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
