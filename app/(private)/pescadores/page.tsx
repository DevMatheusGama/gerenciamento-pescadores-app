"use client";

import Sidebar from "@/app/Component/sidebar/Sidebar";
import PageHeader from "@/app/Component/PageHeader";
import { useSidebar } from "@/app/contexts/SidebarContext";
import { PescadoresToolbar } from "@/app/Component/pescadores/PescadoresToolbar";
import { useTabelaPescadores } from "@/app/hooks/useTabelaPescadores";
import { usePescadores } from "@/app/hooks/usePescadores";
import { PescadoresTable } from "@/app/Component/pescadores/PescadoresTable";

export default function PescadoresPage() {
    const { isOpen, toggleSidebar } = useSidebar();
    const { pescadores, remover } = usePescadores();
    const tabela = useTabelaPescadores(pescadores);

    const primeiro = tabela.totalFiltrados === 0 ? 0 : tabela.inicio + 1;
    const ultimo = tabela.inicio + tabela.visiveis.length;

    return (
        <main className="min-h-screen bg-slate-50">
            <Sidebar />

            <PageHeader
                titulo="Pescadores"
                subtitulo="Acompanhe os pescadores da associação"
            />

            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/30 xl:hidden"
                    onClick={toggleSidebar}
                />
            )}

            <section className="p-4 xl:ml-60 xl:p-6">
                <PescadoresToolbar busca={tabela.busca} onBuscaChange={tabela.setBusca} />

                <p className="mt-4 mb-3 text-xs text-black/40">
                    Exibindo {primeiro}–{ultimo} de {tabela.totalFiltrados} pescadores
                </p>

                <PescadoresTable
                    pescadores={tabela.visiveis}
                    sortKey={tabela.sortKey}
                    sortDir={tabela.sortDir}
                    onSort={tabela.handleSort}
                    onDeleted={remover}
                    pagina={tabela.pagina}
                    totalPaginas={tabela.totalPaginas}
                    onPageChange={tabela.setPagina}
                />
            </section>
        </main>
    );
}