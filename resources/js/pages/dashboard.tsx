import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import {
    Users,
    UserPlus,
    GraduationCap,
    BookOpen,
    TrendingUp,
    Calendar,
    Award,
    Activity,
    Bell,
    Search,
    LogOut,
    Settings,
    Home,
    UserCircle,
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="space-y-8 md:space-y-10 w-full max-w-7xl mx-auto">
                {/* Header Section */}
                    <div className="overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 ring-1 ring-black/5">
                        <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-8">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5" />
                            <div className="relative">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                            Dashboard Sekolah
                                        </h1>
                                        <p className="mt-2 text-lg text-slate-600">
                                            Selamat datang di sistem manajemen sekolah
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                                            <Home className="h-6 w-6 text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <StatCard
                            icon={<Users className="h-7 w-7" />}
                            title="Total Siswa"
                            value="1,234"
                            change="+12%"
                            changeType="positive"
                            color="blue"
                        />
                        <StatCard
                            icon={<GraduationCap className="h-7 w-7" />}
                            title="Total Guru"
                            value="87"
                            change="+3%"
                            changeType="positive"
                            color="indigo"
                        />
                        <StatCard
                            icon={<BookOpen className="h-7 w-7" />}
                            title="Kelas Aktif"
                            value="42"
                            change="0%"
                            changeType="neutral"
                            color="purple"
                        />
                        <StatCard
                            icon={<UserPlus className="h-7 w-7" />}
                            title="PPDB Baru"
                            value="156"
                            change="+24%"
                            changeType="positive"
                            color="pink"
                        />
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Recent Activity - Takes 2 columns */}
                        <div className="lg:col-span-2">
                            <ContentCard
                                icon={<Activity className="h-6 w-6" />}
                                title="Aktivitas Terbaru"
                                subtitle="Update terkini dari sistem"
                            >
                                <div className="space-y-4">
                                    <ActivityItem
                                        type="registration"
                                        title="Pendaftaran Siswa Baru"
                                        description="Ahmad Rizky telah mendaftar di kelas 7A"
                                        time="5 menit yang lalu"
                                        color="blue"
                                    />
                                    <ActivityItem
                                        type="academic"
                                        title="Nilai Telah Dipublikasikan"
                                        description="Nilai Ujian Tengah Semester kelas 8B"
                                        time="1 jam yang lalu"
                                        color="indigo"
                                    />
                                    <ActivityItem
                                        type="event"
                                        title="Rapat Orang Tua"
                                        description="Jadwal rapat orang tua kelas 9 tanggal 25"
                                        time="3 jam yang lalu"
                                        color="purple"
                                    />
                                    <ActivityItem
                                        type="achievement"
                                        title="Prestasi Siswa"
                                        description="Sarah Amalia memenangkan lomba matematika"
                                        time="1 hari yang lalu"
                                        color="pink"
                                    />
                                </div>
                            </ContentCard>
                        </div>

                        {/* Sidebar Content */}
                        <div className="space-y-6">
                            {/* Upcoming Events */}
                            <ContentCard
                                icon={<Calendar className="h-6 w-6" />}
                                title="Agenda Mendatang"
                                subtitle="Jadwal kegiatan sekolah"
                            >
                                <div className="space-y-3">
                                    <EventCard
                                        date="25"
                                        month="Jan"
                                        title="Rapat Orang Tua"
                                        time="09:00 - 11:00"
                                        location="Aula Utama"
                                        color="blue"
                                    />
                                    <EventCard
                                        date="28"
                                        month="Jan"
                                        title="Ujian Tengah Semester"
                                        time="08:00 - 12:00"
                                        location="Ruang Kelas"
                                        color="indigo"
                                    />
                                    <EventCard
                                        date="05"
                                        month="Feb"
                                        title="Libur Semester"
                                        time="Semua hari"
                                        location="-
                    "
                                        color="purple"
                                    />
                                </div>
                            </ContentCard>

                            {/* Quick Actions */}
                            <ContentCard
                                icon={<Settings className="h-6 w-6" />}
                                title="Aksi Cepat"
                                subtitle="Tindakan umum"
                            >
                                <div className="grid gap-3">
                                    <QuickAction
                                        icon={<UserPlus className="h-5 w-5" />}
                                        label="Tambah Siswa"
                                        color="blue"
                                    />
                                    <QuickAction
                                        icon={<GraduationCap className="h-5 w-5" />}
                                        label="Tambah Guru"
                                        color="indigo"
                                    />
                                    <QuickAction
                                        icon={<BookOpen className="h-5 w-5" />}
                                        label="Buat Kelas"
                                        color="purple"
                                    />
                                </div>
                            </ContentCard>
                        </div>
                    </div>

                    {/* Top Performers */}
                    <ContentCard
                        icon={<Award className="h-6 w-6" />}
                        title="Siswa Berprestasi"
                        subtitle="Peringkat tertinggi semester ini"
                    >
                        <div className="grid gap-4 md:grid-cols-3">
                            <PerformerCard
                                rank={1}
                                name="Sarah Amalia"
                                class="9A"
                                score="98.5"
                                avatar="SA"
                            />
                            <PerformerCard
                                rank={2}
                                name="Muhammad Rizki"
                                class="9A"
                                score="97.2"
                                avatar="MR"
                            />
                            <PerformerCard
                                rank={3}
                                name="Alya Putri"
                                class="9B"
                                score="96.8"
                                avatar="AP"
                            />
                        </div>
                    </ContentCard>
                </div>
        </AppLayout>
    );
}

