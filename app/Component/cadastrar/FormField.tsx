import type { ReactNode } from "react";

const inputBase =
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 " +
    "outline-none transition focus:ring-2";

export const inputClass = (invalid?: boolean) =>
    `${inputBase} ${
        invalid
            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
            : "border-slate-200 focus:border-sky-500 focus:ring-sky-100"
    }`;

type Props = {
    label: string;
    required?: boolean;
    error?: string;
    className?: string;
    children: ReactNode;
};

export function FormField({ label, required, error, className = "", children }: Props) {
    return (
        <label className={`block ${className}`}>
            <span className="mb-1.5 block text-xs font-semibold text-slate-800">
                {label}
                {required && <span className="ml-0.5 text-red-500">*</span>}
            </span>
            {children}
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}