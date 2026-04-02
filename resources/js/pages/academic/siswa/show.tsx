import { useState, useEffect } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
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
    Phone,
    Pencil,
    CheckCircle,
    X,
    AlertTriangle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

interface SiswaProfile {
    id: number;
    nik: string | null;
    nisn: string | null;
    tempat_lahir: string | null;
    tanggal_lahir: string | null;
    jenis_kelamin: string | null;
    alamat: string | null;
    asal_sekolah: string | null;
    npsn_sekolah_asal: string | null;
    tahun_lulus: string | null;
    nama_orang_tua: string | null;
    pekerjaan_orang_tua: string | null;
    nomor_hp_orang_tua: string | null;
    email_orang_tua: string | null;
}

interface Siswa {
    id: number;
    nis: string;
    user: {
        name: string;
        email: string;
    };
    profile: SiswaProfile | null;
    registration?: {
        id: number;
        registration_number: string;
        status: string;
        created_at: string;
        nik?: string;
        nisn?: string;
        tempat_lahir?: string;
        tanggal_lahir?: string;
        jenis_kelamin?: string;
        alamat?: string;
        asal_sekolah?: string;
        tahun_lulus?: number;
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
    const { props } = usePage<{ flash?: { success?: string; error?: string }; errors: Record<string, string> }>();
    const errors = props.errors || {};
    const [dialogOpen, setDialogOpen] = useState(false);
    const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        if (props.flash?.success) {
            setNotification({ type: 'success', message: props.flash.success });
        } else if (props.flash?.error) {
            setNotification({ type: 'error', message: props.flash.error });
        }
    }, [props.flash]);

    const hasErrors = Object.keys(errors).length > 0;

    useEffect(() => {
        if (hasErrors) {
            setDialogOpen(true);
        }
    }, [hasErrors]);

    const p = siswa.profile;
    const r = siswa.registration;
    const getFormDefaults = () => ({
        nik: p?.nik || r?.nik || '',
        nisn: p?.nisn || r?.nisn || '',
        tempat_lahir: p?.tempat_lahir || r?.tempat_lahir || '',
        tanggal_lahir: p?.tanggal_lahir || r?.tanggal_lahir || '',
        jenis_kelamin: p?.jenis_kelamin || r?.jenis_kelamin || '',
        alamat: p?.alamat || r?.alamat || '',
        asal_sekolah: p?.asal_sekolah || r?.asal_sekolah || '',
        npsn_sekolah_asal: p?.npsn_sekolah_asal || '',
        tahun_lulus: p?.tahun_lulus || r?.tahun_lulus?.toString() || '',
        nama_orang_tua: p?.nama_orang_tua || r?.nama_orang_tua || '',
        pekerjaan_orang_tua: p?.pekerjaan_orang_tua || r?.pekerjaan_orang_tua || '',
        nomor_hp_orang_tua: p?.nomor_hp_orang_tua || r?.nomor_hp_orang_tua || '',
        email_orang_tua: p?.email_orang_tua || r?.email_orang_tua || '',
    });

    const [form, setForm] = useState(getFormDefaults);

    useEffect(() => {
        setForm(getFormDefaults());
    }, [siswa.profile, siswa.registration]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        router.put(`/admin/siswa/${siswa.id}/profile`, form, {
            onSuccess: () => {
                setDialogOpen(false);
                setProcessing(false);
            },
            onError: () => {
                setProcessing(false);
            },
        });
    };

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
                {/* Flash Notification */}
                {notification && (
                    <div
                        className={`flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium shadow-sm ${
                            notification.type === 'success'
                                ? 'border-green-200 bg-green-50 text-green-800'
                                : 'border-red-200 bg-red-50 text-red-800'
                        }`}
                    >
                        <div className="flex items-center gap-2">
                            {notification.type === 'success' ? (
                                <CheckCircle className="h-4 w-4" />
                            ) : (
                                <X className="h-4 w-4" />
                            )}
                            {notification.message}
                        </div>
                        <button onClick={() => setNotification(null)} className="ml-4 rounded p-1 hover:bg-black/5">
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                )}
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
                    <Button onClick={() => setDialogOpen(true)} variant="outline" size="sm">
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit Profil
                    </Button>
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
                                {siswa.profile ? (
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div className="space-y-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nama Orang Tua</span>
                                                <div className="flex items-center gap-2">
                                                    <UserCircle className="h-4 w-4 text-indigo-500" />
                                                    <p className="font-bold text-foreground">{siswa.profile.nama_orang_tua || '-'}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pekerjaan</span>
                                                <div className="flex items-center gap-2">
                                                    <ClipboardList className="h-4 w-4 text-indigo-500" />
                                                    <p className="text-sm font-medium">{siswa.profile.pekerjaan_orang_tua || '-'}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nomor HP / WhatsApp</span>
                                                <div className="flex items-center gap-2">
                                                    <Phone className="h-4 w-4 text-indigo-500" />
                                                    {siswa.profile.nomor_hp_orang_tua ? (
                                                        <a
                                                            href={`https://wa.me/${siswa.profile.nomor_hp_orang_tua.replace(/^0/, '62')}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-sm font-bold text-indigo-600 hover:underline"
                                                        >
                                                            {siswa.profile.nomor_hp_orang_tua}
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
                                                    <p className="text-sm font-medium">{siswa.profile.email_orang_tua || '-'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : siswa.registration ? (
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
                                        <p className="text-sm text-muted-foreground italic">Data orang tua belum tersedia. Klik "Edit Profil" untuk menambahkan.</p>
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

                {/* Edit Profil Dialog */}
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Edit Profil Siswa</DialogTitle>
                            <DialogDescription>Perbarui data personal siswa. Semua field bersifat opsional.</DialogDescription>
                        </DialogHeader>

                        {/* Validation Error Summary */}
                        {hasErrors && (
                            <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                                <div>
                                    <p className="font-semibold">Gagal menyimpan. Periksa kembali data berikut:</p>
                                    <ul className="mt-1 list-disc pl-4 space-y-0.5">
                                        {Object.values(errors).map((msg, i) => (
                                            <li key={i}>{msg}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Identitas Section */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Identitas</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="nik">NIK</Label>
                                        <Input id="nik" value={form.nik} onChange={e => setForm({...form, nik: e.target.value})} placeholder="16 digit NIK" className={errors.nik ? 'border-red-500' : ''} />
                                        {errors.nik && <p className="mt-1 text-xs text-red-500">{errors.nik}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="nisn">NISN</Label>
                                        <Input id="nisn" value={form.nisn} onChange={e => setForm({...form, nisn: e.target.value})} placeholder="10 digit NISN" className={errors.nisn ? 'border-red-500' : ''} />
                                        {errors.nisn && <p className="mt-1 text-xs text-red-500">{errors.nisn}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="tempat_lahir">Tempat Lahir</Label>
                                        <Input id="tempat_lahir" value={form.tempat_lahir} onChange={e => setForm({...form, tempat_lahir: e.target.value})} className={errors.tempat_lahir ? 'border-red-500' : ''} />
                                        {errors.tempat_lahir && <p className="mt-1 text-xs text-red-500">{errors.tempat_lahir}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="tanggal_lahir">Tanggal Lahir</Label>
                                        <Input id="tanggal_lahir" type="date" value={form.tanggal_lahir} onChange={e => setForm({...form, tanggal_lahir: e.target.value})} className={errors.tanggal_lahir ? 'border-red-500' : ''} />
                                        {errors.tanggal_lahir && <p className="mt-1 text-xs text-red-500">{errors.tanggal_lahir}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="jenis_kelamin">Jenis Kelamin</Label>
                                        <Select value={form.jenis_kelamin} onValueChange={v => setForm({...form, jenis_kelamin: v})}>
                                            <SelectTrigger className={`w-full ${errors.jenis_kelamin ? 'border-red-500' : ''}`}><SelectValue placeholder="Pilih" /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="L">Laki-laki</SelectItem>
                                                <SelectItem value="P">Perempuan</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.jenis_kelamin && <p className="mt-1 text-xs text-red-500">{errors.jenis_kelamin}</p>}
                                    </div>
                                </div>
                            </div>
                            {/* Alamat & Asal Sekolah Section */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Alamat & Asal Sekolah</h4>
                                <div>
                                    <Label htmlFor="alamat">Alamat</Label>
                                    <Textarea id="alamat" value={form.alamat} onChange={e => setForm({...form, alamat: e.target.value})} className={errors.alamat ? 'border-red-500' : ''} />
                                    {errors.alamat && <p className="mt-1 text-xs text-red-500">{errors.alamat}</p>}
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <Label htmlFor="asal_sekolah">Asal Sekolah</Label>
                                        <Input id="asal_sekolah" value={form.asal_sekolah} onChange={e => setForm({...form, asal_sekolah: e.target.value})} className={errors.asal_sekolah ? 'border-red-500' : ''} />
                                        {errors.asal_sekolah && <p className="mt-1 text-xs text-red-500">{errors.asal_sekolah}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="npsn_sekolah_asal">NPSN Asal</Label>
                                        <Input id="npsn_sekolah_asal" value={form.npsn_sekolah_asal} onChange={e => setForm({...form, npsn_sekolah_asal: e.target.value})} className={errors.npsn_sekolah_asal ? 'border-red-500' : ''} />
                                        {errors.npsn_sekolah_asal && <p className="mt-1 text-xs text-red-500">{errors.npsn_sekolah_asal}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="tahun_lulus">Tahun Lulus</Label>
                                        <Input id="tahun_lulus" value={form.tahun_lulus} onChange={e => setForm({...form, tahun_lulus: e.target.value})} placeholder="2024" className={errors.tahun_lulus ? 'border-red-500' : ''} />
                                        {errors.tahun_lulus && <p className="mt-1 text-xs text-red-500">{errors.tahun_lulus}</p>}
                                    </div>
                                </div>
                            </div>
                            {/* Orang Tua Section */}
                            <div className="space-y-4">
                                <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Data Orang Tua / Wali</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="nama_orang_tua">Nama Orang Tua</Label>
                                        <Input id="nama_orang_tua" value={form.nama_orang_tua} onChange={e => setForm({...form, nama_orang_tua: e.target.value})} className={errors.nama_orang_tua ? 'border-red-500' : ''} />
                                        {errors.nama_orang_tua && <p className="mt-1 text-xs text-red-500">{errors.nama_orang_tua}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="pekerjaan_orang_tua">Pekerjaan</Label>
                                        <Input id="pekerjaan_orang_tua" value={form.pekerjaan_orang_tua} onChange={e => setForm({...form, pekerjaan_orang_tua: e.target.value})} className={errors.pekerjaan_orang_tua ? 'border-red-500' : ''} />
                                        {errors.pekerjaan_orang_tua && <p className="mt-1 text-xs text-red-500">{errors.pekerjaan_orang_tua}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="nomor_hp_orang_tua">No. HP / WhatsApp</Label>
                                        <Input id="nomor_hp_orang_tua" value={form.nomor_hp_orang_tua} onChange={e => setForm({...form, nomor_hp_orang_tua: e.target.value})} className={errors.nomor_hp_orang_tua ? 'border-red-500' : ''} />
                                        {errors.nomor_hp_orang_tua && <p className="mt-1 text-xs text-red-500">{errors.nomor_hp_orang_tua}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="email_orang_tua">Email</Label>
                                        <Input id="email_orang_tua" type="email" value={form.email_orang_tua} onChange={e => setForm({...form, email_orang_tua: e.target.value})} className={errors.email_orang_tua ? 'border-red-500' : ''} />
                                        {errors.email_orang_tua && <p className="mt-1 text-xs text-red-500">{errors.email_orang_tua}</p>}
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Batal</Button>
                                </DialogClose>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
