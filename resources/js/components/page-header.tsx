import type { ReactNode } from 'react';

export function PageHeader({
    title,
    description,
    actions,
    icon,
    className = '',
}: {
    title: string;
    description?: string;
    actions?: ReactNode;
    icon?: ReactNode;
    className?: string;
}) {
    return (
        <div className={`flex flex-col gap-4 md:flex-row md:items-center md:justify-between ${className}`}>
            <div className="flex items-start gap-3">
                {icon && (
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/15">
                        {icon}
                    </div>
                )}
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        {title}
                    </h1>
                    {description && (
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
            </div>
            {actions && (
                <div className="flex shrink-0 items-center gap-2">
                    {actions}
                </div>
            )}
        </div>
    );
}
