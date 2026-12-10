import { AlertTriangle, RefreshCw } from "lucide-react";
import { Parcela } from "@/app/types/dashboard";
import CardParcela from "./CardParcela";

type Props = {
    parcelas: Parcela[];
    ano: number;
    loading: boolean;
    erro: string | null;
    onAtualizar: () => void;
    onPagar: (parcela: Parcela) => void;
};

export function ParcelasSection({ parcelas, ano, loading, erro, onAtualizar, onPagar }: Props) {
    return (
        <section className="self-start rounded-xl border border-slate-200 bg-white">
            <header className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
                <div>
                    <h2 className="font-semibold text-slate-900">Parcelas {ano}</h2>
                    {erro && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-amber-700">
                            <AlertTriangle size={12} />
                            {erro}
                        </p>
                    )}
                </div>
                <button
                    onClick={onAtualizar}
                    disabled={loading}
                    className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 disabled:opacity-50"
                >
                    <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                    Atualizar
                </button>
            </header>

            <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 xl:grid-cols-4">
                {parcelas.map((p) => (
                    <CardParcela
                        key={p.parcela_id}
                        parcela={p}
                        ano={ano}
                        onPagar={() => onPagar(p)}
                    />
                ))}
            </div>
        </section>
    );
}