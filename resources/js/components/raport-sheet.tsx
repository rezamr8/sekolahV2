import { Printer } from 'lucide-react';

type GradeSummary = {
    subject_id: number;
    subject_name: string;
    scores: { harian: number | null; uts: number | null; uas: number | null };
    final_score: number;
};

type AttendanceRecap = {
    sakit?: number;
    izin?: number;
    alpa?: number;
};

type Siswa = {
    id: number;
    nis: string;
    user: { name: string };
    profile?: {
        nisn?: string | null;
        tempat_lahir?: string | null;
        tanggal_lahir?: string | null;
        jenis_kelamin?: 'L' | 'P' | null;
    } | null;
};

type Rombel = {
    id: number;
    name: string;
    tingkat: number;
    tahun_ajaran: { id: number; name: string };
    guru?: { user: { name: string } } | null;
};

type SelectedSemester = {
    name: string;
    sequence: number;
    start_date: string;
    end_date: string;
} | null;

type Props = {
    rombel: Rombel;
    siswa: Siswa;
    gradeSummaries: GradeSummary[];
    attendanceRecap: AttendanceRecap;
    reportCard: { catatan_wali_kelas?: string | null; status?: string } | null;
    selectedSemester: SelectedSemester;
    overallAverage: number | null;
    schoolName?: string;
    schoolAddress?: string;
    schoolHead?: string;
};

const predikat = (score: number): string => {
    if (score >= 90) {
return 'A';
}

    if (score >= 80) {
return 'B';
}

    if (score >= 70) {
return 'C';
}

    if (score >= 60) {
return 'D';
}

    return 'E';
};

