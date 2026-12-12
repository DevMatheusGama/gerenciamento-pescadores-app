import type { ReactNode } from "react";

type Props = {
    title: string;
    description: string;
    children: ReactNode;
};

export function FormSection({ title, description, children }: Props) {
    return (
        <section className="rounded-xl border border-slate-200 bg-white">
            <header className="border-b border-slate-100 px-5 py-4">
                <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
                <p className="text-xs text-slate-500">{description}</p>
            </header>
            <div className="space-y-5 p-5">{children}</div>
        </section>
    );
}