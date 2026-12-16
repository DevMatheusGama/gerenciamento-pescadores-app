"use client"

import PageHeader from "@/app/Component/PageHeader";
import Sidebar from "@/app/Component/Sidebar";
import ModalConfirmarPagamento from "@/app/Component/pescador/ModalConfirmarPagamento";
import ParcelasResumo from "@/app/Component/parcelas/ParcelasResumo";
import ParcelasToolbar from "@/app/Component/parcelas/ParcelasToolbar";
import ParcelasTabela from "@/app/Component/parcelas/ParcelasTabela";
import { useSidebar } from "@/app/contexts/SidebarContext";
import { useParcelasPage } from "@/app/hooks/useParcelasPage";
import { referencia } from "@/app/lib/parcelas";

export default function ParcelaPage() {
    const { isOpen, toggleSidebar } = useSidebar();
    const {
        carregando, filtradas, totais,
        busca, setBusca, filtro, setFiltro,
        selecionada, setSelecionada,
        pagando, erro, confirmarPagamento, fecharModal, exportar,
    } = useParcelasPage();

    return (
        <main className="min-h-screen w-full bg-gray-50">
            <PageHeader titulo="Parcelas e Pagamentos" />

            {isOpen && (
                <div className="fixed inset-0 z-40 bg-black/30 xl:hidden" onClick={toggleSidebar} />
            )}

            <Sidebar />

            <section className="space-y-5 p-4 sm:p-6 xl:ml-60">
                <ParcelasResumo {...totais} />

                <ParcelasToolbar
                    busca={busca}
                    onBusca={setBusca}
                    filtro={filtro}
                    onFiltro={setFiltro}
                />

                <ParcelasTabela
                    parcelas={filtradas}
                    carregando={carregando}
                    onPagar={setSelecionada}
                />
            </section>

            {selecionada && (
                <ModalConfirmarPagamento
                    nome={selecionada.pescador_nome}
                    referencia={referencia(selecionada)}
                    valor={selecionada.valor}
                    pagando={pagando}
                    erro={erro}
                    onCancelar={fecharModal}
                    onConfirmar={confirmarPagamento}
                />
            )}
        </main>
    );
}