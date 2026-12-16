"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/app/Component/PageHeader";
import Sidebar from "@/app/Component/Sidebar";
import { usePagamentoParcela } from "@/app/hooks/usePagamentoParcela";
import { usePescadorDetalhes } from "@/app/hooks/usePescadorDetalhes";
import { DadosAssociadoCard } from "@/app/Component/pescador/DadosAssociadoCard";
import { ResumoFinanceiroCard } from "@/app/Component/pescador/ResumoFinanceiroCard";
import { ParcelasSection } from "@/app/Component/pescador/ParcelasSection";
import ModalConfirmarPagamento from "@/app/Component/pescador/ModalConfirmarPagamento";
import { DetalhesTopBar } from "@/app/Component/pescador/DetalhesTopBar";

export default function PescadorDetalhes() {
    const { id } = useParams<{ id: string }>();
    const ano = new Date().getFullYear();

    const { pescador, parcelas, resumo, loading, erro, carregar } = usePescadorDetalhes(id);
    const pagamento = usePagamentoParcela(id, carregar);

    if (loading && !pescador) {
        return <p className="p-6 text-sm text-slate-500">Carregando...</p>;
    }

    if (erro && !pescador) {
        return (
            <div className="p-6">
                <p className="mb-3 text-sm text-red-600">{erro}</p>
                <button
                    onClick={carregar}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
                >
                    Tentar novamente
                </button>
            </div>
        );
    }

    if (!pescador) return null;

    return (
        <main className="min-h-screen bg-slate-50">
            <Sidebar />

            <PageHeader
                titulo={pescador.nome}
                subtitulo="Acompanhe os dados do pescador"
            />

            <div className="space-y-5 p-6 xl:ml-60">
                <DetalhesTopBar id={id} />

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr]">
                    <div className="space-y-5">
                        <DadosAssociadoCard pescador={pescador} />
                        <ResumoFinanceiroCard resumo={resumo} />
                    </div>

                    <ParcelasSection
                        parcelas={parcelas}
                        ano={ano}
                        loading={loading}
                        erro={erro}
                        onAtualizar={carregar}
                        onPagar={pagamento.selecionarParcela}
                    />
                </div>

                {pagamento.parcelaSelecionada && (
                    <ModalConfirmarPagamento
                        nome={pescador.nome}
                        referencia={`${pagamento.parcelaSelecionada.nomeMes}/${ano}`}
                        valor={pagamento.parcelaSelecionada.valor}
                        pagando={pagamento.pagando}
                        erro={pagamento.erroPagamento}
                        onCancelar={pagamento.fecharModal}
                        onConfirmar={pagamento.confirmarPagamento}
                    />
                )}
            </div>
        </main>
    );
}