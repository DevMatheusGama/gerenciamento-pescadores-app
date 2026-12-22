import { Check, Clock } from "lucide-react";
import { brl, formatarData } from "@/app/lib/format";
import { Parcela } from "@/app/types/types";
import { useAuth } from "@/app/contexts/AuthContext";

type Props = {
    parcela: Parcela;
    ano: number;
    onPagar: () => void;
};

export default function CardParcela({ parcela, ano, onPagar }: Props) {
    const { nomeMes, valor, pago, dataPagamento } = parcela;

    const { isAdmin } = useAuth();

    return (
        <div
            className={`flex flex-col justify-between rounded-lg border p-3 ${
                pago ? "border-green-200 bg-green-50/60" : "border-amber-200 bg-amber-50/60"
            }`}
        >
            <div>
                <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">{nomeMes}</p>
                    <span className="text-xs text-slate-400">{ano}</span>
                </div>
                <p className="mt-1 text-base font-bold text-slate-800">{brl(valor)}</p>
            </div>

            <div className="mt-3">
                {pago ? (
                    <p className="flex items-center gap-1 text-xs font-medium text-green-700">
                        <Check size={12} />
                        Pago{dataPagamento ? ` em ${formatarData(dataPagamento)}` : ""}
                    </p>
                ) : (
                    <>
                        <p className="mb-2 flex items-center gap-1 text-xs font-medium text-amber-700">
                            <Clock size={12} />
                            Pendente
                        </p>
                        {isAdmin && <button
                            onClick={onPagar}
                            className="w-full rounded-md bg-sky-600 px-2 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-700"
                        >
                            Registrar pagamento
                        </button>}
                    </>
                )}
            </div>
        </div>
    );
}