"use client"

import PageHeader from "@/app/Component/PageHeader";
import Sidebar from "@/app/Component/Sidebar";
import NovoUsuarioForm from "@/app/Component/usuarios/NovoUsuarioForm";
import UsuariosTabela from "@/app/Component/usuarios/UsuariosTabela";
import { useSidebar } from "@/app/contexts/SidebarContext";
import { useUsuarios } from "@/app/hooks/useUsuarios";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function UsuarioPage() {
    const { usuarios, recarregar } = useUsuarios()
    const [mostrarForm, setMostrarForm] = useState(false)
    const { isOpen, toggleSidebar } = useSidebar()

    return (
        <main className="w-full min-h-screen bg-gray-50">
            <PageHeader titulo="Usuários" />

            {isOpen && (
                <div className="fixed inset-0 z-40 bg-black/30 xl:hidden" onClick={toggleSidebar} />
            )}

            <Sidebar />

            <div className="xl:pl-60">
                <section className="max-w-4xl p-4 sm:p-6">
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-slate-500">
                            Gerencie os usuários com acesso ao sistema administrativo.
                        </p>
                        <button
                            type="button"
                            onClick={() => setMostrarForm(true)}
                            className="flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                        >
                            <Plus size={16} />
                            Novo usuário
                        </button>
                    </div>

                    {mostrarForm && (
                        <NovoUsuarioForm onClose={() => setMostrarForm(false)} onCreated={recarregar} />
                    )}

                    <UsuariosTabela usuarios={usuarios} />
                </section>
            </div>
        </main>
    )
}