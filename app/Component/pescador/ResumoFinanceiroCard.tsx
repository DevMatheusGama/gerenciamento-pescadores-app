import { brl } from "@/app/lib/format";
import type { ResumoFinanceiro } from "@/app/hooks/usePescadorDetalhes";
import Indicador from "./Indicador";

type Props = {
    resumo: ResumoFinanceiro;
};

export function ResumoFinanceiroCard({ resumo }: Props) {
    return (
        <section className="rounded-xl border border-slate-200 bg-white">
            <header className="border-b border-slate-100 px-5 py-3 text-xs font-semibold tracking-wide text-slate-500">
                RESUMO FINANCEIRO
            </header>
            <div className="grid grid-cols-2 gap-3 p-4">
                <Indicador valor={String(resumo.pagas)} label="Parcelas pagas" cor="text-green-700" />
                <Indicador valor={String(resumo.pendentes)} label="Parcelas pendentes" cor="text-amber-700" />
                <Indicador valor={brl(resumo.totalPago)} label="Total pago" cor="text-sky-700" />
                <Indicador valor={brl(resumo.totalPendente)} label="Total pendente" cor="text-amber-700" />
            </div>
        </section>
    );
}