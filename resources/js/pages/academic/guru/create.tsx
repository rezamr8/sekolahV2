import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, UserPlus, Save } from 'lucide-react';
import type { FormEventHandler } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Guru', href: '/admin/guru' },
    { title: 'Tambah Guru', href: '/admin/guru/create' },
];

export default function Create({ subjects }: { subjects: { id: number; name: string }[] }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        nip: '',
        subject_ids: [] as number[],
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/admin/guru');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tambah Guru" />
            <div className="flex h-full flex-col p-4 md:p-8">
                <div className="mx-auto w-full max-w-4xl space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="outline" size="icon" asChild className="rounded-full">
                                <Link href="/admin/guru">
                                    <ArrowLeft className="h-4 w-4" />
                                </Link>
                            </Button>
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">Tambah Guru</h1>
                                <p className="text-sm text-muted-foreground">Isi formulir untuk menambahkan tenaga pengajar baru.</p>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={submit} className="grid gap-6 md:grid-cols-6">
                        {/* Form Section */}
                        <div className="md:col-span-4 space-y-6">
                            <div className="rounded-xl border border-white/40 bg-white/50 p-6 backdrop-blur-xl shadow-sm dark:bg-neutral-900/50">
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div className="sm:col-span-2 space-y-2">
                                        <Label htmlFor="name">Nama Lengkap</Label>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            placeholder="Masukkan nama lengkap"
                                            required
                                            className="bg-white/50 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500/20"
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
                                            placeholder="contoh@sekolah.id"
                                            required
                                            className="bg-white/50 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500/20"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="nip">NIP</Label>
                                        <Input
                                            id="nip"
                                            value={data.nip}
                                            onChange={(e) => setData('nip', e.target.value)}
                                            placeholder="Contoh: 1987..."
                                            required
                                            className="bg-white/50 backdrop-blur-sm focus:ring-2 focus:ring-indigo-500/20"
                                        />
                                        <InputError message={errors.nip} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-white/40 bg-white/50 p-6 backdrop-blur-xl shadow-sm dark:bg-neutral-900/50">
                                <div className="space-y-4">
                                    <div>
                                        <Label className="text-base font-semibold">Tugas Mengajar</Label>
                                        <p className="text-sm text-muted-foreground">Pilih mata pelajaran yang diampu oleh guru ini.</p>
                                    </div>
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
                        </div>

                        {/* Sidebar Action Card */}
                        <div className="md:col-span-2">
                            <div className="sticky top-6 rounded-xl border border-indigo-100 bg-indigo-50/50 p-6 backdrop-blur-xl dark:border-indigo-900/10 dark:bg-indigo-950/20">
                                <div className="mb-4 text-center">
                                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30">
                                        <UserPlus className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-semibold">Simpan Akun</h3>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Akun sistem akan otomatis login dengan password default <strong>"password"</strong>.
                                    </p>
                                </div>
                                <Button type="submit" disabled={processing} className="w-full bg-indigo-600 shadow-md shadow-indigo-500/20 hover:bg-indigo-700">
                                    <Save className="mr-2 h-4 w-4" /> Simpan Guru
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
