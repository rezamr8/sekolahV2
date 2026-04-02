import { Head, Link } from '@inertiajs/react';
import { 
    CheckCircle, 
    ArrowRight, 
    School, 
    ClipboardCheck, 
    Download, 
    MessageCircle, 
    ChevronLeft, 
    CheckCircle2,
    Sparkles,
    ShieldCheck
} from 'lucide-react';

export default function Success({ registration }: { registration: any }) {
    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Lexend',sans-serif] text-[#1E293B]">
            <Head title="Pendaftaran Berhasil | SekolahV2">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap" rel="stylesheet" />
            </Head>

            {/* Simple Header */}
            <header className="w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl py-4 px-10">
                <div className="mx-auto max-w-7xl flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg transition-transform group-hover:rotate-6">
                            <School className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-[900] uppercase tracking-tighter text-slate-950">SEKOLAH<span className="text-blue-600">V2</span></span>
                    </Link>
                    <div className="hidden sm:flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">PPDB ONLINE v2</span>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-8 py-12 lg:py-20 flex flex-col items-center">
                
                {/* Success Animation Container */}
                <div className="relative mb-12">
                    <div className="absolute inset-0 bg-blue-100 rounded-full blur-[60px] opacity-40 -z-10 animate-pulse"></div>
                    <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-blue-600 text-white shadow-2xl shadow-blue-600/30 ring-4 ring-blue-50">
                        <CheckCircle2 className="h-12 w-12" />
                    </div>
                    <div className="absolute -top-2 -right-2 h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <Sparkles className="size-5 text-orange-500" />
                    </div>
                </div>

                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-5xl font-[950] tracking-[-0.05em] text-slate-950 uppercase leading-none mb-4">
                        REGISTRASI <span className="text-blue-600">BERHASIL!</span>
                    </h1>
                    <p className="text-base font-medium text-slate-400 max-w-md mx-auto leading-relaxed italic">
                        Selamat, data {registration.name} telah masuk ke dalam basis data akademik kami untuk periode 2026/2027.
                    </p>
                </div>

                {/* Premium Identity Card */}
                <div className="w-full max-w-2xl bg-white rounded-[4rem] border border-slate-200/60 p-12 lg:p-16 shadow-2xl shadow-slate-200/40 relative overflow-hidden group hover:border-blue-200 transition-all">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                        <ShieldCheck className="size-64 text-slate-900" />
                    </div>

                    <div className="relative z-10 space-y-12">
                        <div className="text-center sm:text-left">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4 block leading-none">NOMOR REGISTRASI RESMI</span>
                            <div className="font-mono text-5xl lg:text-6xl font-black text-blue-600 tracking-[-0.04em] shadow-blue-50 drop-shadow-sm">
                                {registration.registration_number}
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-10 pt-12 border-t border-slate-100">
                            <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">STATUS AWAL</span>
                                <div className="flex items-center gap-3">
                                    <div className="h-3 w-3 rounded-full bg-orange-500 animate-pulse"></div>
                                    <span className="text-sm font-[900] text-slate-950 uppercase tracking-widest">PENDING VERIFICATION</span>
                                </div>
                            </div>
                            <div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">TANGGAL DAFTAR</span>
                                <span className="text-sm font-[900] text-slate-950 uppercase tracking-widest">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Next Steps / CTA Section */}
                <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl">
                    <NextStepCard 
                        icon={<ClipboardCheck />} 
                        title="CEK STATUS" 
                        desc="Pantau hasil verifikasi berkas secara berkala."
                        href={`/ppdb/check-status?registration_number=${registration.registration_number}`}
                        primary
                    />
                    <NextStepCard 
                        icon={<Download />} 
                        title="DOWNLOAD BUKTI" 
                        desc="Unduh kartu pendaftaran resmi dalam format PDF."
                    />
                    <NextStepCard 
                        icon={<MessageCircle />} 
                        title="HUBUNGI KAMI" 
                        desc="Tanyakan bantuan melalui WhatsApp CS Kami."
                    />
                </div>

                <Link href="/" className="mt-20 inline-flex items-center gap-4 text-[11px] font-black text-slate-400 hover:text-slate-950 transition-colors uppercase tracking-[0.5em] group">
                    <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-2" />
                    KEMBALI KE BERANDA
                </Link>
            </main>

            {/* Clean Footer */}
            <footer className="py-16 text-center border-t border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                    © 2026 PPDB SEKOLAH V2 DIGITAL SYSTEM. SEMUA DATA TERENKRIPSI AMAN.
                </p>
            </footer>
        </div>
    );
}

function NextStepCard({ icon, title, desc, href = "#", primary = false }: any) {
    return (
        <Link href={href} className={`flex flex-col p-10 rounded-[2.5rem] border transition-all duration-500 group h-full ${primary ? 'bg-slate-950 border-slate-950 text-white shadow-2xl shadow-slate-950/20 hover:bg-black' : 'bg-white border-slate-200/50 text-slate-950 shadow-lg shadow-slate-200/10 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/10'}`}>
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl mb-8 transition-transform group-hover:scale-110 group-hover:rotate-6 ${primary ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:text-blue-600'}`}>
                {icon}
            </div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-4 leading-none">{title}</h3>
            <p className={`text-xs font-medium leading-relaxed ${primary ? 'text-slate-400' : 'text-slate-400'}`}>{desc}</p>
        </Link>
    );
}
