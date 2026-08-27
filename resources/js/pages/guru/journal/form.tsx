import { Head, useForm, Link } from '@inertiajs/react';
import { BookOpen, Save, ArrowLeft, AlertTriangle, Image as ImageIcon, X, Plus } from 'lucide-react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import { index as jadwalIndex } from '@/routes/guru/jadwal';
import { store as journalStore } from '@/routes/guru/jadwal/journal';
import type { BreadcrumbItem } from '@/types';

interface Journal {
    id: number;
    topic: string;
    description: string | null;
    is_inval: boolean;
    media_urls?: { id: number, url: string, name: string }[];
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
        photos: [] as File[],
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setData('photos', [...data.photos, ...newFiles]);
        }
    };

    const removeFile = (index: number) => {
        const newFiles = [...data.photos];
        newFiles.splice(index, 1);
        setData('photos', newFiles);
    };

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
                <div className="flex items-center gap-3">
                    <Link href={jadwalIndex({ query: { date } }).url} className="flex size-9 shrink-0 items-center justify-center rounded-full border bg-white shadow-sm transition-[background-color] hover:bg-slate-100">
                        <ArrowLeft className="size-4 text-slate-600" />
                    </Link>
                    <PageHeader
                        title="Jurnal KBM"
                        description={`${schedule.subject.name} • Kelas ${schedule.rombel.tingkat} - ${schedule.rombel.name} • ${date}`}
                        icon={<BookOpen className="size-5" />}
                        className="flex-1"
                    />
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
                            <h2 className="text-lg font-bold text-foreground">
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
                                Deskripsi Kegiatan <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="description"
                                rows={5}
                                required
                                placeholder="Tuliskan ringkasan kegiatan belajar mengajar yang telah dilakukan..."
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full rounded-2xl border-slate-200 bg-slate-50/50 p-4 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm transition-all hover:bg-white"
                            />
                            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-3">
                                Foto Bukti Pengajaran
                            </label>
                            
                            {/* Existing Media */}
                            {journal?.media_urls && journal.media_urls.length > 0 && (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                    {journal.media_urls.map((media) => (
                                        <div key={media.id} className="group relative aspect-square rounded-2xl overflow-hidden border-2 border-slate-100 shadow-sm bg-slate-50">
                                            <img src={media.url} alt={media.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <ImageIcon className="text-white w-5 h-5" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Upload Preview */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                {data.photos.map((file, idx) => (
                                    <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border-2 border-emerald-200 shadow-md group">
                                        <img 
                                            src={URL.createObjectURL(file)} 
                                            alt="preview" 
                                            className="h-full w-full object-cover" 
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeFile(idx)}
                                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors transform hover:scale-110"
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                        <div className="absolute inset-x-0 bottom-0 bg-black/60 p-1.5 text-[8px] text-white truncate text-center">
                                            {file.name}
                                        </div>
                                    </div>
                                ))}
                                
                                <label className="flex flex-col items-center justify-center aspect-square rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 transition-all cursor-pointer group shadow-inner">
                                    <input 
                                        type="file" 
                                        multiple 
                                        accept="image/*" 
                                        onChange={handleFileChange} 
                                        className="hidden" 
                                    />
                                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 mb-2 group-hover:scale-110 transition-transform">
                                        <Plus className="w-6 h-6 text-slate-400 group-hover:text-emerald-500" />
                                    </div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-emerald-600">Tambah Foto</span>
                                </label>
                            </div>
                            <p className="text-xs text-slate-400 italic">Format: JPG, PNG. Maksimal 2MB per foto.</p>
                            {errors.photos && <p className="mt-2 text-sm text-red-600">{errors.photos}</p>}
                        </div>

                        <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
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
