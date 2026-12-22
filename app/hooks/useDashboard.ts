"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/app/lib/api";
import type { Dashboard, PagamentoRecente, Pescador } from "@/app/types/types";

export function useDashboard() {
  const [dashboard, setDashboard] = useState<Dashboard>();
  const [pescadores, setPescadores] = useState<Pescador[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      const [dash, lista] = await Promise.allSettled([
        api.get<Dashboard>("/dashboard"),
        api.get<Pescador[]>("/pescadores"),
      ]);

      if (!ativo) return;
      if (dash.status === "fulfilled") setDashboard(dash.value.data);
      if (lista.status === "fulfilled") setPescadores(lista.value.data ?? []);
      if (lista.status === "fulfilled") {
        console.log("Resposta da API:", lista.value.data);
        console.log("É array?", Array.isArray(lista.value.data));

        setPescadores(lista.value.data ?? []);
      }
      setCarregando(false);
    }

    carregar();
    return () => {
      ativo = false;
    };
  }, []);

  const resumo = useMemo(() => {
    const totalPescadores = dashboard?.totalPescadores ?? 0;
    const parcelasPagas = dashboard?.parcelasPagas ?? 0;
    const parcelasPendentes = dashboard?.parcelasPendentes ?? 0;
    const totalArrecadado = dashboard?.totalArrecadado ?? 0;
    const pagamentosPorMes = dashboard?.pagamentosPorMes ?? [];

    const totalParcelas = parcelasPagas + parcelasPendentes;
    const taxaRecebimento =
      totalParcelas > 0 ? Math.round((parcelasPagas / totalParcelas) * 100) : 0;

    const somaBackend = pagamentosPorMes.reduce((acc, m) => acc + (m.valorPendente ?? 0), 0);
    const media = parcelasPagas > 0 ? totalArrecadado / parcelasPagas : 0;
    const valorEmAberto = somaBackend > 0 ? somaBackend : media * parcelasPendentes;

    return {
      totalPescadores,
      parcelasPagas,
      parcelasPendentes,
      totalParcelas,
      totalArrecadado,
      taxaRecebimento,
      valorEmAberto,
      pagamentosPorMes,
    };
  }, [dashboard]);

  const pagamentosRecentes = useMemo<PagamentoRecente[]>(
    () =>
      pescadores
        .flatMap((p) =>
          (p.parcelas ?? [])
            .filter((parcela) => parcela.pago && parcela.dataPagamento)
            .map((parcela) => ({
              id: String(parcela.parcela_id),
              nome: p.nome,
              referencia: parcela.nomeMes,
              valor: parcela.valor,
              data: new Date(parcela.dataPagamento as string),
            }))
        )
        .sort((a, b) => b.data.getTime() - a.data.getTime())
        .slice(0, 5),
    [pescadores]
  );

  return { resumo, pagamentosRecentes, carregando };
}