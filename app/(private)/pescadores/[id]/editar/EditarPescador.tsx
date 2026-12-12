"use client"

import PageHeader from "@/app/Component/PageHeader";
import PescadorForm from "@/app/Component/cadastrar/PescadorForm";
import { useEditarPescador } from "@/app/hooks/useEditarPescador";
import { useSidebar } from "@/app/contexts/SidebarContext";
import Sidebar from "@/app/Component/Sidebar";

export default function EditarPescadorPage() {
    const { isOpen, toggleSidebar } = useSidebar();

    const { loadError, defaultValues, serverError, handleSubmit } = useEditarPescador()

    return (
        <main className="w-full min-h-screen bg-gray-50">
            <PageHeader titulo="Editar Pescador" />

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 xl:hidden"
                    onClick={toggleSidebar}
                />
            )}

            <Sidebar />

            {loadError && (
                <p className="m-6 max-w-3xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {loadError}
                </p>
            )}

            {!defaultValues && !loadError && (
                <p className="px-6 py-6 text-sm text-slate-500">Carregando dados do pescador...</p>
            )}

            {defaultValues && (
                <PescadorForm
                    defaultValues={defaultValues}
                    onSubmit={handleSubmit}
                    submitLabel="Salvar alterações"
                    submittingLabel="Salvando..."
                    serverError={serverError}
                />
            )}
        </main>
    )
}