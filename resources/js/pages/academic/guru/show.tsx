import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, UserCircle, Save, Power, GraduationCap } from 'lucide-react';
import type { FormEventHandler } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

export default function Show({ guru, subjects }: { guru: any; subjects: { id: number; name: string }[] }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Guru', href: '/admin/guru' },
        { title: 'Detail Guru', href: `/admin/guru/${guru.id}` },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: guru.user.name,
        email: guru.user.email,
        nip: guru.nip,
        is_active: guru.is_active,
        subject_ids: guru.subjects.map((s: any) => s.id) as number[],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(`/admin/guru/${guru.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Detail Guru" />
            <div className="flex h-full flex-col p-4 md:p-8">
                <div className="mx-auto w-full max-w-5xl space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="outline" size="icon" asChild className="rounded-full">
                                <Link href="/admin/guru">
                                    <ArrowLeft className="h-4 w-4" />
                                </Link>
                            </Button>
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Detail Guru</h1>
                                <p className="text-sm text-muted-foreground">Kelola informasi profil dan tugas mengajar guru.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                             <div className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${data.is_active ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30' : 'bg-red-100 text-red-700 dark:bg-red-900/30'}`}>
                                <div className={`h-1.5 w-1.5 rounded-full ${data.is_active ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                {data.is_active ? 'Akun Aktif' : 'Non-aktif'}
                            </div>
                        </div>
                    </div>

                    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="rounded-xl border border-white/40 bg-white/50 p-6 backdrop-blur-xl shadow-sm dark:bg-neutral-900/50">
                                <h3 className="mb-4 text-lg font-semibold flex items-center gap-2">
                                    <UserCircle className="h-5 w-5 text-indigo-500" /> Profil Pengajar
                                </h3>
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div className="sm:col-span-2 space-y-2">
                                        <Label htmlFor="name">Nama Lengkap</Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                            className="bg-white/50 focus:ring-2 focus:ring-indigo-500/20"
                                        />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            className="bg-white/50 focus:ring-2 focus:ring-indigo-500/20"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="nip">NIP</Label>
                                        <Input
                                            id="nip"
                                            value={data.nip}
                                            onChange={(e) => setData('nip', e.target.value)}
                                            required
                                            className="bg-white/50 focus:ring-2 focus:ring-indigo-500/20"
                                        />
                                        <InputError message={errors.nip} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-white/40 bg-white/50 p-6 backdrop-blur-xl shadow-sm dark:bg-neutral-900/50">
                                <h3 className="mb-4 text-lg font-semibold flex items-center gap-2">
                                    <GraduationCap className="h-5 w-5 text-indigo-500" /> Mata Pelajaran Diampu
                                </h3>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {subjects?.map((subject) => (
                                        <Label 
                                            key={subject.id} 
                                            className={`flex items-center gap-3 rounded-lg border p-3 transition-all hover:bg-white/80 cursor-pointer ${data.subject_ids.includes(subject.id) ? 'border-indigo-500 bg-indigo-50/50 text-indigo-700 ring-1 ring-indigo-500/20' : 'bg-white/30 border-white/60'}`}
                                        >
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                checked={data.subject_ids.includes(subject.id)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setData('subject_ids', [...data.subject_ids, subject.id]);
                                                    } else {
                                                        setData('subject_ids', data.subject_ids.filter(id => id !== subject.id));
                                                    }
                                                }}
                                            />
                                            <span className="text-sm font-medium">{subject.name}</span>
                                        </Label>
                                    ))}
                                </div>
                                <InputError message={errors.subject_ids} />
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-6 backdrop-blur-xl dark:border-indigo-900/10 dark:bg-indigo-950/20">
                                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-400">Status Akun</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between rounded-lg bg-white/60 p-3 dark:bg-neutral-800/60">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="is_active" className="text-sm font-bold cursor-pointer">Status Aktif</Label>
                                            <p className="text-[10px] text-muted-foreground">Aktifkan untuk akses sistem.</p>
                                        </div>
                                        <input
                                            id="is_active"
                                            type="checkbox"
                                            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                        />
                                    </div>
                                    <Button type="submit" disabled={processing} className="w-full bg-indigo-600 shadow-md shadow-indigo-500/20 hover:bg-indigo-700">
                                        <Save className="mr-2 h-4 w-4" /> Simpan Perubahan
                                    </Button>
                                </div>
                            </div>

                            {/* Info Card */}
                            <div className="rounded-xl border bg-card p-6 shadow-sm">
                                <h4 className="mb-2 text-sm font-bold uppercase tracking-wider">Informasi</h4>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-muted-foreground">Bergabung sejak</span>
                                        <span className="font-medium text-foreground">
                                            {new Date(guru.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>Total Rombel</span>
                                        <span className="font-medium text-foreground">{guru.rombels?.length || 0}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
