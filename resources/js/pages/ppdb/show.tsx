import { Head, Link, useForm } from '@inertiajs/react';
import {
    FileText,
    Download,
    Eye,
    AlertCircle,
    CheckCircle,
    XCircle,
    RotateCcw,
    Pencil,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

export default function Show({ registration }: { registration: any }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'PPDB Registration', href: '/admin/ppdb' },
        {
            title: registration.registration_number,
            href: `/admin/ppdb/${registration.id}`,
        },
    ];

    const { post: postVerify, processing: verifying } = useForm();
    const { post: postAccept, processing: accepting } = useForm();
    const { post: postReject, processing: rejecting } = useForm();
    const { post: postReset, processing: resetting } = useForm();

    const handleVerify = () => {
        postVerify(`/admin/ppdb/${registration.id}/verify`);
    };

    const handleAccept = () => {
        if (confirm('Apakah Anda yakin ingin MENERIMA calon siswa ini? Ini akan membuat akun pengguna siswa.')) {
            postAccept(`/admin/ppdb/${registration.id}/accept`);
        }
    };

    const handleReject = () => {
        if (confirm('Apakah Anda yakin ingin MENOLAK pendaftaran ini?')) {
            postReject(`/admin/ppdb/${registration.id}/reject`);
        }
    };

    const handleReset = () => {
        if (confirm('Apakah Anda yakin ingin mengatur ulang status ke PENDING? Ini akan menghapus data akademik terkait jika sudah pernah diterima.')) {
            postReset(`/admin/ppdb/${registration.id}/reset-status`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head
                title={`Registration Details - ${registration.registration_number}`}
            />

            <div className="mx-auto flex h-full flex-1 flex-col gap-4 overflow-x-auto p-4 md:max-w-4xl">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Registration Details
                    </h1>
                    <div className="flex gap-2">
                        <Button variant="outline" asChild>
                            <Link href={`/admin/ppdb/${registration.id}/edit`}>
                                <Pencil className="mr-2 h-4 w-4" /> Edit
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/admin/ppdb">Back to List</Link>
                        </Button>
                        
                        {registration.status !== 'pending' && (
                            <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={handleReset} 
                                disabled={resetting}
                                title="Reset to Pending"
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        )}

                        {registration.status === 'pending' && (
                            <div className="flex gap-2">
                                <Button 
                                    variant="destructive" 
                                    onClick={handleReject} 
                                    disabled={rejecting}
                                    className="bg-red-500 hover:bg-red-600"
                                >
                                    <XCircle className="mr-2 h-4 w-4" /> Reject
                                </Button>
                                <Button onClick={handleVerify} disabled={verifying}>
                                    Verify Documents
                                </Button>
                            </div>
                        )}
                        
                        {registration.status === 'verified' && (
                            <div className="flex gap-2">
                                <Button 
                                    variant="destructive" 
                                    onClick={handleReject} 
                                    disabled={rejecting}
                                    className="bg-red-500 hover:bg-red-600"
                                >
                                    <XCircle className="mr-2 h-4 w-4" /> Reject
                                </Button>
                                <Button
                                    onClick={handleAccept}
                                    disabled={accepting}
                                    className="bg-green-600 hover:bg-green-700"
                                >
                                    Accept Student
                                </Button>
                            </div>
                        )}
                    </div>
                </div>

                <Card className="border-gray-200 bg-white shadow-sm">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-gray-900">
                                    {registration.name}
                                </CardTitle>
                                <CardDescription className="text-gray-500 uppercase">
                                    {registration.registration_number}
                                </CardDescription>
                            </div>
                            <Badge
                                variant={
                                    registration.status === 'accepted'
                                        ? 'default'
                                        : registration.status === 'rejected'
                                          ? 'destructive'
                                          : registration.status === 'verified'
                                            ? 'secondary'
                                            : 'outline'
                                }
                                className="px-3 py-1"
                            >
                                {registration.status.toUpperCase()}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    NIK
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.nik}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    NISN
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.nisn || '-'}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    Tempat Lahir
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.tempat_lahir}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    Tanggal Lahir
                                </span>
                                <span className="font-medium text-gray-900">
                                    {new Date(
                                        registration.tanggal_lahir,
                                    ).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2 md:col-span-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    Alamat Lengkap
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.alamat}
                                </span>
                            </div>

                            <div className="my-2 md:col-span-2">
                                <Separator className="bg-gray-200" />
                            </div>

                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    Asal Sekolah
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.asal_sekolah}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    Nama Orang Tua
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.nama_orang_tua}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    No Telepon / WhatsApp
                                </span>
                                <span className="font-medium text-gray-900">
                                    {registration.telepon}
                                </span>
                            </div>
                            <div className="flex flex-col gap-1 border-b border-gray-200 pb-2">
                                <span className="text-xs text-gray-500 uppercase">
                                    Application Date
                                </span>
                                <span className="font-medium text-gray-900">
                                    {new Date(
                                        registration.created_at,
                                    ).toLocaleString()}
                                </span>
                            </div>
                        </div>

                        <div className="my-4 md:col-span-2">
                            <Separator className="bg-gray-200" />
                        </div>

                        <div className="md:col-span-2">
                            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                                <FileText className="h-5 w-5 text-blue-600" />
                                Berkas Persyaratan
                            </h3>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {[
                                    { key: 'ijazah', label: 'Ijazah SD/MI' },
                                    { key: 'skhun', label: 'SKHUN' },
                                    {
                                        key: 'kartu_keluarga',
                                        label: 'Kartu Keluarga',
                                    },
                                    {
                                        key: 'akta_kelahiran',
                                        label: 'Akta Kelahiran',
                                    },
                                ].map(({ key, label }) => {
                                    const media = registration.media?.find(
                                        (m: any) => m.collection_name === key,
                                    );

                                    return (
                                        <Card
                                            key={key}
                                            className="border-gray-200 bg-white transition-shadow hover:shadow-md"
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1">
                                                        <p className="mb-1 text-sm font-medium text-gray-900">
                                                            {label}
                                                        </p>
                                                        {media ? (
                                                            <div className="flex items-center gap-2 text-xs text-green-600">
                                                                <CheckCircle className="h-3 w-3" />
                                                                <span>
                                                                    Terverifikasi
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center gap-2 text-xs text-amber-600">
                                                                <AlertCircle className="h-3 w-3" />
                                                                <span>
                                                                    Belum
                                                                    diupload
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    {media && (
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            asChild
                                                            className="flex-shrink-0"
                                                        >
                                                            <a
                                                                href={
                                                                    media.original_url
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <Download className="h-4 w-4" />
                                                            </a>
                                                        </Button>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}

                                <Card className="border-gray-200 bg-white transition-shadow hover:shadow-md">
                                    <CardContent className="p-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1">
                                                <p className="mb-1 text-sm font-medium text-gray-900">
                                                    Pas Foto 3x4
                                                </p>
                                                {registration.media?.find(
                                                    (m: any) =>
                                                        m.collection_name ===
                                                        'foto',
                                                ) ? (
                                                    <div className="flex items-center gap-2 text-xs text-green-600">
                                                        <CheckCircle className="h-3 w-3" />
                                                        <span>
                                                            Terverifikasi
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-2 text-xs text-amber-600">
                                                        <AlertCircle className="h-3 w-3" />
                                                        <span>
                                                            Belum diupload
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            {registration.media?.find(
                                                (m: any) =>
                                                    m.collection_name ===
                                                    'foto',
                                            ) && (
                                                <div className="flex gap-1">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        asChild
                                                        className="flex-shrink-0"
                                                    >
                                                        <a
                                                            href={
                                                                registration.media.find(
                                                                    (m: any) =>
                                                                        m.collection_name ===
                                                                        'foto',
                                                                ).original_url
                                                            }
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </a>
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        asChild
                                                        className="flex-shrink-0"
                                                    >
                                                        <a
                                                            href={
                                                                registration.media.find(
                                                                    (m: any) =>
                                                                        m.collection_name ===
                                                                        'foto',
                                                                ).original_url
                                                            }
                                                            download
                                                        >
                                                            <Download className="h-4 w-4" />
                                                        </a>
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {registration.status === 'accepted' && (
                            <div className="mt-8 rounded-lg border-green-200 bg-green-50 p-4 text-center">
                                <div className="font-medium text-green-800">
                                    ✨ Student User Account Setup Complete ✨
                                </div>
                                <p className="mt-1 text-sm text-green-700">
                                    The registrant has been enrolled and an
                                    official user account is actively managing
                                    this student.
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
