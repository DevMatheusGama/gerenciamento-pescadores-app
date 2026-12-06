"use client";

import { useMemo } from "react";
import { formatarEixo, formatarMes, formatarMoeda, maximoBonito } from "@/app/lib/format";
import type { PagamentoMes } from "@/app/types/dashboard";

type Props = { dados: PagamentoMes[]; carregando: boolean };

const PASSOS = 4;

export default function RevenueChart({ dados, carregando }: Props) {
  const { maxEixo, ticks } = useMemo(() => {
    const maior = dados.reduce(
      (acc, m) => Math.max(acc, m.valorPago ?? 0, m.valorPendente ?? 0),
      0
    );
    const max = maximoBonito(maior);
    return {
      maxEixo: max,
      ticks: Array.from({ length: PASSOS + 1 }, (_, i) => (max / PASSOS) * (PASSOS - i)),
    };
  }, [dados]);

  const altura = (valor: number) =>
    !valor || valor <= 0 ? 0 : Math.max((valor / maxEixo) * 100, 2);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            Desempenho financeiro
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">Arrecadação mensal</h2>
          <p className="mt-1 text-xs text-slate-500">
            Comparativo dos últimos {dados.length || 6} meses
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-sky-500" /> Arrecadado
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-yellow-300" /> Pendente
          </span>
        </div>
      </div>

      {dados.length === 0 ? (
        <div className="flex h-72 items-center justify-center text-sm text-slate-400">
          {carregando ? "Carregando dados..." : "Sem dados de arrecadação no período."}
        </div>
      ) : (
        <div className="flex h-72 w-full gap-3">
          <div className="flex flex-col justify-between pb-7 text-right text-[11px] text-slate-400">
            {ticks.map((v) => (
              <span key={v}>{formatarEixo(v)}</span>
            ))}
          </div>

          <div className="relative flex-1 pb-7">
            <div className="pointer-events-none absolute inset-x-0 bottom-7 top-0 flex flex-col justify-between">
              {ticks.map((v) => (
                <div key={v} className="w-full border-t border-dashed border-slate-200" />
              ))}
            </div>

            <div className="relative flex h-full items-end justify-around">
              {dados.map((item, i) => (
                <div
                  key={`${item.mes}-${i}`}
                  className="relative z-10 flex h-full flex-1 items-end justify-center gap-1"
                >
                  <div
                    className="w-3.5 rounded-t-full bg-sky-500 transition-all hover:bg-sky-600"
                    style={{ height: `${altura(item.valorPago)}%` }}
                    title={`Arrecadado: ${formatarMoeda(item.valorPago ?? 0)}`}
                  />
                  <div
                    className="w-3.5 rounded-t-full bg-yellow-300 transition-all hover:bg-yellow-400"
                    style={{ height: `${altura(item.valorPendente)}%` }}
                    title={`Pendente: ${formatarMoeda(item.valorPendente ?? 0)}`}
                  />
                  <span className="absolute -bottom-7 text-xs text-slate-500">
                    {formatarMes(item.mes)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