// Stat Card Component
function StatCard({
    icon,
    title,
    value,
    change,
    changeType,
    color,
}: {
    icon: React.ReactNode;
    title: string;
    value: string;
    change: string;
    changeType: 'positive' | 'negative' | 'neutral';
    color: 'blue' | 'indigo' | 'purple' | 'pink';
}) {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600 shadow-blue-500/30',
        indigo: 'from-indigo-500 to-indigo-600 shadow-indigo-500/30',
        purple: 'from-purple-500 to-purple-600 shadow-purple-500/30',
        pink: 'from-pink-500 to-pink-600 shadow-pink-500/30',
    };

    const bgClasses = {
        blue: 'from-blue-50 to-blue-100/50',
        indigo: 'from-indigo-50 to-indigo-100/50',
        purple: 'from-purple-50 to-purple-100/50',
        pink: 'from-pink-50 to-pink-100/50',
    };

    return (
        <div className="group relative overflow-hidden rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 p-6 shadow-lg shadow-slate-200/50 transition-all hover:border-opacity-100 hover:shadow-xl">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-500">
                        {title}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                        {value}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                        <div
                            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                changeType === 'positive'
                                    ? 'bg-green-100 text-green-700'
                                    : changeType === 'negative'
                                      ? 'bg-red-100 text-red-700'
                                      : 'bg-slate-100 text-slate-700'
                            }`}
                        >
                            {changeType === 'positive' && (
                                <TrendingUp className="h-3 w-3" />
                            )}
                            {change}
                        </div>
                    </div>
                </div>
                <div
                    className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${colorClasses[color]} shadow-lg`}
                >
                    <div className="text-white">{icon}</div>
                </div>
            </div>
        </div>
    );
}

// Content Card Component
function ContentCard({
    icon,
    title,
    subtitle,
    children,
}: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    children: React.ReactNode;
}) {
    return (
        <div className="overflow-hidden rounded-3xl border-2 border-slate-200 bg-white/80 backdrop-blur-xl shadow-xl shadow-slate-200/50 ring-1 ring-black/5">
            <div className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white p-6">
                <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/30">
                        <div className="text-white">{icon}</div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">
                            {title}
                        </h3>
                        <p className="text-sm text-slate-500">{subtitle}</p>
                    </div>
                </div>
            </div>
            <div className="p-6">{children}</div>
        </div>
    );
}

