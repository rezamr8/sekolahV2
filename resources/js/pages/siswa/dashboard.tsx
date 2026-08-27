import { Head, Link, router, usePage } from '@inertiajs/react';
import { BookOpen, Calendar, Clock, GraduationCap, AlertCircle, AlertTriangle, Home, Pencil, X, Save, UserCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { dashboard as siswaDashboard } from '@/routes/siswa';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Siswa',
        href: siswaDashboard(),
    },
];

interface SiswaProfile {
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

interface Schedule {
    id: number;
    day: string;
    start_time: string;
    end_time: string;
    subject: {
        id: number;
        name: string;
    };
    guru: {
        id: number;
        user: {
            name: string;
        };
    };
}

interface Rombel {
    id: number;
    name: string;
    tingkat: number;
}

interface PageProps {
    rombel: Rombel | null;
    schedules: Schedule[];
    siswa: any;
    activeReportCard: any;
    profile: SiswaProfile | null;
}

export default function SiswaDashboard({ rombel, schedules, siswa, activeReportCard, profile }: PageProps) {
    const { props } = usePage<{ errors: Record<string, string> }>();
    const errors = props.errors || {};
    const hasErrors = Object.keys(errors).length > 0;
    const [isEditing, setIsEditing] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [form, setForm] = useState({
        nik: profile?.nik || '',
        nisn: profile?.nisn || '',
        tempat_lahir: profile?.tempat_lahir || '',
        tanggal_lahir: profile?.tanggal_lahir || '',
        jenis_kelamin: profile?.jenis_kelamin || '',
        alamat: profile?.alamat || '',
        asal_sekolah: profile?.asal_sekolah || '',
        npsn_sekolah_asal: profile?.npsn_sekolah_asal || '',
        tahun_lulus: profile?.tahun_lulus || '',
        nama_orang_tua: profile?.nama_orang_tua || '',
        pekerjaan_orang_tua: profile?.pekerjaan_orang_tua || '',
        nomor_hp_orang_tua: profile?.nomor_hp_orang_tua || '',
        email_orang_tua: profile?.email_orang_tua || '',
    });

    useEffect(() => {
        if (hasErrors) {
            setIsEditing(true);
        }
    }, [hasErrors]);

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        router.put('/siswa/profile', form, {
            onSuccess: () => {
                setIsEditing(false);
                setProcessing(false);
            },
            onError: () => {
                setProcessing(false);
            },
        });
    };

    const handleCancelEdit = () => {
        setForm({
            nik: profile?.nik || '',
            nisn: profile?.nisn || '',
            tempat_lahir: profile?.tempat_lahir || '',
            tanggal_lahir: profile?.tanggal_lahir || '',
            jenis_kelamin: profile?.jenis_kelamin || '',
            alamat: profile?.alamat || '',
            asal_sekolah: profile?.asal_sekolah || '',
            npsn_sekolah_asal: profile?.npsn_sekolah_asal || '',
            tahun_lulus: profile?.tahun_lulus || '',
            nama_orang_tua: profile?.nama_orang_tua || '',
            pekerjaan_orang_tua: profile?.pekerjaan_orang_tua || '',
            nomor_hp_orang_tua: profile?.nomor_hp_orang_tua || '',
            email_orang_tua: profile?.email_orang_tua || '',
        });
        setIsEditing(false);
    };

    // Helper to group schedules by day
    const groupedSchedules = schedules.reduce((acc, schedule) => {
        if (!acc[schedule.day]) {
            acc[schedule.day] = [];
        }

        acc[schedule.day].push(schedule);

        return acc;
    }, {} as Record<string, Schedule[]>);

    const daysOrder = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