const fmtDate = (str?: string | null): string => {
    if (! str) {
return '-';
}

    return new Date(str).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const num = (v: number | null): string => (v === null || v === undefined ? '-' : v.toFixed(0));

export function RaportSheet({
    rombel,
    siswa,
    gradeSummaries,
    attendanceRecap,
    reportCard,
    selectedSemester,
    overallAverage,
    schoolName = 'SEKOLAH MENENGAH ATAS',
    schoolAddress = 'Jl. Pendidikan No. 1, Indonesia',
    schoolHead = '............................',
}: Props) {
    const semesterLabel = selectedSemester?.name ?? `Semester ${selectedSemester?.sequence ?? '-'}`;
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <div className="raport-sheet mx-auto bg-white p-10 text-slate-900 shadow-sm" style={{ width: '210mm', minHeight: '297mm' }}>
            {/* Kop Sekolah */}
            <div className="flex items-center gap-4 border-b-4 border-double border-slate-800 pb-4">
                <div className="flex size-20 items-center justify-center rounded-full border-2 border-slate-800 text-2xl font-black">
                    Logo
                </div>
                <div className="flex-1 text-center">
                    <h1 className="text-xl font-black uppercase tracking-wide">{schoolName}</h1>
                    <p className="text-sm">{schoolAddress}</p>
                </div>
            </div>

            {/* Title */}
            <div className="mt-6 text-center">
                <h2 className="text-lg font-bold uppercase underline">Laporan Hasil Belajar Siswa</h2>
                <p className="text-sm">{semesterLabel} · Tahun Ajaran {rombel.tahun_ajaran.name}</p>
            </div>

            {/* Identitas */}
            <div className="mt-6 grid grid-cols-2 gap-x-8 text-sm">
                <dl className="space-y-1">
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Nama Siswa</dt><dd>: {siswa.user.name}</dd></div>
                    <div className="flex gap-2"><dt className="w-28 font-semibold">NIS / NISN</dt><dd>: {siswa.nis} / {siswa.profile?.nisn ?? '-'}</dd></div>
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Tempat, Tgl Lahir</dt><dd>: {siswa.profile?.tempat_lahir ?? '-'}, {fmtDate(siswa.profile?.tanggal_lahir)}</dd></div>
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Jenis Kelamin</dt><dd>: {siswa.profile?.jenis_kelamin === 'L' ? 'Laki-laki' : siswa.profile?.jenis_kelamin === 'P' ? 'Perempuan' : '-'}</dd></div>
                </dl>
                <dl className="space-y-1">
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Kelas</dt><dd>: {rombel.tingkat} - {rombel.name}</dd></div>
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Semester</dt><dd>: {selectedSemester?.sequence ?? '-'}</dd></div>
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Wali Kelas</dt><dd>: {rombel.guru?.user?.name ?? '-'}</dd></div>
                    <div className="flex gap-2"><dt className="w-28 font-semibold">Periode</dt><dd>: {fmtDate(selectedSemester?.start_date)} s/d {fmtDate(selectedSemester?.end_date)}</dd></div>
                </dl>
            </div>

            {/* Tabel Nilai */}
            <table className="mt-6 w-full border-collapse text-sm">
                <thead>
                    <tr className="bg-slate-100 text-center">
                        <th className="border border-slate-400 px-2 py-2 w-10">No</th>
                        <th className="border border-slate-400 px-2 py-2 text-left">Mata Pelajaran</th>
                        <th className="border border-slate-400 px-2 py-2 w-16">Harian</th>
                        <th className="border border-slate-400 px-2 py-2 w-16">UTS</th>
                        <th className="border border-slate-400 px-2 py-2 w-16">UAS</th>
                        <th className="border border-slate-400 px-2 py-2 w-20">Rerata</th>
                        <th className="border border-slate-400 px-2 py-2 w-16">Predikat</th>
                    </tr>
                </thead>
                <tbody>
                    {gradeSummaries.map((s, i) => (
                        <tr key={s.subject_id} className="text-center">
                            <td className="border border-slate-400 px-2 py-1.5">{i + 1}</td>
                            <td className="border border-slate-400 px-2 py-1.5 text-left">{s.subject_name}</td>
                            <td className="border border-slate-400 px-2 py-1.5">{num(s.scores.harian)}</td>
                            <td className="border border-slate-400 px-2 py-1.5">{num(s.scores.uts)}</td>
                            <td className="border border-slate-400 px-2 py-1.5">{num(s.scores.uas)}</td>
                            <td className="border border-slate-400 px-2 py-1.5 font-bold">{s.final_score.toFixed(1)}</td>
                            <td className="border border-slate-400 px-2 py-1.5 font-bold">{predikat(s.final_score)}</td>
                        </tr>
                    ))}
                    {gradeSummaries.length === 0 && (
                        <tr>
                            <td colSpan={7} className="border border-slate-400 px-2 py-4 text-center italic text-slate-400">
                                Belum ada nilai
                            </td>
                        </tr>
                    )}
                    <tr className="bg-slate-50 font-bold">
                        <td colSpan={5} className="border border-slate-400 px-2 py-2 text-right">Nilai Akhir Rata-rata</td>
                        <td className="border border-slate-400 px-2 py-2 text-center">{overallAverage !== null && overallAverage !== undefined ? overallAverage.toFixed(1) : '0.0'}</td>
                        <td className="border border-slate-400 px-2 py-2 text-center">{overallAverage !== null && overallAverage !== undefined ? predikat(overallAverage) : '-'}</td>
                    </tr>
                </tbody>
            </table>

            {/* Rekap Kehadiran */}
            <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wide">Rekapitulasi Kehadiran</h3>
                <table className="mt-2 w-1/2 border-collapse text-sm">
                    <tbody>
                        <tr>
                            <td className="border border-slate-400 px-3 py-1.5">Sakit</td>
                            <td className="border border-slate-400 px-3 py-1.5 text-center font-bold">{attendanceRecap.sakit ?? 0} hari</td>
                            <td className="border border-slate-400 px-3 py-1.5">Izin</td>
                            <td className="border border-slate-400 px-3 py-1.5 text-center font-bold">{attendanceRecap.izin ?? 0} hari</td>
                            <td className="border border-slate-400 px-3 py-1.5">Alpa</td>
                            <td className="border border-slate-400 px-3 py-1.5 text-center font-bold">{attendanceRecap.alpa ?? 0} hari</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Catatan */}
            <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wide">Catatan Wali Kelas</h3>
                <div className="mt-2 min-h-[60px] border border-slate-300 p-3 text-sm italic">
                    {reportCard?.catatan_wali_kelas || '-'}
                </div>
            </div>

            {/* Tanda Tangan */}
            <div className="mt-10 grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                    <p>Orang Tua/Wali</p>
                    <div className="h-16" />
                    <p className="font-semibold border-t border-slate-400 pt-1">(............................)</p>
                </div>
                <div>
                    <p>Wali Kelas</p>
                    <div className="h-16" />
                    <p className="font-semibold border-t border-slate-400 pt-1">{rombel.guru?.user?.name ?? '(............................)'}</p>
                </div>
                <div>
                    <p>Kepala Sekolah</p>
                    <div className="h-16" />
                    <p className="font-semibold border-t border-slate-400 pt-1">{schoolHead}</p>
                </div>
            </div>

            <p className="mt-6 text-right text-xs text-slate-500">{today}</p>
        </div>
    );
}

export function PrintTrigger() {
    return (
        <div className="fixed bottom-6 right-6 z-50 no-print">
            <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-600/40 transition-colors hover:bg-indigo-700"
            >
                <Printer className="w-5 h-5" />
                Cetak / Simpan PDF
            </button>
        </div>
    );
}
