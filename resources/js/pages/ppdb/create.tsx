import { Head, useForm } from '@inertiajs/react';
import {
    GraduationCap,
    Upload,
    X,
    CheckCircle,
    ArrowRight,
    ArrowLeft,
    Save,
    Send,
    Info,
    User,
    Users,
    School,
    FileText,
    Sparkles,
    Award,
    Calendar,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import type { FormEventHandler } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface FilePreview {
    file: File;
    preview: string;
    name: string;
}

type Step = 'student' | 'parent' | 'school' | 'documents' | 'confirmation';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        nik: '',
        nisn: '',
        tempat_lahir: '',
        tanggal_lahir: '',
        jenis_kelamin: '',
        alamat: '',
        asal_sekolah: '',
        npsn_sekolah_asal: '',
        tahun_lulus: '',
        nama_orang_tua: '',
        telepon: '',
        nomor_hp_orang_tua: '',
        email_orang_tua: '',
        pekerjaan_orang_tua: '',
        ijazah: null as File | null,
        skhun: null as File | null,
        kartu_keluarga: null as File | null,
        akta_kelahiran: null as File | null,
        foto: null as File | null,
    });

    const [currentStep, setCurrentStep] = useState<Step>('student');
    const [filePreviews, setFilePreviews] = useState<
        Record<string, FilePreview>
    >({});

    // Load draft from localStorage on mount
    useEffect(() => {
        const savedDraft = localStorage.getItem('ppdb_draft');
        if (savedDraft) {
            try {
                const draft = JSON.parse(savedDraft);
                // Restore form data (excluding files for now)
                Object.keys(draft).forEach((key) => {
                    if (
                        key !== 'ijazah' &&
                        key !== 'skhun' &&
                        key !== 'kartu_keluarga' &&
                        key !== 'akta_kelahiran' &&
                        key !== 'foto' &&
                        key !== 'currentStep'
                    ) {
                        setData(key as keyof typeof data, draft[key]);
                    }
                });
                // Restore step
                if (draft.currentStep) {
                    setCurrentStep(draft.currentStep);
                }
            } catch (e) {
                console.error('Error loading draft:', e);
            }
        }
    }, []);

    const saveDraft = () => {
        const draftData = {
            name: data.name,
            nik: data.nik,
            nisn: data.nisn,
            tempat_lahir: data.tempat_lahir,
            tanggal_lahir: data.tanggal_lahir,
            jenis_kelamin: data.jenis_kelamin,
            alamat: data.alamat,
            asal_sekolah: data.asal_sekolah,
            npsn_sekolah_asal: data.npsn_sekolah_asal,
            tahun_lulus: data.tahun_lulus,
            nama_orang_tua: data.nama_orang_tua,
            telepon: data.telepon,
            nomor_hp_orang_tua: data.nomor_hp_orang_tua,
            email_orang_tua: data.email_orang_tua,
            pekerjaan_orang_tua: data.pekerjaan_orang_tua,
            currentStep,
        };

        localStorage.setItem('ppdb_draft', JSON.stringify(draftData));

        // Show success message
        alert('Draft berhasil disimpan! Data akan tersimpan di browser Anda.');
    };

    const steps: { id: Step; title: string; number: number }[] = [
        { id: 'student', title: 'Data Diri', number: 1 },
        { id: 'parent', title: 'Orang Tua/Wali', number: 2 },
        { id: 'school', title: 'Riwayat Sekolah', number: 3 },
        { id: 'documents', title: 'Unggah Dokumen', number: 4 },
        { id: 'confirmation', title: 'Konfirmasi', number: 5 },
    ];

    const currentStepIndex = steps.findIndex((step) => step.id === currentStep);
    const progressPercentage = (currentStepIndex / (steps.length - 1)) * 100;

    const handleFileChange = (field: string, file: File | null) => {
        setData(field as keyof typeof data, file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFilePreviews((prev) => ({
                    ...prev,
                    [field]: {
                        file,
                        preview: reader.result as string,
                        name: file.name,
                    },
                }));
            };
            reader.readAsDataURL(file);
        } else {
            setFilePreviews((prev) => {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { [field]: _, ...rest } = prev;

                return rest;
            });
        }
    };

    const removeFile = (field: string) => {
        handleFileChange(field, null);
    };

    const handleNext = () => {
        // Validate current step before proceeding
        if (currentStep === 'student') {
            // Required fields for student step
            const requiredFields = [
                'name',
                'tempat_lahir',
                'tanggal_lahir',
                'jenis_kelamin',
                'nik',
                'alamat',
            ] as const;
            const emptyField = requiredFields.find((field) => !data[field]);

            if (emptyField) {
                // Focus on the first empty field
                const input = document.getElementById(emptyField);
                if (input) {
                    input.focus();
                }
                return;
            }
            setCurrentStep('parent');
        } else if (currentStep === 'parent') {
            // Required fields for parent step
            const requiredFields = [
                'nama_orang_tua',
                'telepon',
            ] as const;
            const emptyField = requiredFields.find((field) => !data[field]);

            if (emptyField) {
                const input = document.getElementById(emptyField);
                if (input) {
                    input.focus();
                }
                return;
            }
            setCurrentStep('school');
        } else if (currentStep === 'school') {
            // Required fields for school step
            const requiredFields = [
                'asal_sekolah',
                'tahun_lulus',
            ] as const;
            const emptyField = requiredFields.find((field) => !data[field]);

            if (emptyField) {
                const input = document.getElementById(emptyField);
                if (input) {
                    input.focus();
                }
                return;
            }
            setCurrentStep('documents');
        } else if (currentStep === 'documents') {
            // Check if all required documents are uploaded
            const requiredDocs = [
                'ijazah',
                'skhun',
                'kartu_keluarga',
                'akta_kelahiran',
                'foto',
            ] as const;
            const missingDoc = requiredDocs.find((doc) => !data[doc]);

            if (missingDoc) {
                alert(
                    'Mohon unggah semua dokumen yang diperlukan sebelum melanjutkan.',
                );
                return;
            }
            setCurrentStep('confirmation');
        }
    };

    const handlePrevious = () => {
        if (currentStep === 'parent') {
            setCurrentStep('student');
        } else if (currentStep === 'school') {
            setCurrentStep('parent');
        } else if (currentStep === 'documents') {
            setCurrentStep('school');
        } else if (currentStep === 'confirmation') {
            setCurrentStep('documents');
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/ppdb/register', {
            onSuccess: () => {
                // Clear draft after successful submission
                localStorage.removeItem('ppdb_draft');
            },
            onError: () => {
                console.log('Error submitting form');
            },
        });
    };

    const renderStudentStep = () => (
        <div className="space-y-6">
            <div className="col-span-full space-y-2">
                <Label
                    htmlFor="name"
                    className="text-base font-bold text-slate-700"
                >
                    Nama Lengkap Sesuai Akta
                    <span className="ml-1 text-red-500">*</span>
                </Label>
                <input
                    id="name"
                    type="text"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    placeholder="Masukkan nama lengkap siswa sesuai akta kelahiran"
                    required
                    autoFocus
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                />
                <InputError message={errors.name} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label
                        htmlFor="tempat_lahir"
                        className="text-base font-bold text-slate-700"
                    >
                        Tempat Lahir
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <input
                        id="tempat_lahir"
                        type="text"
                        value={data.tempat_lahir}
                        onChange={(e) =>
                            setData('tempat_lahir', e.target.value)
                        }
                        placeholder="Kota kelahiran"
                        required
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                    />
                    <InputError message={errors.tempat_lahir} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="tanggal_lahir"
                        className="text-base font-bold text-slate-700"
                    >
                        Tanggal Lahir
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <div className="relative" onClick={() => {
                        const input = document.getElementById('tanggal_lahir') as HTMLInputElement;
                        if (input) {
                            input.showPicker();
                        }
                    }}>
                        <input
                            id="tanggal_lahir"
                            type="date"
                            value={data.tanggal_lahir}
                            onChange={(e) =>
                                setData('tanggal_lahir', e.target.value)
                            }
                            required
                            className="w-full cursor-pointer rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 pr-14 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                        />
                        <Calendar className="absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 text-slate-400 pointer-events-none cursor-pointer" />
                    </div>
                    <InputError message={errors.tanggal_lahir} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="jenis_kelamin"
                        className="text-base font-bold text-slate-700"
                    >
                        Jenis Kelamin
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <select
                        id="jenis_kelamin"
                        value={data.jenis_kelamin}
                        onChange={(e) =>
                            setData('jenis_kelamin', e.target.value)
                        }
                        required
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                    >
                        <option value="">Pilih Jenis Kelamin</option>
                        <option value="L">Laki-laki</option>
                        <option value="P">Perempuan</option>
                    </select>
                    <InputError message={errors.jenis_kelamin} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="nik"
                        className="text-base font-bold text-slate-700"
                    >
                        NIK
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <input
                        id="nik"
                        type="text"
                        value={data.nik}
                        onChange={(e) => setData('nik', e.target.value)}
                        placeholder="16 digit nomor NIK"
                        maxLength={16}
                        required
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                    />
                    <InputError message={errors.nik} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="nisn"
                        className="text-base font-bold text-slate-700"
                    >
                        NISN
                    </Label>
                    <input
                        id="nisn"
                        type="text"
                        value={data.nisn}
                        onChange={(e) => setData('nisn', e.target.value)}
                        placeholder="10 digit nomor NISN"
                        maxLength={10}
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                    />
                    <InputError message={errors.nisn} />
                </div>
            </div>

            <div className="col-span-full space-y-2">
                <Label
                    htmlFor="alamat"
                    className="text-base font-bold text-slate-700"
                >
                    Alamat Tempat Tinggal
                    <span className="ml-1 text-red-500">*</span>
                </Label>
                <textarea
                    id="alamat"
                    value={data.alamat}
                    onChange={(e) => setData('alamat', e.target.value)}
                    placeholder="Nama jalan, RT/RW, Kota, Provinsi, Kode Pos"
                    required
                    rows={4}
                    className="w-full resize-none rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/20"
                />
                <InputError message={errors.alamat} />
            </div>
        </div>
    );

    const renderParentStep = () => (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label
                        htmlFor="nama_orang_tua"
                        className="text-base font-bold text-slate-700"
                    >
                        Nama Orang Tua/Wali
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <input
                        id="nama_orang_tua"
                        type="text"
                        value={data.nama_orang_tua}
                        onChange={(e) =>
                            setData('nama_orang_tua', e.target.value)
                        }
                        placeholder="Nama lengkap orang tua atau wali hukum"
                        required
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/20"
                    />
                    <InputError message={errors.nama_orang_tua} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="pekerjaan_orang_tua"
                        className="text-base font-bold text-slate-700"
                    >
                        Pekerjaan
                    </Label>
                    <input
                        id="pekerjaan_orang_tua"
                        type="text"
                        value={data.pekerjaan_orang_tua}
                        onChange={(e) =>
                            setData('pekerjaan_orang_tua', e.target.value)
                        }
                        placeholder="Misalnya: Guru, PNS, Wiraswasta"
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/20"
                    />
                    <InputError message={errors.pekerjaan_orang_tua} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="telepon"
                        className="text-base font-bold text-slate-700"
                    >
                        Nomor Telepon/WhatsApp
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <input
                        id="telepon"
                        type="tel"
                        value={data.telepon}
                        onChange={(e) => setData('telepon', e.target.value)}
                        placeholder="0812-3456-7890"
                        required
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/20"
                    />
                    <InputError message={errors.telepon} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="nomor_hp_orang_tua"
                        className="text-base font-bold text-slate-700"
                    >
                        Nomor HP Alternatif
                    </Label>
                    <input
                        id="nomor_hp_orang_tua"
                        type="tel"
                        value={data.nomor_hp_orang_tua}
                        onChange={(e) =>
                            setData('nomor_hp_orang_tua', e.target.value)
                        }
                        placeholder="0812-3456-7890"
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/20"
                    />
                    <InputError message={errors.nomor_hp_orang_tua} />
                </div>

                <div className="col-span-full space-y-2">
                    <Label
                        htmlFor="email_orang_tua"
                        className="text-base font-bold text-slate-700"
                    >
                        Alamat Email
                    </Label>
                    <input
                        id="email_orang_tua"
                        type="email"
                        value={data.email_orang_tua}
                        onChange={(e) =>
                            setData('email_orang_tua', e.target.value)
                        }
                        placeholder="contoh@email.com"
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/20"
                    />
                    <InputError message={errors.email_orang_tua} />
                </div>
            </div>
        </div>
    );

    const renderSchoolStep = () => (
        <div className="space-y-6">
            <div className="col-span-full space-y-2">
                <Label
                    htmlFor="asal_sekolah"
                    className="text-base font-bold text-slate-700"
                >
                    Nama Sekolah Asal
                    <span className="ml-1 text-red-500">*</span>
                </Label>
                <input
                    id="asal_sekolah"
                    type="text"
                    value={data.asal_sekolah}
                    onChange={(e) => setData('asal_sekolah', e.target.value)}
                    placeholder="Masukkan nama lengkap sekolah asal"
                    required
                    className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-500/20"
                />
                <InputError message={errors.asal_sekolah} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label
                        htmlFor="npsn_sekolah_asal"
                        className="text-base font-bold text-slate-700"
                    >
                        NPSN Sekolah Asal
                    </Label>
                    <input
                        id="npsn_sekolah_asal"
                        type="text"
                        value={data.npsn_sekolah_asal}
                        onChange={(e) =>
                            setData('npsn_sekolah_asal', e.target.value)
                        }
                        placeholder="8 digit kode NPSN"
                        maxLength={8}
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-500/20"
                    />
                    <InputError message={errors.npsn_sekolah_asal} />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="tahun_lulus"
                        className="text-base font-bold text-slate-700"
                    >
                        Tahun Lulus
                        <span className="ml-1 text-red-500">*</span>
                    </Label>
                    <input
                        id="tahun_lulus"
                        type="number"
                        value={data.tahun_lulus}
                        onChange={(e) => setData('tahun_lulus', e.target.value)}
                        placeholder="2024"
                        min={2000}
                        max={new Date().getFullYear() + 1}
                        required
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-5 py-4 text-base text-slate-900 shadow-sm transition-all focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-500/20"
                    />
                    <InputError message={errors.tahun_lulus} />
                </div>
            </div>
        </div>
    );

    const renderDocumentsStep = () => (
        <div className="space-y-8">
            <div className="flex items-center gap-3 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-4 shadow-sm">
                <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30">
                    <Info className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm font-semibold leading-relaxed text-orange-900">
                    Format yang diterima: PDF, JPG, PNG (Maks 5MB per file)
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {[
                    {
                        field: 'akta_kelahiran',
                        label: 'Akta Kelahiran',
                        icon: '📄',
                        accept: '.pdf,.jpg,.jpeg,.png',
                    },
                    {
                        field: 'ijazah',
                        label: 'Ijazah SD/MI',
                        icon: '🎓',
                        accept: '.pdf,.jpg,.jpeg,.png',
                    },
                    {
                        field: 'skhun',
                        label: 'SKHUN',
                        icon: '📜',
                        accept: '.pdf,.jpg,.jpeg,.png',
                        tooltip: 'Surat Keterangan Hasil Ujian Nasional',
                    },
                    {
                        field: 'kartu_keluarga',
                        label: 'Kartu Keluarga',
                        icon: '👨‍👩‍👧‍👦',
                        accept: '.pdf,.jpg,.jpeg,.png',
                    },
                ].map(({ field, label, icon, accept, tooltip }) => (
                    <div
                        key={field}
                        className="group relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 shadow-sm transition-all hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/10"
                    >
                        <div className="mb-4 flex items-center gap-3">
                            <span className="text-3xl">{icon}</span>
                            <div className="flex items-center gap-2">
                                <p className="text-base font-bold text-slate-700">
                                    {label}
                                    <span className="ml-1 text-red-500">*</span>
                                </p>
                                {tooltip && (
                                    <div className="group/tooltip relative">
                                        <Info className="h-4 w-4 text-slate-400 cursor-help transition-colors group-hover/tooltip:text-indigo-500" />
                                        <div className="absolute left-full top-1/2 z-10 ml-2 hidden -translate-y-1/2 group-hover/tooltip:block">
                                            <div className="w-48 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg">
                                                {tooltip}
                                                <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-slate-900" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {filePreviews[field] ? (
                            <div className="relative flex items-center gap-3 rounded-xl border-2 border-green-300 bg-gradient-to-r from-green-50 to-emerald-50 p-4 shadow-sm">
                                <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/30">
                                    <CheckCircle className="h-5 w-5 text-white" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-bold text-slate-900">
                                        {filePreviews[field].name}
                                    </p>
                                    <p className="text-xs font-semibold text-slate-500">
                                        {(
                                            filePreviews[field].file.size / 1024
                                        ).toFixed(2)}{' '}
                                        KB
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeFile(field)}
                                    className="h-9 w-9 rounded-full bg-white/50 p-0 shadow-sm transition-all hover:bg-red-100 hover:text-red-600 hover:shadow-md"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ) : (
                            <div>
                                <input
                                    id={field}
                                    type="file"
                                    accept={accept}
                                    onChange={(e) =>
                                        handleFileChange(
                                            field,
                                            e.target.files?.[0] || null,
                                        )
                                    }
                                    className="hidden"
                                />
                                <label
                                    htmlFor={field}
                                    className="group/upload flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-white px-4 py-8 text-slate-500 transition-all hover:border-orange-500 hover:bg-gradient-to-br hover:from-orange-50 hover:to-white"
                                >
                                    <div className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-amber-100 shadow-sm transition-all group-hover/upload:scale-110 group-hover/upload:shadow-md">
                                        <Upload className="h-7 w-7 text-orange-600" />
                                    </div>
                                    <span className="text-center text-sm font-semibold leading-relaxed text-slate-600 transition-colors group-hover/upload:text-orange-700">
                                        Seret & lepas file atau{' '}
                                        <span className="text-orange-600 underline decoration-orange-600/50 underline-offset-2">
                                            telusuri
                                        </span>
                                    </span>
                                    <span className="text-xs text-slate-400">
                                        PDF, JPG, PNG (max 5MB)
                                    </span>
                                </label>
                            </div>
                        )}
                        <InputError
                            message={errors[field as keyof typeof errors]}
                        />
                    </div>
                ))}

                {/* Photo Upload Section */}
                <div className="group relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 shadow-sm transition-all hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/10">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="text-3xl">📸</span>
                        <p className="text-base font-bold text-slate-700">
                            Pas Foto 3x4
                            <span className="ml-1 text-red-500">*</span>
                        </p>
                    </div>

                    {filePreviews.foto ? (
                        <div className="group/foto relative mx-auto w-fit">
                            <img
                                src={filePreviews.foto.preview}
                                alt="Preview Foto"
                                className="h-48 w-40 rounded-xl border-2 border-green-300 object-cover shadow-lg shadow-green-500/20 transition-all group-hover/foto:scale-105"
                            />
                            <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60 opacity-0 transition-opacity group-hover/foto:opacity-100">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeFile('foto')}
                                    className="h-10 w-10 rounded-full bg-white/20 p-0 text-white backdrop-blur-sm transition-all hover:bg-white/30 hover:scale-110"
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <input
                                id="foto"
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                onChange={(e) =>
                                    handleFileChange(
                                        'foto',
                                        e.target.files?.[0] || null,
                                    )
                                }
                                className="hidden"
                            />
                            <label
                                htmlFor="foto"
                                className="group/upload flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-white px-4 py-10 text-slate-500 transition-all hover:border-orange-500 hover:bg-gradient-to-br hover:from-orange-50 hover:to-white"
                            >
                                <div className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-amber-100 shadow-sm transition-all group-hover/upload:scale-110 group-hover/upload:shadow-md">
                                    <Upload className="h-8 w-8 text-orange-600" />
                                </div>
                                <span className="text-center text-sm font-semibold leading-relaxed text-slate-600 transition-colors group-hover/upload:text-orange-700">
                                    Seret & lepas foto atau{' '}
                                    <span className="text-orange-600 underline decoration-orange-600/50 underline-offset-2">
                                        telusuri
                                    </span>
                                </span>
                                <span className="text-xs text-slate-400">
                                    JPG, PNG (max 5MB) - Ukuran 3x4
                                </span>
                            </label>
                        </div>
                    )}
                    <InputError message={errors.foto} />
                </div>
            </div>
        </div>
    );

    const renderConfirmationStep = () => (
        <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border-2 border-gradient-to-r from-green-200 to-emerald-200 bg-gradient-to-r from-green-50 to-emerald-50 p-6 shadow-lg shadow-green-500/10">
                <div className="flex gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/30">
                        <Info className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h4 className="mb-2 text-lg font-bold text-green-900">
                            Pernyataan Kebenaran Data
                        </h4>
                        <p className="text-sm leading-relaxed text-green-800">
                            Dengan menekan tombol kirim, Anda menyatakan bahwa
                            semua data yang diberikan adalah benar dan sah
                            sesuai dengan dokumen asli yang dimiliki. Data palsu
                            dapat menyebabkan pembatalan penerimaan.
                        </p>
                    </div>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-xl">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30">
                        <Award className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        Ringkasan Pendaftaran
                    </h4>
                </div>

                <div className="grid grid-cols-1 gap-5 rounded-xl bg-white/50 p-6 backdrop-blur-sm">
                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Nama Lengkap:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {data.name || '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">NIK:</div>
                        <div className="text-right font-mono font-bold text-slate-900">
                            {data.nik || '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Tempat, Tanggal Lahir:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {data.tempat_lahir || '-'}, {data.tanggal_lahir || '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">Jenis Kelamin:</div>
                        <div className="text-right font-bold text-slate-900">
                            {data.jenis_kelamin === 'L'
                                ? 'Laki-laki'
                                : data.jenis_kelamin === 'P'
                                  ? 'Perempuan'
                                  : '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            NISN:
                        </div>
                        <div className="text-right font-mono font-bold text-slate-900">
                            {data.nisn || '-'}
                        </div>
                    </div>

                    <div className="col-span-full my-4 border-t border-slate-200" />

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Sekolah Asal:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {data.asal_sekolah || '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Tahun Lulus:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {data.tahun_lulus || '-'}
                        </div>
                    </div>

                    <div className="col-span-full my-4 border-t border-slate-200" />

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Nama Orang Tua/Wali:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {data.nama_orang_tua || '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Nomor Telepon:
                        </div>
                        <div className="text-right font-mono font-bold text-slate-900">
                            {data.telepon || '-'}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Alamat Email:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {data.email_orang_tua || '-'}
                        </div>
                    </div>

                    <div className="col-span-full my-4 border-t border-slate-200" />

                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                        <div className="font-semibold text-slate-500">
                            Dokumen Terlampir:
                        </div>
                        <div className="text-right font-bold text-slate-900">
                            {filePreviews.akta_kelahiran
                                ? '✓ Akta Kelahiran'
                                : '✗ Akta Kelahiran'}
                            {filePreviews.ijazah ? ' ✓ Ijazah' : ' ✗ Ijazah'}
                            {filePreviews.skhun ? ' ✓ SKHUN' : ' ✗ SKHUN'}
                            {filePreviews.kartu_keluarga
                                ? ' ✓ Kartu Keluarga'
                                : ' ✗ Kartu Keluarga'}
                            {filePreviews.foto ? ' ✓ Foto' : ' ✗ Foto'}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 font-sans text-slate-900 antialiased">
            <Head title="Sistem Pendaftaran Siswa Baru (PPDB)" />

            {/* Animated Background Elements */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-40 -right-40 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br from-indigo-400/10 to-purple-400/10 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-gradient-to-tr from-purple-400/10 to-pink-400/10 blur-3xl animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-br from-pink-400/5 to-orange-400/5 blur-3xl animation-delay-4000" />
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="mx-auto max-w-5xl">
                    {/* Header Section */}
                    <div className="mb-12 text-center">
                        <div className="mb-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 p-3 shadow-lg shadow-indigo-500/30">
                            <GraduationCap className="h-10 w-10 text-white" />
                        </div>
                        <h1 className="mb-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                            Pendaftaran Siswa Baru
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-slate-600">
                            Bergabunglah bersama kami untuk masa depan yang
                            cerah. Isi formulir di bawah ini dengan lengkap dan
                            benar.
                        </p>
                    </div>

                    {/* Progress Steps */}
                    <div className="mb-12">
                        <div className="relative mb-6 flex items-center justify-between">
                            <div className="absolute top-1/2 left-0 -z-10 h-2 w-full -translate-y-1/2 overflow-hidden rounded-full bg-gradient-to-r from-slate-200 via-slate-200 to-slate-200 shadow-inner">
                                <div
                                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-700 ease-out"
                                    style={{
                                        width: `${progressPercentage}%`,
                                    }}
                                />
                            </div>

                            {steps.map((step) => {
                                const isActive = step.id === currentStep;
                                const isCompleted =
                                    steps.findIndex(
                                        (s) => s.id === currentStep,
                                    ) >
                                    steps.findIndex((s) => s.id === step.id);

                                return (
                                    <div
                                        key={step.id}
                                        className="relative flex flex-col items-center gap-3"
                                    >
                                        <div
                                            className={`relative flex size-14 items-center justify-center rounded-full font-bold text-white shadow-lg transition-all duration-500 ${
                                                isActive
                                                    ? 'scale-110 bg-gradient-to-br from-indigo-500 to-purple-500 shadow-indigo-500/50 ring-4 ring-indigo-100'
                                                    : isCompleted
                                                      ? 'bg-gradient-to-br from-indigo-500 to-purple-500 shadow-purple-500/30'
                                                      : 'bg-slate-200 text-slate-500 shadow-sm'
                                            }`}
                                        >
                                            {isCompleted ? (
                                                <CheckCircle className="h-6 w-6" />
                                            ) : (
                                                <span className="text-lg">
                                                    {step.number}
                                                </span>
                                            )}
                                            {isActive && (
                                                <div className="absolute -inset-1 animate-ping rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-20" />
                                            )}
                                        </div>
                                        <span
                                            className={`hidden text-xs font-bold tracking-wide sm:block ${
                                                isActive
                                                    ? 'text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text'
                                                    : isCompleted
                                                      ? 'text-indigo-600'
                                                      : 'text-slate-400'
                                            }`}
                                        >
                                            {step.title}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="flex items-center justify-center gap-2">
                            <Sparkles className="h-4 w-4 text-purple-500" />
                            <p className="text-center text-sm font-semibold text-slate-600">
                                Langkah {currentStepIndex + 1} dari{' '}
                                {steps.length}
                                <span className="ml-2 text-purple-600">
                                    ({
                                        steps[currentStepIndex].title
                                    })
                                </span>
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={
                            currentStep === 'confirmation'
                                ? submit
                                : (e) => e.preventDefault()
                        }
                        encType="multipart/form-data"
                    >
                        <div className="space-y-8">
                            <div className="overflow-hidden rounded-2xl border-0 bg-white/70 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                                <div className="relative overflow-hidden border-b border-gradient-to-r from-transparent via-indigo-100 to-transparent bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-8">
                                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5" />
                                    <div className="relative">
                                        <h2 className="flex items-center gap-3 text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                            {currentStep === 'student' && (
                                                <div className="flex rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 p-2.5 shadow-lg shadow-indigo-500/30">
                                                    <User className="h-6 w-6 text-white" />
                                                </div>
                                            )}
                                            {currentStep === 'parent' && (
                                                <div className="flex rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 p-2.5 shadow-lg shadow-purple-500/30">
                                                    <Users className="h-6 w-6 text-white" />
                                                </div>
                                            )}
                                            {currentStep === 'school' && (
                                                <div className="flex rounded-xl bg-gradient-to-br from-pink-500 to-orange-500 p-2.5 shadow-lg shadow-pink-500/30">
                                                    <School className="h-6 w-6 text-white" />
                                                </div>
                                            )}
                                            {currentStep === 'documents' && (
                                                <div className="flex rounded-xl bg-gradient-to-br from-orange-500 to-red-500 p-2.5 shadow-lg shadow-orange-500/30">
                                                    <FileText className="h-6 w-6 text-white" />
                                                </div>
                                            )}
                                            {currentStep === 'confirmation' && (
                                                <div className="flex rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 p-2.5 shadow-lg shadow-green-500/30">
                                                    <Award className="h-6 w-6 text-white" />
                                                </div>
                                            )}
                                            {steps[currentStepIndex].title}
                                        </h2>
                                        {currentStep === 'student' && (
                                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                                Mohon berikan informasi identitas
                                                legal yang akurat sesuai dengan
                                                dokumen resmi.
                                            </p>
                                        )}
                                        {currentStep === 'parent' && (
                                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                                Informasi orang tua atau wali
                                                yang sah untuk keperluan
                                                komunikasi.
                                            </p>
                                        )}
                                        {currentStep === 'school' && (
                                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                                Data riwayat sekolah asal untuk
                                                verifikasi kelulusan.
                                            </p>
                                        )}
                                        {currentStep === 'documents' && (
                                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                                Unggah dokumen yang diperlukan
                                                dalam format PDF, JPG, atau PNG
                                                (Maks 5MB per file).
                                            </p>
                                        )}
                                        {currentStep === 'confirmation' && (
                                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                                Tinjau kembali semua data yang
                                                telah diisi sebelum
                                                mengirimkan pendaftaran.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="p-8">
                                    {currentStep === 'student' &&
                                        renderStudentStep()}
                                    {currentStep === 'parent' &&
                                        renderParentStep()}
                                    {currentStep === 'school' &&
                                        renderSchoolStep()}
                                    {currentStep === 'documents' &&
                                        renderDocumentsStep()}
                                    {currentStep === 'confirmation' &&
                                        renderConfirmationStep()}
                                </div>
                            </div>

                            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6 backdrop-blur-sm sm:flex-row">
                                <Button
                                    type="button"
                                    size="lg"
                                    onClick={handlePrevious}
                                    variant="outline"
                                    disabled={currentStep === 'student'}
                                    className="w-full border-2 border-slate-300 bg-white/50 text-slate-600 shadow-lg backdrop-blur-sm transition-all hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-indigo-500/20 disabled:opacity-50 sm:w-auto"
                                >
                                    <ArrowLeft className="mr-2 h-5 w-5" />
                                    Sebelumnya
                                </Button>

                                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                                    {currentStep !== 'confirmation' && (
                                        <>
                                            <Button
                                                type="button"
                                                size="lg"
                                                variant="outline"
                                                onClick={saveDraft}
                                                className="border-2 border-indigo-400 bg-white/50 text-indigo-600 shadow-lg backdrop-blur-sm transition-all hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-indigo-500/20 sm:w-auto"
                                            >
                                                <Save className="mr-2 h-5 w-5" />
                                                Simpan Draft
                                            </Button>

                                            <Button
                                                type="button"
                                                size="lg"
                                                onClick={handleNext}
                                                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30 transition-all hover:from-indigo-600 hover:to-purple-600 hover:shadow-indigo-500/50 hover:scale-105 sm:w-auto"
                                            >
                                                Selanjutnya
                                                <ArrowRight className="ml-2 h-5 w-5" />
                                            </Button>
                                        </>
                                    )}

                                    {currentStep === 'confirmation' && (
                                        <Button
                                            type="submit"
                                            size="lg"
                                            disabled={processing}
                                            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/30 transition-all hover:from-green-600 hover:to-emerald-600 hover:shadow-green-500/50 hover:scale-105 sm:w-auto"
                                        >
                                            {processing ? (
                                                <>
                                                    <svg
                                                        className="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <circle
                                                            className="opacity-25"
                                                            cx="12"
                                                            cy="12"
                                                            r="10"
                                                            stroke="currentColor"
                                                            strokeWidth="4"
                                                        ></circle>
                                                        <path
                                                            className="opacity-75"
                                                            fill="currentColor"
                                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                        ></path>
                                                    </svg>
                                                    Sedang Mengirim...
                                                </>
                                            ) : (
                                                <>
                                                    Kirim Pendaftaran
                                                    <Send className="ml-2 h-5 w-5" />
                                                </>
                                            )}
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </form>

                    {/* Footer */}
                    <div className="mt-16 overflow-hidden rounded-2xl border border-gradient-to-r from-transparent via-slate-200 to-transparent bg-white/50 backdrop-blur-sm shadow-lg">
                        <div className="flex flex-col items-center justify-between gap-6 p-8 md:flex-row">
                            <div className="flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30">
                                    <GraduationCap className="h-6 w-6 text-white" />
                                </div>
                                <p className="text-sm font-semibold text-slate-600">
                                    © 2025 Sekolah Kami. Hak Cipta Dilindungi.
                                </p>
                            </div>
                            <div className="flex gap-6">
                                <a
                                    href="#"
                                    className="text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
                                >
                                    Kebijakan Privasi
                                </a>
                                <a
                                    href="#"
                                    className="text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
                                >
                                    Syarat & Ketentuan
                                </a>
                                <a
                                    href="#"
                                    className="text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
                                >
                                    Hubungi Kami
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
