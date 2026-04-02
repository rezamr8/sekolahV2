import { Head, useForm, Link } from '@inertiajs/react';
import { Search, CheckCircle2, AlertCircle, ArrowLeft, Send, School, Sparkles, ClipboardCheck, Info, MapPin, User, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface Registration {
    id: number;
    registration_number: string;
    name: string;
    status: 'pending' | 'verified' | 'accepted' | 'rejected';
    average_score: number | null;
}

interface Props {
    registration?: Registration | null;
    isSelective: boolean;
    filters?: {
        registration_number?: string;
    };
}

export default function CheckStatus({ registration, isSelective, filters }: Props) {
    const { data: searchData, setData: setSearchData, post: checkStatus, processing: searching } = useForm({
        registration_number: filters?.registration_number || '',
    });

    const { data: scoreData, setData: setScoreData, post: updateScore, processing: updating, errors } = useForm({
        average_score: registration?.average_score?.toString() || '',
    });

    const handleCheck = (e: React.FormEvent) => {
        e.preventDefault();
        checkStatus('/ppdb/check-status');
    };

    const handleUpdateScore = (e: React.FormEvent) => {
        e.preventDefault();
        if (registration) {
            updateScore(`/ppdb/update-score/${registration.id}`);
        }
    };

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'verified':
                return { label: 'TERVERIFIKASI', color: 'bg-blue-600', icon: CheckCircle2, text: 'text-blue-600', bg: 'bg-blue-50' };
            case 'accepted':
                return { label: 'DITERIMA', color: 'bg-green-600', icon: CheckCircle2, text: 'text-green-600', bg: 'bg-green-50' };
            case 'rejected':
                return { label: 'TIDAK DITERIMA', color: 'bg-red-600', icon: AlertCircle, text: 'text-red-600', bg: 'bg-red-50' };
            default:
                return { label: 'PENDING', color: 'bg-orange-500', icon: AlertCircle, text: 'text-orange-600', bg: 'bg-orange-50' };
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Lexend',sans-serif] text-[#1E293B]">
            <Head title="Cek Status Pendaftaran | SekolahV2">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap" rel="stylesheet" />
            </Head>

            {/* Premium Header */}
            <header className="sticky top-0 z-[100] w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg transition-transform group-hover:rotate-6">
                            <School className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-[900] uppercase tracking-tighter text-slate-950">SEKOLAH<span className="text-blue-600">V2</span></span>
                    </Link>
                    <Link href="/" className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-950 transition-colors group">
                        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                        BERANDA
                    </Link>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-12 lg:py-16 text-center">
                <div className="mb-12 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6">
                        <span className="text-[9px] font-[900] text-blue-700 uppercase tracking-[0.2em]">PPDB SERVICE</span>
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-[950] tracking-[-0.04em] text-slate-950 uppercase leading-none mb-4">
                        CEK STATUS <span className="text-blue-600">PENDAFTARAN.</span>
                    </h1>
                    <p className="text-sm lg:text-base font-medium text-slate-400 max-w-md mx-auto leading-relaxed">
                        Pantau riwayat dan perkembangan proses pendaftaran Anda hanya dengan memasukkan nomor registrasi resmi.
                    </p>
                </div>

                {/* Big Search Input */}
                <div className="relative max-w-2xl mx-auto mb-24 group">
                    <form onSubmit={handleCheck} className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="relative flex-1 w-full">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-blue-600 transition-colors">
                                <Search className="h-6 w-6" />
                            </div>
                            <input 
                                type="text"
                                placeholder="Masukkan Nomor Registrasi (REG-2026-XXXX)"
                                value={searchData.registration_number}
                                onChange={(e) => setSearchData('registration_number', e.target.value)}
                                className="w-full h-[88px] pl-16 pr-8 bg-white border-2 border-slate-100 rounded-[2.5rem] text-xl font-black text-slate-950 placeholder:text-slate-300 outline-none focus:border-blue-600 focus:ring-8 focus:ring-blue-100 transition-all shadow-xl shadow-slate-200/40 uppercase tracking-widest"
                                required
                            />
                        </div>
                        <button 
                            type="submit"
                            disabled={searching}
                            className="h-[88px] px-12 bg-slate-950 text-white rounded-[2.5rem] font-black text-sm tracking-[0.3em] hover:bg-black transition-all active:scale-95 shadow-2xl shadow-slate-900/20 whitespace-nowrap"
                        >
                            {searching ? 'MENCARI...' : 'CARI DATA'}
                        </button>
                    </form>
                    
                    {registration === null && filters?.registration_number && (
                        <div className="mt-8 flex items-center justify-center gap-3 text-red-500 font-black text-[11px] uppercase tracking-widest border border-red-100 bg-red-50/50 py-4 rounded-full">
                            <AlertCircle className="size-4" />
                            Data "{filters.registration_number}" tidak ditemukan. Silakan periksa kembali.
                        </div>
                    )}
                </div>

                {registration && (
                    <div className="text-left space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-700">
                        {/* Result Card */}
                        <div className="bg-white rounded-[4rem] border border-slate-200/60 p-12 lg:p-16 shadow-2xl shadow-slate-200/40 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                                <ClipboardCheck className="size-48 text-slate-900" />
                            </div>

                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12 relative z-10">
                                <div className="flex items-center gap-10">
                                    <div className={`flex h-24 w-24 items-center justify-center rounded-[2rem] shadow-xl ${getStatusConfig(registration.status).color} text-white`}>
                                        {(() => {
                                            const Icon = getStatusConfig(registration.status).icon;
                                            return <Icon className="h-10 w-10" />;
                                        })()}
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-3 block">PENDAFTAR TERVERIFIKASI</span>
                                        <h2 className="text-5xl font-[950] tracking-[-0.04em] text-slate-950 uppercase leading-none mb-4">{registration.name}</h2>
                                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-mono font-bold tracking-widest">
                                            {registration.registration_number}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center md:items-end gap-4">
                                    <Badge className={`px-8 py-4 rounded-full text-xs font-black tracking-[0.3em] shadow-lg ${getStatusConfig(registration.status).color} text-white`}>
                                        {getStatusConfig(registration.status).label}
                                    </Badge>
                                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest text-right">Terakhir Diperbarui: Baru Saja</span>
                                </div>
                            </div>

                            {/* Selective Score Section */}
                            {isSelective && registration.status === 'verified' && (
                                <div className="mt-16 pt-16 border-t border-slate-100">
                                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                                        <div>
                                            <div className="flex items-center gap-3 mb-6">
                                                <Sparkles className="size-6 text-blue-600" />
                                                <h3 className="text-2xl font-[950] tracking-tighter uppercase text-slate-950">Input Nilai Seleksi</h3>
                                            </div>
                                            <p className="text-base font-medium text-slate-400 leading-relaxed max-w-sm mb-0">
                                                Lengkapi data rerata nilai ijazah/rapor Anda untuk proses pemeringkatan seleksi otomatis. Skala 0 - 100.
                                            </p>
                                        </div>
                                        
                                        <form onSubmit={handleUpdateScore} className="flex flex-col sm:flex-row items-center gap-4">
                                            <div className="relative flex-1 w-full">
                                                <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-300">
                                                    <GraduationCap className="h-5 w-5" />
                                                </div>
                                                <input 
                                                    type="number"
                                                    step="0.01"
                                                    min="0"
                                                    max="100"
                                                    placeholder="Contoh: 88.50"
                                                    value={scoreData.average_score}
                                                    onChange={(e) => setScoreData('average_score', e.target.value)}
                                                    className="w-full h-[72px] pl-16 pr-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] text-lg font-[900] text-slate-950 outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all font-mono"
                                                    required
                                                />
                                            </div>
                                            <button 
                                                type="submit" 
                                                disabled={updating}
                                                className="h-[72px] px-10 bg-blue-600 text-white rounded-[2.5rem] font-black text-xs tracking-[0.2em] hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-600/30 whitespace-nowrap"
                                            >
                                                {updating ? 'MENYIMPAN...' : 'SIMPAN NILAI'}
                                            </button>
                                        </form>
                                    </div>
                                    
                                    {errors.average_score && (
                                        <p className="mt-4 text-[10px] font-black text-red-500 uppercase tracking-widest">{errors.average_score}</p>
                                    )}

                                    {registration.average_score && (
                                        <div className="mt-8 flex items-center gap-3 text-[10px] font-black text-green-600 uppercase tracking-[0.3em] bg-green-50 w-fit px-6 py-3 rounded-full">
                                            <CheckCircle2 className="size-4" />
                                            NILAI TERVERIFIKASI: <span className="text-sm font-mono">{registration.average_score}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {registration.status === 'pending' && (
                                <div className="mt-16 pt-16 border-t border-slate-100">
                                    <div className="flex items-start gap-6 p-10 rounded-[2.5rem] bg-orange-50/50 border border-orange-100">
                                        <AlertCircle className="size-6 text-orange-500 mt-1" />
                                        <div className="text-left">
                                            <h4 className="text-base font-black text-orange-950 uppercase tracking-widest mb-2">Informasi Verifikasi</h4>
                                            <p className="text-sm font-medium text-orange-600 italic leading-relaxed">
                                                Pendaftaran Anda sedang menunggu pemeriksaan dokumen fisik dan digital oleh tim panitia. 
                                                Harap cek halaman ini secara berkala untuk pembaruan status.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Tips */}
                        <div className="grid md:grid-cols-3 gap-8">
                            <InfoCard icon={<Info />} title="Butuh Bantuan?" value="Hubungi Panitia" />
                            <InfoCard icon={<Phone />} title="Layanan WhatsApp" value="+62 812-XXXX-XXXX" />
                            <InfoCard icon={<Mail />} title="Email Resmi" value="ppdb@sekolahv2.sch.id" />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

function InfoCard({ icon, title, value }: any) {
    return (
        <div className="bg-white rounded-[2rem] border border-slate-200/50 p-8 shadow-sm group hover:border-blue-100 transition-colors">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-400 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {icon}
            </div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-2 block">{title}</span>
            <span className="text-xs font-black text-slate-800 uppercase tracking-widest">{value}</span>
        </div>
    );
}
