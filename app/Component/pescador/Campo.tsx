import { ReactNode } from "react";

type Props = {
    label: string;
    icon?: ReactNode;
    children: ReactNode;
};

export default function Campo({ label, icon, children }: Props) {
    return (
        <div className="py-3">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {icon}
                {label}
            </p>
            <div>{children}</div>
        </div>
    );
}