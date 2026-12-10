"use client";

import { Loader2 } from "lucide-react";
import { brl } from "@/app/lib/format";
import { Parcela } from "@/app/types/dashboard";

type Props = {
    nome: string;
    parcela: Parcela;
    ano: number;
    pagando: boolean;
    erro: string | null;
    onCancelar: () => void;
    onConfirmar: () => void;
};

export default function ModalConfirmarPagamento({
    nome,
    parcela,
    ano,
    pagando,
    erro,
    onCancelar,
    onConfirmar,
}: Props) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={onCancelar}
        >
            <div
                role="dialog"
                aria-modal="true"
                className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-lg font-semibold text-slate-900">Confirmar pagamento</h2>
                <p className="mt-2 text-sm text-slate-600">
                    Registrar o pagamento da parcela de{" "}
                    <strong>
                        {parcela.nomeMes}/{ano}
                    </strong>{" "}
                    de <strong>{nome}</strong>, no valor de{" "}
                    <strong>{brl(parcela.valor)}</strong>?
                </p>

                {erro && <p className="mt-3 text-sm text-red-600">{erro}</p>}

                <div className="mt-6 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onCancelar}
                        disabled={pagando}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirmar}
                        disabled={pagando}
                        className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-60"
                    >
                        {pagando && <Loader2 size={14} className="animate-spin" />}
                        {pagando ? "Registrando..." : "Confirmar pagamento"}
                    </button>
                </div>
            </div>
        </div>
    );
}