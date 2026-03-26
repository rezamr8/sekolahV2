import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { BookOpen, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { index as jurnalIndex } from '@/routes/admin/academic/jurnal';

interface Journal {
    id: number;
    date: string;
    topic: string;
    description: string | null;
    is_inval: boolean;
    schedule: {
        id: number;
        subject: { name: string };
        rombel: { name: string; tingkat: number };
    };
    guru: {
        id: number;
        user: { name: string };
    };
}

interface PaginatedData {
    data: Journal[];
    links: any[];
    current_page: number;
    last_page: number;
}

interface PageProps {
    journals: PaginatedData;
    filters: Record<string, string>;
}

export default function AdminJurnalIndex({ journals, filters }: PageProps) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Akademik', href: '#' },
        { title: 'Jurnal KBM', href: jurnalIndex().url },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Jurnal KBM" />

            <div className="space-y-6 md:space-y-8 w-full max-w-7xl mx-auto">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                                    Jurnal KBM
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Laporan kegiatan seluruh guru
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30">
                                <BookOpen className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-end gap-4">
                    <form method="get" action={jurnalIndex().url} className="flex flex-wrap items-end gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Dari Tanggal</label>
                            <input type="date" name="date_from" defaultValue={filters?.date_from || ''} className="rounded-md border-slate-300 shadow-sm text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Sampai Tanggal</label>
                            <input type="date" name="date_to" defaultValue={filters?.date_to || ''} className="rounded-md border-slate-300 shadow-sm text-sm" />
                        </div>
                        <Button type="submit" variant="secondary" className="gap-2">
                            <Filter className="w-4 h-4" />
                            Filter
                        </Button>
                    </form>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-slate-500 bg-slate-50 font-medium">
                                <tr>
                                    <th className="px-6 py-4 border-b border-slate-200">Tanggal</th>
                                    <th className="px-6 py-4 border-b border-slate-200">Mata Pelajaran</th>
                                    <th className="px-6 py-4 border-b border-slate-200">Kelas</th>
                                    <th className="px-6 py-4 border-b border-slate-200">Pengajar</th>
                                    <th className="px-6 py-4 border-b border-slate-200">Topik</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {journals.data.map((journal) => (
                                    <tr key={journal.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-slate-600 whitespace-nowrap">{journal.date}</td>
                                        <td className="px-6 py-4 font-medium text-slate-900">{journal.schedule?.subject?.name}</td>
                                        <td className="px-6 py-4 text-slate-600">
                                            {journal.schedule?.rombel?.tingkat} - {journal.schedule?.rombel?.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="font-medium text-slate-900">{journal.guru?.user?.name}</span>
                                                {journal.is_inval ? (
                                                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase">Inval</span>
                                                ) : (
                                                    <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase">Reguler</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-700 max-w-xs truncate">{journal.topic}</td>
                                    </tr>
                                ))}
                                {journals.data.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                            Belum ada data jurnal KBM.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {journals.last_page > 1 && (
                        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-center gap-2">
                            {journals.links.map((link: any, i: number) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                                        link.active
                                            ? 'bg-indigo-600 text-white'
                                            : link.url
                                            ? 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                                            : 'text-slate-400 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
