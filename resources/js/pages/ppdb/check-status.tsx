import { Head, useForm, Link } from '@inertiajs/react';
import { Search, CheckCircle2, AlertCircle, ArrowLeft, Send } from 'lucide-react';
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
                return { label: 'TERVERIFIKASI', color: 'bg-blue-500', icon: CheckCircle2 };
            case 'accepted':
                return { label: 'DITERIMA', color: 'bg-emerald-500', icon: CheckCircle2 };
            case 'rejected':
                return { label: 'TIDAK DITERIMA', color: 'bg-red-500', icon: AlertCircle };
            default:
                return { label: 'PENDING', color: 'bg-amber-500', icon: AlertCircle };
        }
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-indigo-50 p-6 md:p-12">
            <Head title="Cek Status PPDB" />

            <div className="mx-auto max-w-2xl">
                <Link 
                    href="/" 
                    className="mb-8 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Beranda
                </Link>

                <div className="rounded-3xl border border-white bg-white/70 p-8 shadow-2xl shadow-blue-200/50 backdrop-blur-xl md:p-12">
                    <div className="mb-10 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                            Cek <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Status PPDB</span>
                        </h1>
                        <p className="mt-4 text-lg text-gray-600">
                            Masukkan nomor registrasi Anda untuk melihat perkembangan pendaftaran.
                        </p>
                    </div>

                    <form onSubmit={handleCheck} className="relative mb-12">
                        <Input
                            placeholder="Contoh: REG-2026..."
                            value={searchData.registration_number}
                            onChange={(e) => setSearchData('registration_number', e.target.value)}
                            className="h-16 rounded-2xl border-2 border-gray-100 pl-14 text-lg focus:border-blue-500 focus:ring-0"
                            required
                        />
                        <Search className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-400" />
                        <Button 
                            type="submit" 
                            disabled={searching}
                            className="absolute right-2 top-1/2 h-12 -translate-y-1/2 rounded-xl bg-blue-600 px-6 font-bold hover:bg-blue-700"
                        >
                            {searching ? 'Mengecek...' : 'Cari'}
                        </Button>
                    </form>

                    {registration === null && filters?.registration_number && (
                        <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-red-600 shadow-sm animate-in fade-in slide-in-from-top-4">
                            Nomor registrasi <strong>{filters.registration_number}</strong> tidak ditemukan.
                        </div>
                    )}

                    {registration && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
                            <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                                <div className="absolute right-0 top-0 -mr-8 -mt-8 h-32 w-32 rounded-full bg-blue-50/50" />
                                
                                <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:text-left">
                                    <div className={`flex h-20 w-20 items-center justify-center rounded-2xl shadow-inner ${getStatusConfig(registration.status).color} text-white`}>
                                        {(() => {
                                            const Icon = getStatusConfig(registration.status).icon;
                                            return <Icon className="h-10 w-10" />;
                                        })()}
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-bold uppercase tracking-widest text-gray-400">Status Pendaftaran</div>
                                        <h2 className="mt-1 text-3xl font-black text-gray-900">{registration.name}</h2>
                                        <div className="mt-2 text-lg font-mono font-medium text-blue-600">{registration.registration_number}</div>
                                    </div>
                                    <Badge className={`px-4 py-2 text-sm font-bold shadow-sm ${getStatusConfig(registration.status).color}`}>
                                        {getStatusConfig(registration.status).label}
                                    </Badge>
                                </div>
                            </div>

                            {/* Selective Score Entry */}
                            {isSelective && registration.status === 'verified' && (
                                <div className="rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/30 p-8 md:p-10">
                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-indigo-900">Input Nilai Rerata Seleksi</h3>
                                        <p className="mt-2 text-indigo-700/80">
                                            Berdasarkan ijazah/rapor Anda, masukkan nilai rerata akhir (skala 0-100). 
                                            Data ini digunakan panitia untuk proses pemeringkatan seleksi.
                                        </p>
                                    </div>

                                    <form onSubmit={handleUpdateScore} className="flex flex-col gap-4 md:flex-row md:items-end">
                                        <div className="flex-1">
                                            <label className="mb-2 block text-sm font-bold text-indigo-900">Nilai Rerata</label>
                                            <Input
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                max="100"
                                                placeholder="Contoh: 85.50"
                                                value={scoreData.average_score}
                                                onChange={(e) => setScoreData('average_score', e.target.value)}
                                                className={`h-14 rounded-xl border-indigo-100 text-lg shadow-sm ${errors.average_score ? 'border-red-500' : ''}`}
                                            />
                                            {errors.average_score && (
                                                <p className="mt-1 text-xs font-bold text-red-500">{errors.average_score}</p>
                                            )}
                                        </div>
                                        <Button 
                                            type="submit" 
                                            disabled={updating}
                                            className="h-14 rounded-xl bg-indigo-600 px-8 font-black shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                        >
                                            {updating ? 'Menyimpan...' : (
                                                <>Simpan Nilai <Send className="ml-2 h-4 w-4" /></>
                                            )}
                                        </Button>
                                    </form>
                                    
                                    {registration.average_score && (
                                        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-600">
                                            <CheckCircle2 className="h-4 w-4" /> Nilai saat ini: <strong>{registration.average_score}</strong>
                                        </div>
                                    )}
                                </div>
                            )}

                            {registration.status === 'pending' && (
                                <div className="rounded-2xl bg-amber-50 p-6 text-amber-700">
                                    <p className="flex items-start gap-3 text-sm leading-relaxed">
                                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                                        <span>
                                            Pendaftaran Anda sedang menunggu verifikasi dokumen oleh panitia. 
                                            {isSelective && " Anda baru dapat mengisi nilai seleksi setelah status pendaftaran berubah menjadi TERVERIFIKASI."} 
                                            Harap cek kembali halaman ini secara berkala.
                                        </span>
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
