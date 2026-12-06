import Link from "next/link";
import { ArrowRight, CircleCheck, TriangleAlert } from "lucide-react";
import { formatarMoeda } from "@/app/lib/format";

type Props = {
  taxaRecebimento: number;
  totalArrecadado: number;
  valorEmAberto: number;
  parcelasPendentes: number;
};

export default function FinancialHealth({
  taxaRecebimento,
  totalArrecadado,
  valorEmAberto,
  parcelasPendentes,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            Saúde financeira
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">Resumo do período</h2>
        </div>
        <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <CircleCheck size={18} />
        </span>
      </div>

      <div className="mt-5 flex items-center gap-5">
        <div
          className="flex size-28 shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#10b981 ${taxaRecebimento * 3.6}deg, #e2e8f0 0deg)`,
          }}
        >
          <div className="flex size-21 flex-col items-center justify-center rounded-full bg-white">
            <span className="text-xl font-bold text-slate-900">{taxaRecebimento}%</span>
            <span className="text-[10px] text-slate-500">recebido</span>
          </div>
        </div>

        <div className="space-y-3">
          <Legenda cor="bg-emerald-500" rotulo="Recebido" valor={formatarMoeda(totalArrecadado)} />
          <Legenda cor="bg-amber-400" rotulo="Em aberto" valor={formatarMoeda(valorEmAberto)} />
        </div>
      </div>

      {parcelasPendentes > 0 ? (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3">
          <TriangleAlert size={16} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="text-xs font-semibold text-amber-800">
              {parcelasPendentes}{" "}
              {parcelasPendentes === 1 ? "parcela precisa" : "parcelas precisam"} de atenção
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-amber-700">
              Consulte os vencimentos e regularize as cobranças em atraso.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3">
          <CircleCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
          <p className="text-xs font-semibold text-emerald-800">
            Nenhuma parcela em aberto no período.
          </p>
        </div>
      )}

      <Link
        href="/parcelas"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
      >
        Ver todas as parcelas
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}

function Legenda({ cor, rotulo, valor }: { cor: string; rotulo: string; valor: string }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
        <span className={`size-2 rounded-full ${cor}`} />
        {rotulo}
      </p>
      <p className="text-sm font-bold text-slate-900">{valor}</p>
    </div>
  );
}