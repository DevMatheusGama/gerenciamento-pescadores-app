import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatarMoeda } from "@/app/lib/format";
import type { PagamentoRecente } from "@/app/types/dashboard";

type Props = { pagamentos: PagamentoRecente[]; carregando: boolean };

const COLUNAS = ["Pescador", "Referência", "Valor", "Data Pagamento", "Situação"];

export default function RecentPayments({ pagamentos, carregando }: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 p-4 sm:p-5">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Pagamentos Recentes</h2>
          <p className="mt-1 text-xs text-slate-500">Últimas parcelas confirmadas</p>
        </div>
        <Link
          href="/parcelas"
          className="flex items-center gap-1 text-xs font-medium text-sky-600 transition hover:text-sky-700"
        >
          Ver todos
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-175 text-left">
          <thead className="bg-slate-50">
            <tr className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {COLUNAS.map((c) => (
                <th key={c} className="px-5 py-4">{c}</th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {pagamentos.length === 0 ? (
              <tr>
                <td colSpan={COLUNAS.length} className="px-5 py-8 text-center text-sm text-slate-400">
                  {carregando ? "Carregando..." : "Nenhum pagamento registrado ainda."}
                </td>
              </tr>
            ) : (
              pagamentos.map((p) => (
                <tr key={p.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4 text-sm font-medium text-slate-800">{p.nome}</td>
                  <td className="px-5 py-4 text-sm text-slate-500">{p.referencia}</td>
                  <td className="px-5 py-4 text-sm font-medium text-slate-800">
                    {formatarMoeda(p.valor)}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {p.data.toLocaleDateString("pt-BR")}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded bg-green-100 px-2 py-1 text-[10px] font-semibold text-green-700">
                      Pago
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}