// Activity Item Component
function ActivityItem({
    type,
    title,
    description,
    time,
    color,
}: {
    type: 'registration' | 'academic' | 'event' | 'achievement';
    title: string;
    description: string;
    time: string;
    color: 'blue' | 'indigo' | 'purple' | 'pink';
}) {
    const colorClasses = {
        blue: 'bg-blue-100 text-blue-600 border-blue-200',
        indigo: 'bg-indigo-100 text-indigo-600 border-indigo-200',
        purple: 'bg-purple-100 text-purple-600 border-purple-200',
        pink: 'bg-pink-100 text-pink-600 border-pink-200',
    };

    const iconMap = {
        registration: <UserPlus className="h-4 w-4" />,
        academic: <BookOpen className="h-4 w-4" />,
        event: <Calendar className="h-4 w-4" />,
        achievement: <Award className="h-4 w-4" />,
    };

    return (
        <div className="group flex gap-4 rounded-2xl border-2 border-slate-100 bg-slate-50/50 p-4 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md">
            <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl border-2 ${colorClasses[color]}`}
            >
                {iconMap[type]}
            </div>
            <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="mt-1 text-sm text-slate-600">{description}</p>
                <p className="mt-2 text-xs text-slate-400">{time}</p>
            </div>
        </div>
    );
}

// Event Card Component
function EventCard({
    date,
    month,
    title,
    time,
    location,
    color,
}: {
    date: string;
    month: string;
    title: string;
    time: string;
    location: string;
    color: 'blue' | 'indigo' | 'purple' | 'pink';
}) {
    const colorClasses = {
        blue: 'bg-blue-500 shadow-blue-500/30',
        indigo: 'bg-indigo-500 shadow-indigo-500/30',
        purple: 'bg-purple-500 shadow-purple-500/30',
        pink: 'bg-pink-500 shadow-pink-500/30',
    };

    return (
        <div className="group flex gap-3 rounded-2xl border-2 border-slate-100 bg-slate-50/50 p-3 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md">
            <div
                className={`flex shrink-0 flex-col items-center justify-center rounded-xl ${colorClasses[color]} px-3 py-2 text-white shadow-lg`}
            >
                <span className="text-lg font-bold">{date}</span>
                <span className="text-xs font-medium">{month}</span>
            </div>
            <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="mt-1 text-xs text-slate-600">
                    🕒 {time} • 📍 {location}
                </p>
            </div>
        </div>
    );
}

// Quick Action Component
function QuickAction({
    icon,
    label,
    color,
}: {
    icon: React.ReactNode;
    label: string;
    color: 'blue' | 'indigo' | 'purple';
}) {
    const colorClasses = {
        blue: 'hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700',
        indigo: 'hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700',
        purple: 'hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700',
    };

    return (
        <button
            className={`flex w-full items-center gap-3 rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3 text-left font-semibold text-slate-700 transition-all ${colorClasses[color]}`}
        >
            <div className="text-slate-600">{icon}</div>
            <span>{label}</span>
        </button>
    );
}

// Performer Card Component
function PerformerCard({
    rank,
    name,
    class: className,
    score,
    avatar,
}: {
    rank: number;
    name: string;
    class: string;
    score: string;
    avatar: string;
}) {
    const rankColors = {
        1: 'from-yellow-400 to-amber-500 shadow-yellow-500/30',
        2: 'from-slate-300 to-slate-400 shadow-slate-400/30',
        3: 'from-amber-600 to-amber-700 shadow-amber-700/30',
    };

    const medalColors = {
        1: 'bg-yellow-100 text-yellow-700 border-yellow-300',
        2: 'bg-slate-100 text-slate-700 border-slate-300',
        3: 'bg-amber-100 text-amber-700 border-amber-300',
    };

    return (
        <div className="group relative overflow-hidden rounded-3xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50/50 p-6 shadow-lg shadow-slate-200/50 transition-all hover:scale-105 hover:shadow-xl">
            <div className="absolute -right-6 -top-6 flex size-24 items-center justify-center opacity-10">
                <Award className="h-32 w-32" />
            </div>

            <div className="relative">
                <div className="flex items-center justify-between">
                    <div
                        className={`flex size-12 items-center justify-center rounded-full bg-gradient-to-br ${rankColors[rank as 1 | 2 | 3]} text-xl font-bold text-white shadow-lg`}
                    >
                        {rank}
                    </div>
                    <div
                        className={`rounded-full border-2 px-3 py-1 text-xs font-bold ${medalColors[rank as 1 | 2 | 3]}`}
                    >
                        Top {rank}
                    </div>
                </div>

                <div className="mt-4 flex items-center gap-4">
                    <div className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-lg font-bold text-white shadow-lg">
                        {avatar}
                    </div>
                    <div className="flex-1">
                        <p className="font-bold text-slate-900">{name}</p>
                        <p className="text-sm text-slate-500">Kelas {className}</p>
                    </div>
                </div>

                <div className="mt-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-3">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-600">
                            Nilai Rata-rata
                        </span>
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            {score}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
