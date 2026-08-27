import { Head, useForm, Link } from '@inertiajs/react';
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
    ChevronRight,
    ClipboardCheck,
    Briefcase,
    Phone,
    Mail,
    Search,
    MapPin,
    CheckCircle2,
    Shield,
    Clock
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
        alert('Draft berhasil disimpan secara lokal di browser Anda.');
    };

    const steps: { id: Step; title: string; number: number; icon: React.ReactNode }[] = [
        { id: 'student', title: 'Data Diri', number: 1, icon: <User className="size-5" /> },
        { id: 'parent', title: 'Orang Tua', number: 2, icon: <Users className="size-5" /> },
        { id: 'school', title: 'Pendidikan', number: 3, icon: <School className="size-5" /> },
        { id: 'documents', title: 'Berkas', number: 4, icon: <FileText className="size-5" /> },
        { id: 'confirmation', title: 'Review', number: 5, icon: <ClipboardCheck className="size-5" /> },
    ];

    const currentStepIndex = steps.findIndex((step) => step.id === currentStep);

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
                const { [field]: _, ...rest } = prev;

                return rest;
            });
        }
    };

    const removeFile = (field: string) => {
        handleFileChange(field, null);
    };

    const handleNext = () => {
        if (currentStep === 'student') {
            const requiredFields = ['name', 'tempat_lahir', 'tanggal_lahir', 'jenis_kelamin', 'nik', 'alamat'] as const;

            if (requiredFields.some(f => !data[f])) {
return alert('Harap lengkapi semua isian wajib pada Data Diri');
}

            setCurrentStep('parent');
        } else if (currentStep === 'parent') {
            const requiredFields = ['nama_orang_tua', 'telepon'] as const;

            if (requiredFields.some(f => !data[f])) {
return alert('Harap lengkapi semua isian wajib pada Data Orang Tua');
}

            setCurrentStep('school');
        } else if (currentStep === 'school') {
            const requiredFields = ['asal_sekolah', 'tahun_lulus'] as const;

            if (requiredFields.some(f => !data[f])) {
return alert('Harap lengkapi semua isian wajib pada Riwayat Sekolah');
}

            setCurrentStep('documents');
        } else if (currentStep === 'documents') {
            setCurrentStep('confirmation');
        }
    };

    const handlePrevious = () => {
        const stepMap: Record<string, Step> = {
            parent: 'student',
            school: 'parent',
            documents: 'school',
            confirmation: 'documents',
        };

        if (stepMap[currentStep]) {
setCurrentStep(stepMap[currentStep]);
}
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/ppdb/register', {
            onSuccess: () => {
                localStorage.removeItem('ppdb_draft');
            },
            onError: (errs) => {
                console.log('Error', errs);
                alert("Mohon periksa kembali isian Anda. Ada beberapa kesalahan input.");
            },
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Lexend',sans-serif] text-[#1E293B]">
            <Head title="Pendaftaran Peserta Didik Baru (PPDB) | SekolahV2">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap" rel="stylesheet" />
            </Head>

            {/* Premium Progress Header */}
            <div className="sticky top-0 z-[100] w-full border-b border-slate-200/60 bg-white/90 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between gap-6">
                    <Link href="/" className="flex items-center gap-2 group shrink-0">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg transition-transform group-hover:rotate-6">
                            <School className="h-4 w-4" />
                        </div>
                        <span className="hidden sm:inline text-xs font-[900] uppercase tracking-tighter text-slate-950">SEKOLAH<span className="text-blue-600">V2</span></span>
                    </Link>

                    <nav className="flex items-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar py-1">
                        {steps.map((s, idx) => {
                            const isCompleted = idx < currentStepIndex;
                            const isActive = s.id === currentStep;

                            return (
                                <div key={s.id} className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10 scale-105' : isCompleted ? 'bg-green-50 text-green-600' : 'text-slate-400'}`}>
                                        <div className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-black ${isActive ? 'bg-white text-blue-600' : isCompleted ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                            {isCompleted ? <CheckCircle2 className="h-3 w-3" /> : s.number}
                                        </div>
                                        <span className="text-[9px] font-[900] uppercase tracking-[0.1em]">{s.title}</span>
                                    </div>
                                    {idx < steps.length - 1 && <ChevronRight className="h-3 w-3 text-slate-200" />}
                                </div>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-1 shrink-0">
                        <button onClick={saveDraft} className="flex items-center gap-2 px-3 py-1.5 text-[9px] font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest whitespace-nowrap">
                            <Save className="size-3.5" />
                            <span className="hidden lg:inline">Draft</span>
                        </button>
                    </div>
                </div>
            </div>

            <main className="mx-auto max-w-5xl px-6 py-12 lg:py-16">
                <div className="grid lg:grid-cols-12 gap-12 items-start">

                    {/* Form Side */}
                    <div className="lg:col-span-8">
                        <div className="mb-12">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px w-8 bg-blue-600"></div>
                                <span className="text-[9px] font-[900] text-blue-600 uppercase tracking-[0.4em]">PPDB 2026/2027</span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-[950] tracking-[-0.04em] text-slate-950 uppercase leading-[0.9] mb-3">
                                {steps[currentStepIndex].title} <span className="text-slate-300 italic font-medium">REGISTRASI</span>
                            </h1>
                            <p className="text-sm lg:text-base font-medium text-slate-400 max-w-md">
                                Pastikan data yang Anda masukkan akurat sesuai dengan dokumen identitas resmi yang berlaku.
                            </p>
                        </div>

                        <form onSubmit={submit} className="bg-white rounded-[3rem] border border-slate-200/60 p-10 lg:p-14 shadow-2xl shadow-slate-200/40">
                            {currentStep === 'student' && <StudentForm data={data} setData={setData} errors={errors} />}
                            {currentStep === 'parent' && <ParentForm data={data} setData={setData} errors={errors} />}
                            {currentStep === 'school' && <SchoolForm data={data} setData={setData} errors={errors} />}
                            {currentStep === 'documents' && <DocumentsForm data={data} handleFileChange={handleFileChange} removeFile={removeFile} filePreviews={filePreviews} errors={errors} />}
                            {currentStep === 'confirmation' && <ConfirmationReview data={data} filePreviews={filePreviews} />}

                            <div className="mt-16 flex items-center justify-between pt-10 border-t border-slate-100">
                                {currentStep !== 'student' ? (
                                    <button
                                        type="button"
                                        onClick={handlePrevious}
                                        className="flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 hover:text-slate-950 transition-colors group"
                                    >
                                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-2" />
                                        KEMBALI
                                    </button>
                                ) : <div />}

                                {currentStep === 'confirmation' ? (
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="relative group overflow-hidden flex items-center gap-4 bg-orange-500 px-12 py-6 rounded-full text-sm font-[950] text-white tracking-[0.2em] shadow-2xl shadow-orange-500/30 hover:bg-orange-600 transition-all active:scale-95 disabled:opacity-50"
                                    >
                                        {processing ? (
                                            <span className="flex items-center gap-2"><Clock className="animate-spin size-4" /> MENGIRIM...</span>
                                        ) : (
                                            <>
                                                SUBMIT PENDAFTARAN
                                                <Send className="size-4" />
                                            </>
                                        )}
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        className="flex items-center gap-4 bg-slate-950 px-10 py-5 rounded-full text-[11px] font-black text-white tracking-[0.3em] shadow-2xl shadow-slate-950/20 hover:bg-black transition-all active:scale-95 group"
                                    >
                                        LANJUTKAN
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Sidebar Info */}
                    <div className="lg:col-span-4 lg:sticky lg:top-36 space-y-8">
                        <div className="bg-slate-950 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-slate-900/30">
                            <Info className="size-10 text-blue-500 mb-8" />
                            <h3 className="text-xl font-[900] tracking-tighter uppercase mb-4">Informasi Penting</h3>
                            <div className="space-y-6">
                                <InfoItem text="Siapkan NIK dan NISN siswa untuk validasi data." />
                                <InfoItem text="Pastikan foto & berkas dalam format JPG/PNG/PDF (Maks 5MB)." />
                                <InfoItem text="Seluruh proses pendaftaran ini gratis tanpa dipungut biaya." />
                            </div>
                        </div>

                        <div className="bg-white rounded-[2.5rem] border border-slate-200/60 p-10 shadow-xl shadow-slate-200/10">
                            <Shield className="size-10 text-orange-500 mb-8" />
                            <h3 className="text-xl font-[900] tracking-tighter uppercase mb-4 text-slate-950">Butuh Bantuan?</h3>
                            <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8">Informasi lebih lanjut hubungi Helpdesk kami:</p>
                            <div className="space-y-4">
                                <HelpLink icon={<Phone className="size-4" />} text="+62 22 1234 5678" />
                                <HelpLink icon={<Mail className="size-4" />} text="ppdb@sekolahv2.sch.id" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

{/* Refined Form Parts */ }

function StudentForm({ data, setData, errors }: any) {
    return (
        <div className="space-y-12">
            <PremiumInput
                id="name"
                label="Nama Lengkap Sesuai Akta"
                icon={<User className="size-5" />}
                placeholder="Masukkan nama lengkap pendaftar"
                value={data.name}
                error={errors.name}
                onChange={(e: any) => setData('name', e.target.value)}
                required
            />
            <div className="grid md:grid-cols-2 gap-10">
                <PremiumInput
                    id="nik"
                    label="Nomor Induk Kependudukan (NIK)"
                    icon={<Shield className="size-5" />}
                    placeholder="16 Digit NIK"
                    maxLength={16}
                    value={data.nik}
                    error={errors.nik}
                    onChange={(e: any) => setData('nik', e.target.value)}
                    required
                />
                <PremiumInput
                    id="nisn"
                    label="NISN (Opsional)"
                    icon={<GraduationCap className="size-5" />}
                    placeholder="10 Digit NISN"
                    maxLength={10}
                    value={data.nisn}
                    error={errors.nisn}
                    onChange={(e: any) => setData('nisn', e.target.value)}
                />
            </div>
            <div className="grid md:grid-cols-2 gap-10">
                <PremiumInput
                    id="tempat_lahir"
                    label="Tempat Lahir"
                    icon={<MapPin className="size-5" />}
                    placeholder="Kota kelahiran"
                    value={data.tempat_lahir}
                    error={errors.tempat_lahir}
                    onChange={(e: any) => setData('tempat_lahir', e.target.value)}
                    required
                />
                <PremiumInput
                    id="tanggal_lahir"
                    label="Tanggal Lahir"
                    icon={<Calendar className="size-5" />}
                    type="date"
                    value={data.tanggal_lahir}
                    error={errors.tanggal_lahir}
                    onChange={(e: any) => setData('tanggal_lahir', e.target.value)}
                    required
                />
            </div>
            <div className="space-y-4">
                <Label className="text-[11px] font-[950] text-slate-400 uppercase tracking-[0.3em]">Jenis Kelamin</Label>
                <div className="grid grid-cols-2 gap-4">
                    <button type="button" onClick={() => setData('jenis_kelamin', 'L')} className={`p-6 rounded-3xl border-2 transition-all font-black text-xs tracking-widest ${data.jenis_kelamin === 'L' ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-blue-200'}`}>LAKI-LAKI</button>
                    <button type="button" onClick={() => setData('jenis_kelamin', 'P')} className={`p-6 rounded-3xl border-2 transition-all font-black text-xs tracking-widest ${data.jenis_kelamin === 'P' ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-blue-200'}`}>PEREMPUAN</button>
                </div>
                <InputError message={errors.jenis_kelamin} />
            </div>
            <div className="space-y-4">
                <Label htmlFor="alamat" className="text-[11px] font-[950] text-slate-400 uppercase tracking-[0.3em]">Alamat Lengkap</Label>
                <textarea
                    id="alamat"
                    value={data.alamat}
                    onChange={(e) => setData('alamat', e.target.value)}
                    className="w-full min-h-[160px] p-8 rounded-[2rem] bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all font-medium text-slate-900 outline-none"
                    placeholder="Nama jalan, RT/RW, Kota, Kode Pos..."
                />
                <InputError message={errors.alamat} />
            </div>
        </div>
    );
}

function ParentForm({ data, setData, errors }: any) {
    return (
        <div className="space-y-12">
            <PremiumInput
                id="nama_orang_tua"
                label="Nama Orang Tua / Wali"
                icon={<User className="size-5" />}
                placeholder="Nama Lengkap Ayah/Ibu/Wali"
                value={data.nama_orang_tua}
                error={errors.nama_orang_tua}
                onChange={(e: any) => setData('nama_orang_tua', e.target.value)}
                required
            />
            <div className="grid md:grid-cols-2 gap-10">
                <PremiumInput
                    id="telepon"
                    label="Nomor WhatsApp"
                    icon={<Phone className="size-5" />}
                    placeholder="0812..."
                    value={data.telepon}
                    error={errors.telepon}
                    onChange={(e: any) => setData('telepon', e.target.value)}
                    required
                />
                <PremiumInput
                    id="pekerjaan_orang_tua"
                    label="Pekerjaan"
                    icon={<Briefcase className="size-5" />}
                    placeholder="PNS, Wiraswasta, dll"
                    value={data.pekerjaan_orang_tua}
                    error={errors.pekerjaan_orang_tua}
                    onChange={(e: any) => setData('pekerjaan_orang_tua', e.target.value)}
                />
            </div>
            <PremiumInput
                id="email_orang_tua"
                label="Email (Opsional)"
                icon={<Mail className="size-5" />}
                placeholder="orangtua@email.com"
                type="email"
                value={data.email_orang_tua}
                error={errors.email_orang_tua}
                onChange={(e: any) => setData('email_orang_tua', e.target.value)}
            />
        </div>
    );
}

function SchoolForm({ data, setData, errors }: any) {
    return (
        <div className="space-y-12">
            <PremiumInput
                id="asal_sekolah"
                label="Sekolah Asal"
                icon={<School className="size-5" />}
                placeholder="Nama SD / MI Asal"
                value={data.asal_sekolah}
                error={errors.asal_sekolah}
                onChange={(e: any) => setData('asal_sekolah', e.target.value)}
                required
            />
            <div className="grid md:grid-cols-2 gap-10">
                <PremiumInput
                    id="npsn_sekolah_asal"
                    label="NPSN Sekolah Asal"
                    icon={<Info className="size-5" />}
                    placeholder="8 Digit NPSN"
                    maxLength={8}
                    value={data.npsn_sekolah_asal}
                    error={errors.npsn_sekolah_asal}
                    onChange={(e: any) => setData('npsn_sekolah_asal', e.target.value)}
                />
                <PremiumInput
                    id="tahun_lulus"
                    label="Tahun Lulus"
                    icon={<Calendar className="size-5" />}
                    type="number"
                    placeholder="2026"
                    value={data.tahun_lulus}
                    error={errors.tahun_lulus}
                    onChange={(e: any) => setData('tahun_lulus', e.target.value)}
                    required
                />
            </div>
        </div>
    );
}

function DocumentsForm({ data, handleFileChange, removeFile, filePreviews, errors }: any) {
    const docs = [
        { field: 'foto', label: 'Pas Foto 3x4 (Warna)', icon: <User /> },
        { field: 'akta_kelahiran', label: 'Akta Kelahiran', icon: <FileText /> },
        { field: 'kartu_keluarga', label: 'Kartu Keluarga', icon: <Users /> },
        { field: 'ijazah', label: 'Ijazah / Ket. Lulus', icon: <Award /> },
        { field: 'skhun', label: 'SKHUN / SHUN', icon: <FileText /> },
    ];

    return (
        <div className="grid sm:grid-cols-2 gap-8">
            {docs.map((d) => (
                <div key={d.field} className="space-y-4">
                    <Label className="text-[11px] font-[950] text-slate-400 uppercase tracking-[0.3em]">{d.label}</Label>
                    <div className="relative group">
                        {filePreviews[d.field] ? (
                            <div className="relative overflow-hidden rounded-[2rem] border-2 border-green-500 bg-green-50 p-6 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white shrink-0 shadow-lg shadow-green-500/20">
                                        <CheckCircle2 className="size-6" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs font-black text-green-950 truncate">{filePreviews[d.field].name}</p>
                                        <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest mt-1">Berkas Terunggah</p>
                                    </div>
                                </div>
                                <button type="button" onClick={() => removeFile(d.field)} className="text-green-500 hover:text-red-500 transition-colors p-2"><X className="size-5" /></button>
                            </div>
                        ) : (
                            <label className="flex flex-col items-center justify-center gap-6 p-10 rounded-[2rem] bg-slate-50 border-2 border-dashed border-slate-200 cursor-pointer hover:bg-white hover:border-blue-600 group transition-all group-hover:shadow-2xl group-hover:shadow-blue-600/5">
                                <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => handleFileChange(d.field, e.target.files?.[0] || null)} />
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-400 group-hover:text-blue-600 shadow-sm transition-all group-hover:scale-110 group-hover:rotate-6">
                                    <Upload className="size-7" />
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-900 transition-colors">Telusuri Dokumen</p>
                                    <p className="text-[9px] font-bold text-slate-300 mt-2">JPG, PNG, PDF (Maks 5MB)</p>
                                </div>
                            </label>
                        )}
                    </div>
                    <InputError message={errors[d.field]} />
                </div>
            ))}
        </div>
    );
}

function ConfirmationReview({ data, filePreviews }: any) {
    return (
        <div className="space-y-16">
            <div className="bg-blue-50/50 rounded-[2.5rem] p-10 border border-blue-100">
                <div className="flex items-center gap-4 mb-8">
                    <Sparkles className="size-6 text-blue-600" />
                    <h3 className="text-xl font-[900] tracking-tighter uppercase text-slate-950">Review Akhir Data</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                    <ReviewSection title="Siswa" items={[
                        { label: 'Nama', value: data.name },
                        { label: 'NIK', value: data.nik },
                        { label: 'Lahir', value: `${data.tempat_lahir}, ${data.tanggal_lahir}` }
                    ]} />
                    <ReviewSection title="Kontak" items={[
                        { label: 'Wali', value: data.nama_orang_tua },
                        { label: 'HP', value: data.telepon },
                        { label: 'Sekolah', value: data.asal_sekolah }
                    ]} />
                </div>
            </div>

            <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                    <Info className="size-5 text-orange-500" />
                </div>
                <p className="text-sm font-medium text-slate-600 leading-relaxed italic">
                    Dengan mengeklik tombol submit di bawah, saya menyatakan bahwa seluruh data yang diunggah adalah benar adanya dan siap menanggung risiko apabila dikemudian hari ditemukan ketidaksesuaian data.
                </p>
            </div>
        </div>
    );
}

{/* Shared Premium Elements */ }

function PremiumInput({ id, label, icon, error, ...props }: any) {
    return (
        <div className="space-y-4 group">
            <Label htmlFor={id} className="text-[11px] font-[950] text-slate-400 uppercase tracking-[0.3em] group-focus-within:text-blue-600 transition-colors">{label}</Label>
            <div className="relative">
                <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none text-slate-300 group-focus-within:text-blue-600 transition-colors">
                    {icon}
                </div>
                <input
                    id={id}
                    className="w-full h-[72px] pl-20 pr-8 bg-slate-50 border-2 border-slate-100 rounded-[2rem] text-slate-950 font-bold placeholder:text-slate-300 outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all"
                    {...props}
                />
            </div>
            {error && <InputError message={error} />}
        </div>
    );
}

function ReviewSection({ title, items }: any) {
    return (
        <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600">{title}</h4>
            <div className="space-y-4">
                {items.map((it: any, i: number) => (
                    <div key={i} className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{it.label}</span>
                        <span className="text-base font-[900] text-slate-900 truncate">{it.value || '-'}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function InfoItem({ text }: { text: string }) {
    return (
        <div className="flex gap-4">
            <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="size-4 text-blue-500" />
            </div>
            <p className="text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-wider">{text}</p>
        </div>
    );
}

function HelpLink({ icon, text }: any) {
    return (
        <div className="flex items-center gap-4 group cursor-pointer">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                {icon}
            </div>
            <span className="text-xs font-black text-slate-600 group-hover:text-slate-950 transition-colors uppercase tracking-widest">{text}</span>
        </div>
    );
}
