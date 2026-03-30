import { Head, Link } from '@inertiajs/react';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AuthLayout from '@/layouts/auth-layout';

export default function Success({ registration }: { registration: any }) {
    return (
        <AuthLayout
            title="Registration Successful!"
            description="Welcome to our school community! Your application has been received."
        >
            <Head title="Registration Success" />

            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 shadow-2xl transition-all hover:shadow-indigo-500/10">
                {/* Decorative background element */}
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-3xl" />
                <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />

                <div className="relative flex flex-col items-center gap-6 text-center">
                    <div className="mb-2 flex h-20 w-20 scale-110 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400 dark:ring-emerald-900/10">
                        <CheckCircle className="h-10 w-10 animate-in duration-500 zoom-in" />
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground">
                            Congratulations, {registration.name}!
                        </h2>
                        <p className="mx-auto max-w-sm text-muted-foreground">
                            Your registration has been successfully recorded in
                            our system. Please save your registration number for
                            future reference.
                        </p>
                    </div>

                    <div className="w-full rounded-xl border border-dashed border-muted-foreground/20 bg-muted/50 p-6">
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            Registration Number
                        </span>
                        <div className="mt-1 font-mono text-4xl font-black tracking-widest text-indigo-600 dark:text-indigo-400">
                            {registration.registration_number}
                        </div>
                    </div>

                    <div className="grid w-full gap-4 pt-4">
                        <div className="flex items-start gap-3 rounded-lg border border-indigo-100/50 bg-indigo-50/50 p-4 text-left dark:border-indigo-900/20 dark:bg-indigo-900/10">
                            <div className="mt-2 h-2 w-2 shrink-0 animate-pulse rounded-full bg-indigo-500" />
                            <p className="text-sm leading-relaxed text-indigo-900/80 dark:text-indigo-300">
                                <strong>Next Step:</strong> Our team will review
                                your data. You can check your status or bring
                                physical documents when scheduled.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="h-12 text-base font-semibold transition-transform active:scale-95"
                            >
                                <Link href="/">Back to Home</Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                className="h-12 text-base font-semibold shadow-lg shadow-indigo-500/20 transition-transform active:scale-95"
                            >
                                <Link href={`/ppdb/check-status?registration_number=${registration.registration_number}`}>Check Status</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </AuthLayout>
    );
}
