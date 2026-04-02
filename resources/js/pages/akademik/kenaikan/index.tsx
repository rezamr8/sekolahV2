import AppLayout from '@/layouts/app-layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { AlertCircle, ArrowRight, CheckCircle2, ChevronRight, Loader2, Save, Shuffle, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast, Toaster } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Akademik',
        href: '#',
    },
    {
        title: 'Kenaikan & Rolling Kelas',
        href: '/admin/academic/kenaikan-kelas',
    },
];

interface TahunAjaran {
    id: number;
    name: string;
    is_active: boolean;
}

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
    tahun_ajaran_id: number;
}

interface Siswa {
    id: number;
    user: {
        name: string;
    };
    profile?: {
        jenis_kelamin: string;
    };
    registration?: {
        jenis_kelamin: string;
    };
}

interface Placement {
    [key: string]: Siswa[];
}

export default function Index({ tahunAjarans, rombels }: { tahunAjarans: TahunAjaran[]; rombels: Rombel[] }) {
    const [sourceTahunAjaranId, setSourceTahunAjaranId] = useState<string>('');
    const [targetTahunAjaranId, setTargetTahunAjaranId] = useState<string>('');
    const [selectedSourceRombels, setSelectedSourceRombels] = useState<number[]>([]);
    const [selectedTargetRombels, setSelectedTargetRombels] = useState<number[]>([]);
    const [draftPlacements, setDraftPlacements] = useState<Placement | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Filtered rombels based on selected TA
    const sourceRombelOptions = rombels.filter((r) => r.tahun_ajaran_id.toString() === sourceTahunAjaranId);
    const targetRombelOptions = rombels.filter((r) => r.tahun_ajaran_id.toString() === targetTahunAjaranId);

    const handleGenerateDraft = async () => {
        if (selectedSourceRombels.length === 0 || selectedTargetRombels.length === 0) {
            toast.error('Pilih minimal satu rombel sumber dan satu rombel target');
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch('/admin/academic/kenaikan-kelas/draft', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '',
                },
                body: JSON.stringify({
                    source_rombel_ids: selectedSourceRombels,
                    target_rombel_ids: selectedTargetRombels,
                }),
            });

            if (!response.ok) throw new Error('Gagal menghasilkan draf');

            const result = await response.json();
            setDraftPlacements(result.placements);
            toast.success('Draf simulasi berhasil dibuat');
        } catch (error) {
            toast.error('Terjadi kesalahan saat membuat draf');
        } finally {
            setIsLoading(false);
        }
    };

    const handleMoveSiswa = (siswaId: number, fromRombelId: string, toRombelId: string) => {
        if (!draftPlacements) return;

        const newPlacements = { ...draftPlacements };
        const siswaIndex = newPlacements[fromRombelId].findIndex((s) => s.id === siswaId);
        if (siswaIndex === -1) return;

        const [siswa] = newPlacements[fromRombelId].splice(siswaIndex, 1);
        newPlacements[toRombelId].push(siswa);

        setDraftPlacements(newPlacements);
    };

    const handleSave = () => {
        if (!draftPlacements) return;

        setIsSaving(true);
        const placementsPayload: { [key: string]: number[] } = {};
        Object.keys(draftPlacements).forEach((id) => {
            placementsPayload[id] = draftPlacements[id].map((s) => s.id);
        });

        router.post(
            '/admin/academic/kenaikan-kelas',
            { placements: placementsPayload },
            {
                onSuccess: () => {
                    toast.success('Kenaikan kelas berhasil disimpan permanen');
                    setIsSaving(false);
                },
                onError: () => {
                    toast.error('Gagal menyimpan kenaikan kelas');
                    setIsSaving(false);
                },
            }
        );
    };

    const getGenderStats = (students: Siswa[]) => {
        const l = students.filter((s) => (s.profile?.jenis_kelamin || s.registration?.jenis_kelamin || 'L') === 'L').length;
        const p = students.length - l;
        return { l, p };
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kenaikan & Rolling Kelas" />
            <Toaster position="top-right" />

            <div className="flex h-full flex-col gap-4 p-4 md:p-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Kenaikan & Rolling Kelas Berimbang</h1>
                        <p className="text-muted-foreground">Pindahkan siswa antar tahun ajaran dengan komposisi gender yang seimbang.</p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Configurasi Panel */}
                    <Card className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle className="text-lg">Konfigurasi</CardTitle>
                            <CardDescription>Pilih sumber dan tujuan pemindahan.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Tahun Ajaran Asal</Label>
                                <Select value={sourceTahunAjaranId} onValueChange={setSourceTahunAjaranId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Tahun Ajaran" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {tahunAjarans.map((ta) => (
                                            <SelectItem key={ta.id} value={ta.id.toString()}>
                                                {ta.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Pilih Rombel Sumber</Label>
                                <ScrollArea className="h-40 rounded-md border p-2">
                                    <div className="space-y-1">
                                        {sourceRombelOptions.length === 0 && <p className="p-2 text-xs text-muted-foreground">Pilih Tahun Ajaran Asal terlebih dahulu</p>}
                                        {sourceRombelOptions.map((r) => (
                                            <div key={r.id} className="flex items-center space-x-2 rounded-sm p-1 hover:bg-accent">
                                                <input
                                                    type="checkbox"
                                                    id={`src-${r.id}`}
                                                    checked={selectedSourceRombels.includes(r.id)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) setSelectedSourceRombels([...selectedSourceRombels, r.id]);
                                                        else setSelectedSourceRombels(selectedSourceRombels.filter((id) => id !== r.id));
                                                    }}
                                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                />
                                                <Label htmlFor={`src-${r.id}`} className="flex-1 cursor-pointer text-sm font-normal">
                                                    Kelas {r.tingkat} - {r.name}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </div>

                            <div className="flex justify-center py-2">
                                <ArrowRight className="h-6 w-6 text-muted-foreground rotate-90 lg:rotate-0" />
                            </div>

                            <div className="space-y-2">
                                <Label>Tahun Ajaran Tujuan (Aktif)</Label>
                                <Select value={targetTahunAjaranId} onValueChange={setTargetTahunAjaranId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Tahun Ajaran" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {tahunAjarans.filter(ta => ta.is_active).map((ta) => (
                                            <SelectItem key={ta.id} value={ta.id.toString()}>
                                                {ta.name} (Aktif)
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Pilih Rombel Target</Label>
                                <ScrollArea className="h-40 rounded-md border p-2">
                                    <div className="space-y-1">
                                        {targetRombelOptions.length === 0 && <p className="p-2 text-xs text-muted-foreground">Pilih Tahun Ajaran Tujuan</p>}
                                        {targetRombelOptions.map((r) => (
                                            <div key={r.id} className="flex items-center space-x-2 rounded-sm p-1 hover:bg-accent">
                                                <input
                                                    type="checkbox"
                                                    id={`trg-${r.id}`}
                                                    checked={selectedTargetRombels.includes(r.id)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) setSelectedTargetRombels([...selectedTargetRombels, r.id]);
                                                        else setSelectedTargetRombels(selectedTargetRombels.filter((id) => id !== r.id));
                                                    }}
                                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                                />
                                                <Label htmlFor={`trg-${r.id}`} className="flex-1 cursor-pointer text-sm font-normal">
                                                    Kelas {r.tingkat} - {r.name}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                            </div>

                            <Button className="w-full" variant="secondary" onClick={handleGenerateDraft} disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Mencari Data Siswa...
                                    </>
                                ) : (
                                    <>
                                        <Shuffle className="mr-2 h-4 w-4" />
                                        Buat Draf Simulasi
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Simulation Result Area */}
                    <div className="lg:col-span-2 space-y-6">
                        {!draftPlacements ? (
                            <div className="flex h-[550px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted-foreground/20 p-8 text-center bg-white/50 backdrop-blur-sm shadow-inner transition-all duration-300">
                                <div className="rounded-full bg-primary/10 p-6 mb-4 animate-pulse">
                                    <Users className="h-12 w-12 text-primary/60" />
                                </div>
                                <h3 className="text-xl font-bold tracking-tight text-foreground">Siap untuk Simulasi</h3>
                                <p className="text-sm text-muted-foreground max-w-sm mt-3 leading-relaxed">
                                    Setelah memilih rombel sumber dan target, klik tombol <span className="font-semibold text-primary">"Buat Draf Simulasi"</span> untuk memulai pemetaan siswa otomatis.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-center justify-between bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md p-5 rounded-2xl border border-primary/10 shadow-lg shadow-primary/5">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-green-500/10 p-2 rounded-full">
                                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div>
                                            <span className="font-bold text-foreground">Simulasi Draf Aktif</span>
                                            <p className="text-[11px] text-muted-foreground">Komposisi gender didistribusikan secara berimbang.</p>
                                        </div>
                                        <Badge className="ml-2 bg-primary/10 text-primary border-none font-bold">
                                            {Object.values(draftPlacements).flat().length} Siswa
                                        </Badge>
                                    </div>
                                    <Button onClick={handleSave} disabled={isSaving} className="shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
                                        {isSaving ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Menyimpan...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="mr-2 h-4 w-4" />
                                                Simpan Permanen
                                            </>
                                        )}
                                    </Button>
                                </div>

                                <div className="grid gap-6 md:grid-cols-2">
                                    {Object.keys(draftPlacements).map((rombelId) => {
                                        const rombel = rombels.find((r) => r.id.toString() === rombelId);
                                        const students = draftPlacements[rombelId];
                                        const stats = getGenderStats(students);

                                        return (
                                            <Card key={rombelId} className="flex flex-col h-[500px] border-none shadow-xl shadow-zinc-200/50 dark:shadow-black/20 overflow-hidden group hover:ring-2 hover:ring-primary/20 transition-all">
                                                <CardHeader className="py-5 px-6 bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 border-b">
                                                    <div className="flex items-center justify-between">
                                                        <div className="space-y-1">
                                                            <CardTitle className="text-lg font-bold">Kelas {rombel?.tingkat} - {rombel?.name}</CardTitle>
                                                            <CardDescription className="text-xs">Target Penempatan</CardDescription>
                                                        </div>
                                                        <div className="flex gap-1.5 font-bold">
                                                            <div className="flex flex-col items-center px-3 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
                                                                <span className="text-[10px] text-blue-400 dark:text-blue-500 uppercase tracking-tighter">L</span>
                                                                <span className="text-blue-700 dark:text-blue-300 text-sm leading-none">{stats.l}</span>
                                                            </div>
                                                            <div className="flex flex-col items-center px-3 py-1 bg-rose-50 dark:bg-rose-900/20 rounded-lg border border-rose-100 dark:border-rose-900/30">
                                                                <span className="text-[10px] text-rose-400 dark:text-rose-500 uppercase tracking-tighter">P</span>
                                                                <span className="text-rose-700 dark:text-rose-300 text-sm leading-none">{stats.p}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="p-0 overflow-hidden flex-1 relative bg-white dark:bg-zinc-950">
                                                    <ScrollArea className="h-full">
                                                        <Table>
                                                            <TableHeader className="bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur sticky top-0 z-10 py-0">
                                                                <TableRow className="hover:bg-transparent border-b">
                                                                    <TableHead className="w-12 text-center text-[10px] font-bold uppercase tracking-wider">#</TableHead>
                                                                    <TableHead className="text-[10px] font-bold uppercase tracking-wider">Siswa</TableHead>
                                                                    <TableHead className="w-16 text-center text-[10px] font-bold uppercase tracking-wider">J.K</TableHead>
                                                                    <TableHead className="text-right text-[10px] font-bold uppercase tracking-wider pr-6">Pindah</TableHead>
                                                                </TableRow>
                                                            </TableHeader>
                                                            <TableBody>
                                                                {students.length === 0 && (
                                                                    <TableRow>
                                                                        <TableCell colSpan={4} className="text-center py-20 text-muted-foreground italic text-sm">
                                                                            Belum ada siswa yang dipetakan
                                                                        </TableCell>
                                                                    </TableRow>
                                                                )}
                                                                {students.map((siswa, idx) => (
                                                                    <TableRow key={siswa.id} className="group/row transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 border-b border-zinc-100/50 dark:border-zinc-800/50">
                                                                        <TableCell className="text-muted-foreground text-center text-xs font-medium">{idx + 1}</TableCell>
                                                                        <TableCell className="py-3">
                                                                            <div className="flex flex-col">
                                                                                <span className="font-semibold text-sm truncate max-w-[140px] text-foreground tracking-tight">{siswa.user.name}</span>
                                                                            </div>
                                                                        </TableCell>
                                                                        <TableCell className="text-center">
                                                                            <div className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-[10px] font-black shadow-sm ${
                                                                                (siswa.profile?.jenis_kelamin || siswa.registration?.jenis_kelamin || 'L') === 'L' 
                                                                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' 
                                                                                : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400'
                                                                            }`}>
                                                                                {siswa.profile?.jenis_kelamin || siswa.registration?.jenis_kelamin || 'L'}
                                                                            </div>
                                                                        </TableCell>
                                                                        <TableCell className="text-right pr-6">
                                                                            <Select onValueChange={(val) => handleMoveSiswa(siswa.id, rombelId, val)}>
                                                                                <SelectTrigger className="h-8 w-fit ml-auto border-dashed hover:border-primary hover:text-primary transition-all text-[11px] bg-transparent">
                                                                                    <SelectValue placeholder="Pilih Tujuan" />
                                                                                </SelectTrigger>
                                                                                <SelectContent align="end" className="w-[180px]">
                                                                                    {Object.keys(draftPlacements)
                                                                                        .filter(id => id !== rombelId)
                                                                                        .map(id => {
                                                                                            const r = rombels.find(r => r.id.toString() === id);
                                                                                            return (
                                                                                                <SelectItem key={id} value={id} className="text-xs py-2">
                                                                                                    <div className="flex items-center gap-2">
                                                                                                        <ChevronRight className="h-3 w-3 text-muted-foreground" />
                                                                                                        <span>Ke {r?.name}</span>
                                                                                                    </div>
                                                                                                </SelectItem>
                                                                                            )
                                                                                        })}
                                                                                </SelectContent>
                                                                            </Select>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                ))}
                                                            </TableBody>
                                                        </Table>
                                                    </ScrollArea>
                                                </CardContent>
                                            </Card>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
