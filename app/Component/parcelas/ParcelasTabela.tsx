import { ParcelaLinha } from "@/app/types/types";
import ParcelaLinhaItem from "./ParcelaLinhaItem";
import { useAuth } from "@/app/contexts/AuthContext";

type Props = {
    parcelas: ParcelaLinha[];
    carregando: boolean;
    onPagar: (p: ParcelaLinha) => void;
};

export default function ParcelasTabela({ parcelas, carregando, onPagar }: Props) {
    const { isAdmin } = useAuth();

    const COLUNAS = ["Pescador", "Referência", "Valor", "Pagamento", "Situação", ...(isAdmin ? ["Ações"] : [])];

    function LinhaMensagem({ texto }: { texto: string }) {
        return (
            <tr>
                <td
                    colSpan={COLUNAS.length}
                    className="px-5 py-8 text-center text-slate-400"
                >
                    {texto}
                </td>
            </tr>
        );
    }

    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-175 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                    <tr>
                        {COLUNAS.map((c) => (
                            <th key={c} className="px-5 py-3 font-medium">{c}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {carregando && <LinhaMensagem texto="Carregando..." />}

                    {!carregando && parcelas.length === 0 && <LinhaMensagem texto="Nenhuma parcela encontrada." />}

                    {parcelas.map((p) => (
                        <ParcelaLinhaItem key={`${p.pescador_id}-${p.mes}`} parcela={p} onPagar={onPagar} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}