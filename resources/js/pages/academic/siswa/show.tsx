import { Head, Link } from '@inertiajs/react';
import { 
    User, 
    ChevronLeft,
    GraduationCap,
    CalendarDays,
    ArrowLeft,
    School,
    Mail,
    IdCard,
    ClipboardList,
    Clock,
    UserCircle,
    Inbox,
    Users,
    Phone
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

interface Siswa {
    id: number;
    nis: string;
    user: {
        name: string;
        email: string;
    };
    registration?: {
        id: number;
        registration_number: string;
        status: string;
        created_at: string;
        nama_orang_tua?: string;
        nomor_hp_orang_tua?: string;
        pekerjaan_orang_tua?: string;
        email_orang_tua?: string;
    };
    rombels: {
        id: number;
        name: string;
        tingkat: number;
        tahun_ajaran: {
            name: string;
        };
    }[];
}

export default function Show({ siswa }: { siswa: Siswa }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Akademik',
            href: '#',
        },
        {
            title: 'Siswa',
            href: '/admin/siswa',
        },
        {
            title: siswa.user.name,
            href: `/admin/siswa/${siswa.id}`,
        },
    ];

    const currentRombel = siswa.rombels?.[0];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Profil Siswa - ${siswa.user.name}`} />

            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" asChild className="h-9 w-9">
                            <Link href="/admin/siswa">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-foreground">
                                Profil Siswa
                            </h1>
                            <p className="text-muted-foreground">
                                Informasi detail mengenai data akademik dan personal siswa.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <div className="md:col-span-1 space-y-6">
                        {/* Profile Summary Card */}
                        <div className="rounded-xl border bg-card p-6 shadow-sm">
                            <div className="flex flex-col items-center text-center">
                                <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30">
                                    <User className="h-12 w-12" />
                                </div>
                                <h2 className="text-xl font-bold">{siswa.user.name}</h2>
                                <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">{siswa.nis}</p>
                                <div className="mt-4 flex flex-wrap justify-center gap-2">
                                    {currentRombel ? (
                                        <Badge className="bg-indigo-600 hover:bg-indigo-700">
                                            {currentRombel.name}
                                        </Badge>
                                    ) : (
                                        <Badge variant="outline" className="text-muted-foreground">
                                            Belum Ada Kelas
                                        </Badge>
                                    )}
                                    <Badge variant="secondary">Siswa Aktif</Badge>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4 border-t pt-6">
                                <div className="flex items-center gap-3 text-sm">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">{siswa.user.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <IdCard className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">NIS: {siswa.nis}</span>
                                </div>
                                {siswa.registration && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <Inbox className="h-4 w-4 text-muted-foreground" />
                                        <Link 
                                            href={`/admin/ppdb/${siswa.registration.id}`}
                                            className="text-indigo-600 hover:underline font-medium"
                                        >
                                            PPDB: {siswa.registration.registration_number}
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Info */}
                        <div className="rounded-xl border bg-background p-6 shadow-sm">
                            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                                Status Akademik
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-2 border-b border-muted/50">
                                    <span className="text-sm text-muted-foreground">Tahun Masuk</span>
                                    <span className="text-sm font-medium">2024/2025</span>
                                </div>
                                <div className="flex items-center justify-between py-2 border-b border-muted/50">
                                    <span className="text-sm text-muted-foreground">Tingkat</span>
                                    <span className="text-sm font-medium">
                                        {currentRombel ? `Kelas ${currentRombel.tingkat}` : '-'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        {/* Detail Tabs/Content */}
                        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                            <div className="border-b bg-muted/20 px-6 py-4">
                                <h3 className="font-bold">Informasi Akademik</h3>
                            </div>
                            <div className="p-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Data Rombel</h4>
                                        <div className="rounded-lg border bg-muted/30 p-4">
                                            {currentRombel ? (
                                                <div className="space-y-3">
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-muted-foreground">Nama Kelas</span>
                                                        <span className="text-sm font-bold">{currentRombel.name}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-muted-foreground">Tahun Ajaran</span>
                                                        <span className="text-sm font-medium">{currentRombel.tahun_ajaran.name}</span>
                                                    </div>
                                                    <div className="mt-4 pt-4 border-t border-muted">
                                                        <Button variant="outline" size="sm" asChild className="w-full">
                                                            <Link href={`/admin/academic/rombel/${currentRombel.id}`}>
                                                                <School className="mr-2 h-4 w-4" />
                                                                Lihat Teman Sekelas
                                                            </Link>
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center py-4">
                                                    <p className="text-sm text-muted-foreground italic">Siswa belum ditempatkan ke kelas manapun.</p>
                                                    <Button variant="default" size="sm" asChild className="mt-4">
                                                        <Link href="/admin/academic/penempatan">
                                                            Pindahkan ke Penempatan
                                                        </Link>
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Riwayat Pendaftaran</h4>
                                        <div className="rounded-lg border bg-muted/30 p-4">
                                            {siswa.registration ? (
                                                <div className="space-y-3">
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-muted-foreground">No. Pendaftaran</span>
                                                        <span className="text-sm font-bold">{siswa.registration.registration_number}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-muted-foreground">Status PPDB</span>
                                                        <Badge variant="default" className="bg-green-600 capitalize">
                                                            {siswa.registration.status}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-sm text-muted-foreground">Tanggal Daftar</span>
                                                        <span className="text-sm font-medium">
                                                            {new Date(siswa.registration.created_at).toLocaleDateString('id-ID', {
                                                                day: 'numeric',
                                                                month: 'long',
                                                                year: 'numeric'
                                                            })}
                                                        </span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center py-4 text-sm text-muted-foreground italic">
                                                    Data pendaftaran tidak ditemukan (Dibuat manual).
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Parent Information Section */}
                        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                            <div className="border-b bg-muted/20 px-6 py-4 flex items-center gap-2">
                                <Users className="h-4 w-4 text-indigo-600" />
                                <h3 className="font-bold text-foreground">Data Orang Tua / Wali</h3>
                            </div>
                            <div className="p-6">
                                {siswa.registration ? (
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div className="space-y-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nama Orang Tua</span>
                                                <div className="flex items-center gap-2">
                                                    <UserCircle className="h-4 w-4 text-indigo-500" />
                                                    <p className="font-bold text-foreground">{siswa.registration.nama_orang_tua || '-'}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pekerjaan</span>
                                                <div className="flex items-center gap-2">
                                                    <ClipboardList className="h-4 w-4 text-indigo-500" />
                                                    <p className="text-sm font-medium">{siswa.registration.pekerjaan_orang_tua || '-'}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nomor HP / WhatsApp</span>
                                                <div className="flex items-center gap-2">
                                                    <Phone className="h-4 w-4 text-indigo-500" />
                                                    {siswa.registration.nomor_hp_orang_tua ? (
                                                        <a 
                                                            href={`https://wa.me/${siswa.registration.nomor_hp_orang_tua.replace(/^0/, '62')}`} 
                                                            target="_blank" 
                                                            rel="noopener noreferrer"
                                                            className="text-sm font-bold text-indigo-600 hover:underline"
                                                        >
                                                            {siswa.registration.nomor_hp_orang_tua}
                                                        </a>
                                                    ) : (
                                                        <p className="text-sm font-medium">-</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Email</span>
                                                <div className="flex items-center gap-2">
                                                    <Mail className="h-4 w-4 text-indigo-500" />
                                                    <p className="text-sm font-medium">{siswa.registration.email_orang_tua || '-'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-8 text-center bg-muted/20 rounded-lg border border-dashed">
                                        <Users className="h-10 w-10 text-muted-foreground/30 mb-2" />
                                        <p className="text-sm text-muted-foreground italic">Data orang tua tidak tersedia untuk pendaftaran manual.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Activities Placeholder */}
                        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                            <div className="border-b bg-muted/20 px-6 py-4">
                                <h3 className="font-bold">Aktivitas Terbaru</h3>
                            </div>
                            <div className="p-6 text-center py-12">
                                <Clock className="mx-auto h-12 w-12 text-muted-foreground/20 mb-4" />
                                <p className="text-muted-foreground text-sm italic">Belum ada riwayat aktivitas untuk siswa ini.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
