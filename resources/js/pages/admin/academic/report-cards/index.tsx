import { Head, Link } from '@inertiajs/react';
import { FileText, School, ChevronRight, ChevronDown, GraduationCap, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/page-header';
import AppLayout from '@/layouts/app-layout';
import { index as rcIndex } from '@/routes/admin/academic/report-cards';
import { students as rcStudents } from '@/routes/admin/academic/report-cards';
import type { BreadcrumbItem } from '@/types';

export default function AdminReportCardIndex({ rombels }: any) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Akademik', href: '#' },
        { title: 'Manajemen Rapor', href: rcIndex().url },
    ];

    const [query, setQuery] = useState('');

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();

        if (! q) {
return rombels;
}

        return rombels.filter((r: any) => {
            const hay = `${r.tingkat} ${r.name} ${r.guru?.user?.name ?? ''} ${r.tahun_ajaran?.name ?? ''}`.toLowerCase();

            return hay.includes(q);
        });
    }, [rombels, query]);

    const groups = useMemo(() => {
        const acc: Record<string, any[]> = {};

        for (const r of filtered) {
            const ta = r.tahun_ajaran;

            if (! ta) {
continue;
}

            (acc[ta.id] ??= []).push(r);
        }

        // TA aktif di urutan pertama, lalu urut name desc (terbaru di atas)
        return Object.values(acc).sort((a, b) => {
            const ta = a[0].tahun_ajaran;
            const tb = b[0].tahun_ajaran;

            if (ta.is_active !== tb.is_active) {
return ta.is_active ? -1 : 1;
}

            return tb.name.localeCompare(ta.name);
        });
    }, [filtered]);

    // Default expand: TA aktif saja
    const [openKeys, setOpenKeys] = useState<Set<number>>(() => {
        const activeIds = new Set<number>();

        for (const g of groups) {
            if (g[0]?.tahun_ajaran?.is_active) {
activeIds.add(g[0].tahun_ajaran.id);
}
        }

        return activeIds;
    });

    const toggle = (id: number) => {
        setOpenKeys((prev) => {
            const next = new Set(prev);

            if (next.has(id)) {
next.delete(id);
} else {
next.add(id);
}

            return next;
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pilih Rombel - Manajemen Rapor" />

            <div className="flex h-full flex-col gap-6">
                <PageHeader
                    title="Manajemen Rapor"
                    description="Pilih rombel untuk mengelola laporan hasil belajar siswa."
                    icon={<FileText className="size-5" />}
                />

                <div className="relative">
                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari rombel, wali kelas, atau tahun ajaran..."
                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pr-4 pl-9 text-sm shadow-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    />
                </div>

                <div className="space-y-3">
                    {groups.map((group) => {
                        const ta = group[0].tahun_ajaran;
                        const isOpen = openKeys.has(ta.id);

                        return (
                            <section key={ta.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                                <button
                                    type="button"
                                    onClick={() => toggle(ta.id)}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50"
                                >
                                    <div className="flex items-center gap-3">
                                        {isOpen
                                            ? <ChevronDown className="w-5 h-5 text-slate-400" />
                                            : <ChevronRight className="w-5 h-5 text-slate-400" />}
                                        <span className="text-lg font-bold text-foreground">Tahun Ajaran {ta.name}</span>
                                        {ta.is_active && (
                                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                                                Aktif
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                                        {group.length} rombel
                                    </span>
                                </button>

                                {isOpen && (
                                    <ul className="divide-y divide-slate-100 border-t border-slate-100">
                                        {group.map((rombel: any) => (
                                            <li key={rombel.id}>
                                                <Link
                                                    href={rcStudents({ rombel: rombel.id }).url}
                                                    className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                            <School className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-foreground">
                                                                {rombel.tingkat} - {rombel.name}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                                                <GraduationCap className="w-4 h-4" />
                                                                <span>{rombel.guru?.user?.name ?? 'Belum ditentukan'}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <ChevronRight className="w-5 h-5 text-slate-300" />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        );
                    })}

                    {filtered.length === 0 && (
                        <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-12 text-center">
                            <FileText className="mx-auto h-16 w-16 text-slate-300 mb-4" />
                            <h2 className="text-xl font-bold text-slate-500">Tidak Ditemukan</h2>
                            <p className="mt-2 text-slate-400 text-sm">
                                {query ? `Tidak ada rombel cocok dengan "${query}".` : 'Belum ada rombel tersedia.'}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
