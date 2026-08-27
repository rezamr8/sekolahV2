import React from 'react';
import {
    AlertTriangle,
    CheckCircle2,
    Info,
    Loader2,
    Trash2,
    XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

export interface ConfirmationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description: string | React.ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'destructive' | 'warning' | 'primary' | 'success';
    loading?: boolean;
    onConfirm: () => void;
}

export function ConfirmationDialog({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = 'Konfirmasi',
    cancelLabel = 'Batal',
    variant = 'primary',
    loading = false,
    onConfirm,
}: ConfirmationDialogProps) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'destructive':
                return {
                    icon: <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />,
                    iconBg: 'bg-red-100 dark:bg-red-950/50',
                    confirmBtnClass: 'bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-500/20',
                };
            case 'warning':
                return {
                    icon: <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-400" />,
                    iconBg: 'bg-amber-100 dark:bg-amber-950/50',
                    confirmBtnClass: 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-500/20',
                };
            case 'success':
                return {
                    icon: <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
                    iconBg: 'bg-emerald-100 dark:bg-emerald-950/50',
                    confirmBtnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-500/20',
                };
            case 'primary':
            default:
                return {
                    icon: <Info className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
                    iconBg: 'bg-indigo-100 dark:bg-indigo-950/50',
                    confirmBtnClass: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/20',
                };
        }
    };

    const variantStyles = getVariantStyles();

    return (
        <Dialog open={open} onOpenChange={(val) => !loading && onOpenChange(val)}>
            <DialogContent className="sm:max-w-md rounded-2xl border bg-card p-6 shadow-xl">
                <div className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${variantStyles.iconBg}`}>
                        {variantStyles.icon}
                    </div>
                    <div className="space-y-1 pt-1 flex-1">
                        <DialogTitle className="text-lg font-bold text-foreground">
                            {title}
                        </DialogTitle>
                        <DialogDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
                            {description}
                        </DialogDescription>
                    </div>
                </div>

                <DialogFooter className="mt-6 flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={loading}
                        className="rounded-xl"
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            onConfirm();
                        }}
                        disabled={loading}
                        className={`rounded-xl font-semibold ${variantStyles.confirmBtnClass}`}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Memproses...
                            </>
                        ) : (
                            confirmLabel
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
