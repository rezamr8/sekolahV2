import { Head } from '@inertiajs/react';
import { useEffect } from 'react';
import { RaportSheet, PrintTrigger } from '@/components/raport-sheet';

export default function AdminReportCardPrintClass({
    rombel,
    raports,
    selectedSemester,
}: any) {
    useEffect(() => {
        const t = setTimeout(() => window.print(), 800);

        return () => clearTimeout(t);
    }, []);

    return (
        <>
            <Head title={`Cetak Rapor Kelas - ${rombel.tingkat} ${rombel.name}`} />
            <div className="min-h-screen bg-slate-200 py-6">
                {raports.map((raport: any, idx: number) => (
                    <div
                        key={raport.siswa.id}
                        className={idx > 0 ? 'raport-page-break' : ''}
                    >
                        <RaportSheet
                            rombel={rombel}
                            siswa={raport.siswa}
                            gradeSummaries={raport.gradeSummaries}
                            attendanceRecap={raport.attendanceRecap}
                            reportCard={raport.reportCard}
                            selectedSemester={selectedSemester}
                            overallAverage={raport.overallAverage}
                        />
                    </div>
                ))}
                {raports.length === 0 && (
                    <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
                        Tidak ada siswa di rombel ini.
                    </div>
                )}
            </div>
            <PrintTrigger />
        </>
    );
}
