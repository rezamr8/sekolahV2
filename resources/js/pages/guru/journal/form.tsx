import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { BookOpen, Save, ArrowLeft, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { index as jadwalIndex } from '@/routes/guru/jadwal';
import { store as journalStore } from '@/routes/guru/jadwal/journal';
import { FormEvent } from 'react';

interface Journal {
    id: number;
    topic: string;
    description: string | null;
    is_inval: boolean;
}

interface PageProps {
    schedule: any;
    date: string;
    journal: Journal | null;
    isInval: boolean;
}

export default function JournalForm({ schedule, date, journal, isInval }: PageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Jadwal Harian', href: jadwalIndex().url },
        { title: 'Jurnal KBM', href: '#' },
    ];

    const { data, setData, post, processing, errors } = useForm({
        date: date,
        topic: journal?.topic || '',
        description: journal?.description || '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(journalStore({ schedule: schedule.id }).url, {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Jurnal KBM - ${schedule.subject.name}`} />

            <div className="space-y-6 md:space-y-8 w-full max-w-3xl mx-auto pb-20">
                <div className="flex items-center gap-4">
                    <Link href={jadwalIndex({ query: { date } }).url} className="p-2 border rounded-full hover:bg-slate-100 transition-colors bg-white shadow-sm">
                        <ArrowLeft className="w-5 h-5 text-slate-600" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Jurnal KBM</h1>
                        <p className="text-slate-500 text-lg">
                            {schedule.subject.name} • Kelas {schedule.rombel.tingkat} - {schedule.rombel.name} • {date}
                        </p>
                    </div>
                </div>

                {isInval && (
                    <div className="flex items-center gap-3 p-4 rounded-2xl border-2 border-amber-200 bg-amber-50 text-amber-800">
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">Anda mengisi jurnal ini sebagai <strong>Guru Inval</strong> (pengganti). Catatan ini akan ditandai secara otomatis.</p>
                    </div>
                )}

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-white px-6 py-5 flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 rounded-xl">
                            <BookOpen className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                {journal ? 'Edit Jurnal' : 'Buat Jurnal Baru'}
                            </h2>
                            <p className="text-sm text-slate-500">Catat topik dan deskripsi materi yang telah disampaikan.</p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="p-6 space-y-6">
                        <div>
                            <label htmlFor="topic" className="block text-sm font-semibold text-slate-700 mb-2">
                                Topik / Pokok Bahasan <span className="text-red-500">*</span>
                            </label>
                            <Input
                                id="topic"
                                type="text"
                                placeholder="Contoh: Persamaan Linear Dua Variabel"
                                value={data.topic}
                                onChange={(e) => setData('topic', e.target.value)}
                                className="w-full"
                            />
                            {errors.topic && <p className="mt-1 text-sm text-red-600">{errors.topic}</p>}
                        </div>

                        <div>
                            <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-2">
                                Deskripsi Kegiatan
                            </label>
                            <textarea
                                id="description"
                                rows={5}
                                placeholder="Tuliskan ringkasan kegiatan belajar mengajar yang telah dilakukan..."
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            />
                            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                            <Button type="submit" disabled={processing} className="px-8 bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/20">
                                <Save className="w-4 h-4 mr-2" />
                                {processing ? 'Menyimpan...' : 'Simpan Jurnal'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
