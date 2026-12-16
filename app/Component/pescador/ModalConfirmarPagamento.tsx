"use client";

import { CheckCircle2, Info, Loader2, X } from "lucide-react";
import { brl } from "@/app/lib/format";

type Props = {
    nome: string;
    referencia: string;
    valor: number;
    pagando: boolean;
    erro: string | null;
    onCancelar: () => void;
    onConfirmar: () => void;
};

export default function ModalConfirmarPagamento({
    nome, referencia, valor, pagando, erro, onCancelar, onConfirmar,
}: Props) {
    const linhas = [
        ["Pescador", nome],
        ["Referência", referencia],
        ["Valor", brl(valor)],
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={onCancelar}
        >
            <div
                role="dialog"
                aria-modal="true"
                className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onCancelar}
                    disabled={pagando}
                    className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
                >
                    <X size={18} />
                </button>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                    <CheckCircle2 size={20} />
                </div>

                <h2 className="mt-4 text-lg font-semibold text-slate-900">Confirmar pagamento</h2>
                <p className="mt-1 text-sm text-slate-500">
                    Confira os dados antes de registrar esta parcela como paga.
                </p>

                <div className="mt-4 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
                    {linhas.map(([label, texto]) => (
                        <div key={label} className="flex justify-between gap-4">
                            <span className="text-slate-400">{label}</span>
                            <span className="text-right font-semibold text-slate-900">{texto}</span>
                        </div>
                    ))}
                </div>

                <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                    <Info size={14} /> O pagamento será registrado com a data de hoje.
                </p>

                {erro && <p className="mt-3 text-sm text-red-600">{erro}</p>}

                <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={onCancelar}
                        disabled={pagando}
                        className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirmar}
                        disabled={pagando}
                        className="flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60"
                    >
                        {pagando && <Loader2 size={14} className="animate-spin" />}
                        {pagando ? "Registrando..." : "Confirmar pagamento"}
                    </button>
                </div>
            </div>
        </div>
    );
}