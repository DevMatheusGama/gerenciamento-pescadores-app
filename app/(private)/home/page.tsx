"use client";

import Sidebar from "@/app/Component/Sidebar";
import PageHeader from "@/app/Component/PageHeader";
import HeroBanner from "@/app/Component/dashboard/HeroBanner";
import IndicatorCard from "@/app/Component/dashboard/IndicatorCard";
import RevenueChart from "@/app/Component/dashboard/RevenueChart";
import FinancialHealth from "@/app/Component/dashboard/FinancialHealth";
import RecentPayments from "@/app/Component/dashboard/RecentPayments";
import { useSidebar } from "@/app/contexts/SidebarContext";
import { useDashboard } from "@/app/hooks/useDashboard";
import { formatarMoeda } from "@/app/lib/format";
import { Clock, TrendingUp, Users, Wallet } from "lucide-react";

export default function HomePage() {
  const { isOpen, toggleSidebar } = useSidebar();
  const { resumo, pagamentosRecentes, carregando } = useDashboard();

  return (
    <main className="min-h-screen bg-slate-50 xl:ml-60">
      <Sidebar />

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 xl:hidden"
          onClick={toggleSidebar}
        />
      )}

      <PageHeader titulo="Visão Geral" subtitulo="Acompanhe os indicadores da associação" />

      <div className={`space-y-5 p-4 transition-opacity sm:p-6 ${carregando ? "opacity-60" : ""}`}>
        <HeroBanner />

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <IndicatorCard
            titulo="Total de pescadores"
            valor={resumo.totalPescadores}
            rodape="cadastrados no sistema"
            icone={Users}
            cor="text-sky-600"
            fundo="bg-sky-50"
          />
          <IndicatorCard
            titulo="Valor arrecadado"
            valor={formatarMoeda(resumo.totalArrecadado)}
            rodape={`${resumo.parcelasPagas} ${resumo.parcelasPagas === 1 ? "parcela paga" : "parcelas pagas"}`}
            icone={Wallet}
            cor="text-emerald-600"
            fundo="bg-emerald-50"
          />
          <IndicatorCard
            titulo="Parcelas em aberto"
            valor={resumo.parcelasPendentes}
            rodape={formatarMoeda(resumo.valorEmAberto)}
            icone={Clock}
            cor="text-amber-600"
            fundo="bg-amber-50"
          />
          <IndicatorCard
            titulo="Taxa de recebimento"
            valor={`${resumo.taxaRecebimento}%`}
            rodape={`${resumo.parcelasPagas} de ${resumo.totalParcelas} parcelas`}
            icone={TrendingUp}
            cor="text-indigo-600"
            fundo="bg-indigo-50"
            selo={
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-600">
                Período atual
              </span>
            }
          />
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
          <RevenueChart dados={resumo.pagamentosPorMes} carregando={carregando} />
          <FinancialHealth
            taxaRecebimento={resumo.taxaRecebimento}
            totalArrecadado={resumo.totalArrecadado}
            valorEmAberto={resumo.valorEmAberto}
            parcelasPendentes={resumo.parcelasPendentes}
          />
        </section>

        <RecentPayments pagamentos={pagamentosRecentes} carregando={carregando} />

        <footer className="pb-2 text-center text-xs text-slate-400">
          APASF — Sistema de Gerenciamento de Pescadores
        </footer>
      </div>
    </main>
  );
}