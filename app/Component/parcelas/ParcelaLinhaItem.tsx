import { CheckCircle2 } from "lucide-react";
import { brl } from "@/app/lib/format";
import { formatarData, referencia, situacaoDe } from "@/app/lib/parcelas";
import { ParcelaLinha } from "@/app/types/types";
import BadgeSituacao from "./BadgeSituacao";
import { useAuth } from "@/app/contexts/AuthContext";

type Props = {
    parcela: ParcelaLinha;
    onPagar: (p: ParcelaLinha) => void;
};

export default function ParcelaLinhaItem({ parcela: p, onPagar }: Props) {
    const situacao = situacaoDe(p);

    const { isAdmin } = useAuth();

    return (
        <tr className="hover:bg-slate-50/60">
            <td className="px-5 py-3 font-medium text-slate-900">{p.pescador_nome}</td>
            <td className="px-5 py-3 text-slate-500">{referencia(p)}</td>
            <td className="px-5 py-3 font-mono text-xs font-semibold text-slate-900">{brl(p.valor)}</td>
            <td className="px-5 py-3 text-slate-500">{formatarData(p.dataPagamento)}</td>
            <td className="px-5 py-3">
                <BadgeSituacao situacao={situacao} />
            </td>
            {isAdmin && <td className="px-5 py-3">
                {situacao === "pago" ? (
                    <span className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 size={15} /> Pago
                    </span>
                ) : (
                    <button
                        type="button"
                        onClick={() => onPagar(p)}
                        className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                    >
                        Pagar parcela
                    </button>
                )}
            </td>}
        </tr>
    );
}