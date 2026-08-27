import { Head } from '@inertiajs/react';
import { useEffect } from 'react';
import { RaportSheet, PrintTrigger } from '@/components/raport-sheet';

export default function AdminReportCardPrint({
    rombel,
    siswa,
    gradeSummaries,
    attendanceRecap,
    reportCard,
    selectedSemester,
    overallAverage,
}: any) {
    useEffect(() => {
        const t = setTimeout(() => window.print(), 600);

        return () => clearTimeout(t);
    }, []);

    return (
        <>
            <Head title={`Cetak Rapor - ${siswa.user.name}`} />
            <div className="min-h-screen bg-slate-200 py-6">
                <RaportSheet
                    rombel={rombel}
                    siswa={siswa}
                    gradeSummaries={gradeSummaries}
                    attendanceRecap={attendanceRecap}
                    reportCard={reportCard}
                    selectedSemester={selectedSemester}
                    overallAverage={overallAverage}
                />
            </div>
            <PrintTrigger />
        </>
    );
}
