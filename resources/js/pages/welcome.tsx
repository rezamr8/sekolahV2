import { Head, Link, usePage } from '@inertiajs/react';
import { 
    BookOpen,
    Users,
    CalendarDays,
    Award,
    ArrowRight,
    School,
    GraduationCap,
    Clock,
    LayoutDashboard,
    PieChart,
    ChevronRight,
    FileText,
    Phone,
    Mail,
    MapPin,
    Search,
    Download,
    HelpCircle,
    Info,
    Calendar,
    UserPlus,
    ClipboardCheck,
    Globe,
    CheckCircle2,
    ArrowUpRight
} from 'lucide-react';
import { dashboard, login, register } from '@/routes';
import ppdb from '@/routes/ppdb';


export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-['Lexend',sans-serif] text-[#1E293B] selection:bg-blue-100 selection:text-blue-900">
            <Head title="Portal Akademik Terintegrasi | SekolahV2">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@100..900&display=swap" rel="stylesheet" />
                <meta name="description" content="Portal Pusat Layanan Informasi & Akademik Digital SekolahV2." />
            </Head>

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-[100] w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl transition-all duration-300">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
                    {/* Brand Identity */}
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 group-hover:rotate-6 transition-transform duration-300">
                            <School className="h-5 w-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-[900] leading-none tracking-tight text-slate-900">
                                SEKOLAH<span className="text-blue-600">V2</span>
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1 leading-none">PORTAL AKADEMIK</span>
                        </div>
                    </div>

                    {/* Main Menu */}
                    <nav className="hidden items-center gap-1.5 lg:flex p-1 bg-slate-100/40 rounded-full border border-slate-200/30">
                        <NavMenuItem href="#hero">Beranda</NavMenuItem>
                        <NavMenuItem href="#layanan">Layanan</NavMenuItem>
                        <NavMenuItem href={ppdb.create.url()} isLink highlight>PPDB</NavMenuItem>
                        <NavMenuItem href="#berita">Publikasi</NavMenuItem>
                    </nav>

                    {/* Secondary Actions */}
                    <div className="flex items-center gap-5">
                        {auth.user ? (
                            <Link href={dashboard()} className="flex items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-[11px] font-black text-white hover:bg-black transition-all shadow-lg shadow-slate-950/10 uppercase tracking-widest">
                                <LayoutDashboard className="h-4 w-4" />
                                <span>Dashboard</span>
                            </Link>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link href={login()} className="px-5 py-2.5 text-[11px] font-black text-slate-500 hover:text-blue-600 transition-colors tracking-widest uppercase">LOGIN</Link>
                                <Link href={register()} className="rounded-full bg-orange-500 px-7 py-2.5 text-[11px] font-black text-white hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 tracking-widest uppercase">DAFTAR</Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main>
                {/* Modern Hero with Bento Influence */}
                <section id="hero" className="relative overflow-hidden bg-white px-6 pt-16 pb-20 lg:pt-20 lg:pb-32 border-b border-slate-100">
                    <div className="absolute top-0 left-1/2 h-[800px] w-[1200px] -translate-x-1/2 opacity-20 [mask-image:radial-gradient(closest-side,white,transparent)] pointer-events-none">
                        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px]"></div>
                    </div>

                    <div className="mx-auto max-w-7xl relative z-10">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-7">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8 animate-fade-in-up">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                    </span>
                                    <span className="text-[11px] font-[900] text-blue-700 uppercase tracking-[0.3em]">/// PSI SEKOLAH V2 TERINTEGRASI</span>
                                </div>
                                <h1 className="text-5xl lg:text-7xl font-[950] tracking-[-0.05em] text-slate-900 leading-[0.95] mb-10 drop-shadow-sm uppercase">
                                    SMART<br />
                                    <span className="text-blue-600 block mt-2 tracking-tighter">CAMPUS<span className="text-orange-500">.</span></span>
                                </h1>
                                <p className="text-lg lg:text-xl font-medium text-slate-500 leading-relaxed max-w-xl mb-12 border-l-4 border-blue-600 pl-8">
                                    Ekosistem digital pendidikan masa depan. Satu platform untuk manajemen akademik, pendaftaran siswa, dan kolaborasi pembelajaran.
                                </p>
                                
                                <div className="flex flex-col sm:flex-row items-center gap-4 max-w-2xl">
                                    <div className="relative flex-1 w-full group">
                                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400">
                                            <Search className="h-5 w-5" />
                                        </div>
                                        <input 
                                            type="text" 
                                            placeholder="Cari layanan, jadwal, atau informasi..." 
                                            className="w-full h-[72px] pl-14 pr-6 bg-slate-50 border border-slate-200 rounded-[2rem] text-slate-900 font-bold placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all shadow-inner"
                                        />
                                    </div>
                                    <button className="h-[72px] px-10 bg-slate-950 text-white rounded-[2rem] font-[900] text-sm tracking-[0.2em] hover:bg-black transition-all active:scale-95 shadow-2xl shadow-slate-900/20 whitespace-nowrap">
                                        TEMUKAN
                                    </button>
                                </div>
                                
                                <div className="mt-12 flex flex-wrap items-center gap-10 text-[12px] font-[900] uppercase tracking-[0.25em] text-slate-400">
                                    <span className="text-slate-300">POPULER:</span>
                                    <Link href={ppdb.create.url()} className="flex items-center gap-3 text-blue-600 hover:text-blue-900 transition-colors group">
                                        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        DAFTAR PPDB 2026
                                    </Link>
                                    <Link href={ppdb.checkStatus.url()} className="flex items-center gap-3 text-slate-700 hover:text-blue-600 transition-colors group">
                                        <ClipboardCheck className="h-5 w-5" />
                                        CEK STATUS
                                    </Link>
                                </div>
                            </div>

                            <div className="lg:col-span-5 relative">
                                <div className="relative aspect-square">
                                    {/* Bento Grid Visual Element */}
                                    <div className="grid grid-cols-2 gap-4 h-full animate-float">
                                        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col justify-end">
                                            <Award className="h-12 w-12 text-orange-500 mb-6" />
                                            <span className="text-4xl font-[900] text-foreground">98%</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Kelulusan</span>
                                        </div>
                                        <div className="bg-blue-600 rounded-[4rem] p-8 text-white shadow-2xl shadow-blue-600/30">
                                            <Globe className="h-10 w-10 mb-20 opacity-50" />
                                            <p className="text-lg font-bold leading-tight">Terakreditasi<br/>Internasional</p>
                                        </div>
                                        <div className="col-span-2 bg-slate-900 rounded-[3rem] p-10 flex items-center justify-between group cursor-pointer hover:bg-black transition-colors">
                                            <div>
                                                <h4 className="text-white font-[900] text-2xl tracking-tighter mb-2">SIAKAD MOBILE</h4>
                                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Available on iOS & Android</p>
                                            </div>
                                            <div className="h-14 w-14 rounded-full bg-white/10 flex items-center justify-center text-white transition-transform group-hover:scale-110">
                                                <ChevronRight className="h-6 w-6" />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Decorative Blob */}
                                    <div className="absolute -top-20 -right-20 h-64 w-64 bg-orange-100 rounded-full blur-[100px] opacity-50 -z-10"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Layered Content: Services (Bento Style) */}
                <section id="layanan" className="py-20 px-6 bg-[#F8FAFC]">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
                            <div className="max-w-2xl">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="h-px w-16 bg-blue-600"></div>
                                    <span className="text-[12px] font-[900] text-blue-600 uppercase tracking-[0.5em]">DIGITAL ECOSYSTEM</span>
                                </div>
                                <h2 className="text-5xl lg:text-7xl font-[950] tracking-[-0.04em] text-slate-950 uppercase leading-[0.95]">
                                    LAYANAN <span className="italic font-light text-slate-400">UNGGULAN</span>
                                </h2>
                            </div>
                            <p className="md:max-w-xs text-[11px] font-[900] text-slate-400 leading-relaxed uppercase tracking-[0.25em]">
                                Transformasi pendidikan digital melalui infrastruktur layanan yang cepat, akurat, dan transparan.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
                            {/* PPDB Featured Card */}
                            <div className="md:col-span-8 group cursor-pointer h-full">
                                <Link href={ppdb.create.url()} className="flex flex-col md:flex-row overflow-hidden rounded-[3rem] bg-white border border-slate-200/60 shadow-xl shadow-slate-200/20 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 h-full min-h-[400px]">
                                    <div className="flex-1 p-14 flex flex-col justify-between">
                                        <div>
                                            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[12px] font-black uppercase tracking-widest mb-10">
                                                <CheckCircle2 className="h-4 w-4" />
                                                Penerimaan Baru
                                            </div>
                                            <h3 className="text-4xl lg:text-5xl font-[900] tracking-tighter text-slate-900 mb-8 leading-none uppercase">PPDB ONLINE<br/>2026/2027</h3>
                                            <p className="text-lg font-medium text-slate-500 leading-relaxed max-w-sm mb-12">
                                                Jelajahi potensi masa depanmu di SekolahV2. Proses pendaftaran yang mudah, transparan, dan sepenuhnya digital.
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
                                                <ArrowRight className="h-7 w-7" />
                                            </div>
                                            <span className="text-xs font-[900] uppercase tracking-[0.3em] text-slate-900">Daftar Sekarang</span>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex w-1/3 bg-blue-600 relative items-center justify-center overflow-hidden">
                                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] animate-pulse"></div>
                                        <UserPlus className="h-32 w-32 text-white/20 rotate-12" />
                                    </div>
                                </Link>
                            </div>

                            {/* Secondary Bento Items */}
                            <div className="md:col-span-4 h-full">
                                <BentoItem 
                                    icon={<ClipboardCheck className="h-6 w-6 text-orange-500" />}
                                    title="CEK STATUS"
                                    desc="Pantau hasil seleksi secara real-time."
                                    href={ppdb.checkStatus.url()}
                                    bg="bg-[#FCD34D]"
                                />
                            </div>

                            <div className="md:col-span-4 h-full">
                                <BentoItem 
                                    icon={<GraduationCap className="h-6 w-6 text-blue-600" />}
                                    title="SIAKAD"
                                    desc="Manajemen nilai & presensi kbm."
                                    bg="bg-white"
                                />
                            </div>

                            <div className="md:col-span-4 h-full">
                                <BentoItem 
                                    icon={<LayoutDashboard className="h-6 w-6 text-foreground" />}
                                    title="V-CLASS"
                                    desc="Pembelajaran daring & materi terpusat."
                                    bg="bg-white"
                                />
                            </div>

                            <div className="md:col-span-4 h-full">
                                <BentoItem 
                                    icon={<BookOpen className="h-6 w-6 text-green-600" />}
                                    title="E-LIBRARY"
                                    desc="Akses literasi & jurnal digital."
                                    bg="bg-slate-900"
                                    dark
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Modern Directory */}
                <section id="info" className="py-24 bg-white border-y border-slate-100">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="grid lg:grid-cols-2 gap-24 items-center">
                            <div>
                                <div className="flex items-center gap-3 mb-10">
                                    <div className="h-px w-16 bg-orange-500"></div>
                                    <span className="text-[12px] font-[900] text-orange-600 uppercase tracking-[0.5em]">CAMPUS DIRECTORY</span>
                                </div>
                                <h2 className="text-5xl lg:text-7xl font-[950] tracking-[-0.04em] text-slate-950 uppercase leading-[0.95] mb-12">
                                    PUSAT <span className="text-slate-300">SUMBER</span><br/>INFORMASI<span className="text-blue-600">.</span>
                                </h2>
                                <p className="text-xl font-medium text-slate-500 leading-relaxed max-w-lg mb-12">
                                    Segala dokumen, jadwal kegiatan, dan profil fasilitas sekolah dapat diakses secara terbuka di sini.
                                </p>
                                <Link href="#" className="inline-flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.4em] text-slate-900 hover:text-blue-600 transition-colors group">
                                    EKSPLORASI LENGKAP <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-[3rem] overflow-hidden shadow-3xl shadow-slate-200/40">
                                <InfoBlock icon={<Download />} title="Unduhan" count="240+" />
                                <InfoBlock icon={<Calendar />} title="Agenda" count="12+" />
                                <InfoBlock icon={<School />} title="Fasilitas" count="18+" />
                                <InfoBlock icon={<HelpCircle />} title="Bantuan" count="24/7" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Refined News Feed */}
                <section id="berita" className="bg-[#F8FAFC] py-20 border-b border-slate-100">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="flex items-end justify-between mb-24">
                            <div>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="h-px w-16 bg-blue-600"></div>
                                    <span className="text-[12px] font-[900] text-blue-600 uppercase tracking-[0.5em]">LATEST PUBLICATION</span>
                                </div>
                                <h2 className="text-5xl lg:text-6xl font-[950] tracking-[-0.04em] text-slate-950 uppercase leading-none">Berita & Acara</h2>
                            </div>
                            <Link href="#" className="group hidden md:flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 hover:text-slate-950 transition-colors">
                                ARSIP BERITA 
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {[
                                { cat: "INFO PPDB", title: "Panduan Lengkap Pendaftaran Siswa 2026/2027", date: "02 APR", accent: "blue" },
                                { cat: "AKADEMIK", title: "Hasil Studi Tengah Semester Genap Resmi Dirilis", date: "30 MAR", accent: "orange" },
                                { cat: "EVENT", title: "Workshop Literasi Digital & AI for Education", date: "28 MAR", accent: "slate" }
                            ].map((news, i) => (
                                <NewsCard2 key={i} {...news} isLatest={i === 0} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final Connect with Dark Theme */}
                <section id="kontak" className="py-20 px-6">
                    <div className="mx-auto max-w-7xl">
                        <div className="relative rounded-[4rem] bg-slate-950 p-12 lg:p-24 overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.5)]">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
                            
                            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-24">
                                <div className="max-w-2xl text-center lg:text-left">
                                    <span className="text-[11px] font-[900] text-orange-500 uppercase tracking-[0.6em] mb-10 block">COMMUNICATION HUB</span>
                                    <h2 className="text-7xl lg:text-9xl font-[950] tracking-[-0.05em] text-white leading-[0.85] mb-12">MARI<br/>TERHUBUNG<span className="text-blue-500">.</span></h2>
                                    
                                    <div className="space-y-10 mt-16">
                                        <ContactRow2 icon={<Phone className="h-6 w-6" />} label="PHONE SERVICE" value="+62-22-1234-5678" />
                                        <ContactRow2 icon={<Mail className="h-6 w-6" />} label="EMAIL INQUIRY" value="info@sekolahv2.sch.id" />
                                    </div>
                                </div>
                                
                                <Link
                                    href={ppdb.create.url()}
                                    className="group relative inline-flex items-center gap-8 bg-white text-slate-950 px-16 py-10 rounded-full text-3xl font-[950] tracking-[-0.04em] hover:bg-orange-500 hover:text-white transition-all duration-500 active:scale-95 shadow-3xl shadow-white/5"
                                >
                                    DAFTAR SEKARANG
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white group-hover:bg-white group-hover:text-orange-500 transition-colors">
                                        <ArrowRight className="h-8 w-8 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Premium Footer */}
            <footer className="bg-white pt-20 pb-12 border-t border-slate-100">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-20 mb-32">
                        <div className="lg:col-span-5">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                                    <School className="h-7 w-7" />
                                </div>
                                <span className="text-3xl font-[950] tracking-tighter uppercase text-slate-950">SEKOLAHV2</span>
                            </div>
                            <p className="text-base font-medium text-slate-400 leading-relaxed max-w-sm mb-12 uppercase tracking-wide">
                                Menghadirkan kualitas pendidikan dunia melalui ekosistem digital yang adaptif dan inklusif. Terintegrasi, Profesional, Berkelanjutan.
                            </p>
                        </div>
                        
                        <div className="lg:col-span-7 grid md:grid-cols-3 gap-16">
                            <FooterLinkCol title="Tautan Cepat" links={["Beranda", "Layanan", "Akademik", "Pendaftaran"]} />
                            <FooterLinkCol title="Layanan" links={["E-SIAKAD", "Virtual Class", "E-Library", "Help Desk"]} />
                            <FooterLinkCol title="Aksesibilitas" links={["Kebijakan Privasi", "Syarat Ketentuan", "Peta Situs", "Unduhan"]} />
                        </div>
                    </div>
                    
                    <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-slate-100 gap-8">
                        <p className="text-[11px] font-[900] text-slate-400 uppercase tracking-[0.3em]">
                            © 2026 SEKOLAH V2 DIGITAL SYSTEM. ALL RIGHTS RESERVED.
                        </p>
                        <div className="flex gap-10">
                            {["Instagram", "Twitter", "Youtube", "Linkedin"].map((social) => (
                                <a key={social} href="#" className="text-[10px] font-black text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-[0.2em]">{social}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

{/* Sub-components for better organization & reusability */}

function NavMenuItem({ href, children, highlight = false, isLink = false }: { href: string, children: React.ReactNode, highlight?: boolean, isLink?: boolean }) {
    const Component = isLink ? Link : 'a';

    return (
        <Component 
            href={href as any} 
            className={`px-7 py-3 rounded-full text-[12px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${highlight ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-500 hover:text-slate-900'}`}
        >
            {children}
        </Component>
    );
}

function BentoItem({ icon, title, desc, href = "#", highlight = false, bg = "bg-white", dark = false }: { icon: React.ReactNode, title: string, desc: string, href?: string, highlight?: boolean, bg?: string, dark?: boolean }) {
    return (
        <Link 
            href={href} 
            className={`flex flex-col justify-between p-12 rounded-[3.5rem] ${bg} border border-slate-200/40 shadow-xl shadow-slate-200/10 hover:shadow-2xl hover:shadow-slate-300/30 hover:-translate-y-2 transition-all duration-500 h-full group`}
        >
            <div className={`mb-12 flex h-14 w-14 items-center justify-center rounded-2xl ${dark ? 'bg-white/10 text-white' : 'bg-slate-50 text-foreground'} transition-all group-hover:scale-110 group-hover:rotate-3`}>
                {icon}
            </div>
            <div>
                <h3 className={`mb-4 text-2xl font-[900] tracking-tighter uppercase leading-none ${dark ? 'text-white' : 'text-slate-950'}`}>{title}</h3>
                <p className={`text-sm font-medium leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-400'}`}>{desc}</p>
            </div>
            <div className={`mt-8 flex items-center gap-2 text-[10px] font-[900] uppercase tracking-widest ${dark ? 'text-blue-400' : 'text-blue-600'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                AKSES LAYANAN <ArrowRight className="h-3 w-3" />
            </div>
        </Link>
    );
}

function InfoBlock({ icon, title, count }: { icon: React.ReactNode, title: string, count: string }) {
    return (
        <div className="bg-white p-12 flex flex-col justify-between aspect-square group hover:bg-slate-50 transition-colors">
            <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                {icon}
            </div>
            <div>
                <span className="text-4xl font-[950] text-slate-900 block mb-2">{count}</span>
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">{title}</span>
            </div>
        </div>
    );
}

function NewsCard2({ cat, title, date, accent }: { cat: string, title: string, date: string, accent: string, isLatest?: boolean }) {
    return (
        <div className="group flex flex-col justify-between p-12 bg-white rounded-[3rem] border border-slate-200/50 shadow-xl shadow-slate-200/10 hover:shadow-2xl hover:border-blue-100 transition-all duration-500 h-full min-h-[360px]">
            <div>
                <div className="flex items-center justify-between mb-10">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">{cat}</span>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
                        <CalendarDays className="h-4 w-4" />
                        {date}
                    </div>
                </div>
                <h3 className="text-3xl font-[900] tracking-tighter text-slate-950 leading-[1.05] mb-8 uppercase group-hover:text-blue-600 transition-colors">{title}</h3>
            </div>
            <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 invisible group-hover:visible transition-all">Baca Artikel</span>
                <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowUpRight className="h-5 w-5" />
                </div>
            </div>
        </div>
    );
}

function ContactRow2({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="flex flex-col gap-4 group">
            <span className="text-[10px] font-[900] text-slate-500 uppercase tracking-[0.4em] italic leading-none">{label}</span>
            <div className="flex items-center gap-8">
                <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
                    {icon}
                </div>
                <span className="text-3xl lg:text-4xl font-[950] tracking-tighter text-slate-200 uppercase group-hover:text-white transition-colors">{value}</span>
            </div>
        </div>
    );
}

function FooterLinkCol({ title, links }: { title: string, links: string[] }) {
    return (
        <div>
            <h4 className="text-[11px] font-[900] uppercase tracking-[0.4em] text-slate-900 mb-10 leading-none">{title}</h4>
            <ul className="space-y-5">
                {links.map((link, i) => (
                    <li key={i}>
                        <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-blue-600 hover:translate-x-1 inline-block transition-all uppercase tracking-[0.2em]">{link}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