    const displayValue = (value: string | null | undefined) => value || '-';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard Siswa" />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto pb-20">
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
                        <div className="relative flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Portal Siswa
                                </h1>
                                <p className="mt-2 text-lg text-slate-600">
                                    Selamat datang di halaman informasi akademik Anda
                                </p>
                            </div>
                            <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                <GraduationCap className="h-7 w-7 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Profil Saya Section */}
                <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                    <div className="border-b bg-muted/20 px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <UserCircle className="h-5 w-5 text-indigo-600" />
                            <h3 className="font-bold text-lg">Profil Saya</h3>
                        </div>
                        {!isEditing ? (
                            <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                            </Button>
                        ) : (
                            <div className="flex gap-2">
                                <Button onClick={handleCancelEdit} variant="outline" size="sm">
                                    <X className="mr-2 h-4 w-4" />
                                    Batal
                                </Button>
                                <Button type="submit" form="profile-form" size="sm" disabled={processing}>
                                    <Save className="mr-2 h-4 w-4" />
                                    {processing ? 'Menyimpan...' : 'Simpan'}
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="p-6">
                        {!isEditing ? (
                            <div className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Identitas</h4>
                                        <div className="space-y-3">
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">NIK</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.nik)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">NISN</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.nisn)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Tempat Lahir</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.tempat_lahir)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Tanggal Lahir</span>
                                                <span className="text-sm font-medium">
                                                    {profile?.tanggal_lahir
                                                        ? new Date(profile.tanggal_lahir).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                                                        : '-'}
                                                </span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Jenis Kelamin</span>
                                                <span className="text-sm font-medium">
                                                    {profile?.jenis_kelamin === 'L' ? 'Laki-laki' : profile?.jenis_kelamin === 'P' ? 'Perempuan' : '-'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight">Alamat & Asal</h4>
                                        <div className="space-y-3">
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Alamat</span>
                                                <span className="text-sm font-medium text-right max-w-[200px]">{displayValue(profile?.alamat)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Asal Sekolah</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.asal_sekolah)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">NPSN Asal</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.npsn_sekolah_asal)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Tahun Lulus</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.tahun_lulus)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-6 border-t">
                                    <h4 className="text-sm font-semibold text-indigo-600 uppercase tracking-tight mb-4">Data Orang Tua</h4>
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div className="space-y-3">
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Nama Orang Tua</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.nama_orang_tua)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Pekerjaan</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.pekerjaan_orang_tua)}</span>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">No. HP / WhatsApp</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.nomor_hp_orang_tua)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-muted/50">
                                                <span className="text-sm text-muted-foreground">Email</span>
                                                <span className="text-sm font-medium">{displayValue(profile?.email_orang_tua)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <form id="profile-form" onSubmit={handleProfileSubmit} className="space-y-6">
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
                            </form>
                        )}
                    </div>
                </div>

                {activeReportCard && (
                    <div className="overflow-hidden rounded-3xl bg-indigo-600 shadow-2xl shadow-indigo-600/20 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="size-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                                <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black tracking-tight">Laporan Belajar Tersedia!</h2>
                                <p className="text-indigo-100 font-medium opacity-80 mt-1">
                                    Hasil belajar Anda untuk Semester {activeReportCard.semester} telah dipublikasikan.
                                </p>
                            </div>
                        </div>
                        <Link
                            href={`/siswa/report-cards?semester=${activeReportCard.semester}`}
                            className="px-10 py-4 bg-white text-indigo-600 rounded-2xl font-black text-lg shadow-xl shadow-black/10 hover:bg-slate-50 transition-all active:scale-95"
                        >
                            Lihat Rapor
                        </Link>
                    </div>
                )}

                {!rombel ? (
                    <div className="rounded-3xl border-2 border-yellow-200 bg-yellow-50 p-10 text-center shadow-lg shadow-yellow-500/10">
                        <AlertCircle className="mx-auto h-16 w-16 text-yellow-500 mb-4" />
                        <h2 className="text-2xl font-bold text-yellow-800">Menunggu Penempatan Kelas</h2>
                        <p className="mt-2 text-yellow-700">Saat ini Anda belum ditempatkan di rombongan belajar yang aktif untuk tahun ajaran ini. Silakan hubungi staf akademik.</p>
                    </div>
                ) : (
                    <div>
                        <div className="mb-8 flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-foreground">Kelas {rombel.tingkat} - {rombel.name}</h2>
                                <p className="text-slate-500">Jadwal pelajaran aktif</p>
                            </div>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {daysOrder.map((day) => {
                                const daySchedules = groupedSchedules[day];

                                if (!daySchedules || daySchedules.length === 0) {
return null;
}

                                return (
                                    <div key={day} className="overflow-hidden rounded-3xl border-2 border-slate-200 bg-white shadow-xl shadow-slate-200/50">
                                        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                                            <h3 className="font-bold text-foreground flex items-center gap-2">
                                                <Calendar className="h-5 w-5 text-indigo-500" />
                                                {day}
                                            </h3>
                                        </div>
                                        <div className="p-6 space-y-4">
                                            {daySchedules.sort((a, b) => a.start_time.localeCompare(b.start_time)).map((schedule) => (
                                                <div key={schedule.id} className="flex flex-col rounded-xl bg-slate-50 p-4 border border-slate-100">
                                                    <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1 mb-1">
                                                        <Clock className="w-3 h-3" />
                                                        {schedule.start_time.slice(0, 5)} - {schedule.end_time.slice(0, 5)}
                                                    </span>
                                                    <strong className="text-slate-900 mb-1">{schedule.subject.name}</strong>
                                                    <span className="text-sm text-slate-500">{schedule.guru?.user?.name || 'Guru Belum Ditentukan'}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
