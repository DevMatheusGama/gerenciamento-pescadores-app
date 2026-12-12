"use client";


import PageHeader from "@/app/Component/PageHeader";
import { useSidebar } from "@/app/contexts/SidebarContext";
import CadastrarPescadorForm from "@/app/Component/cadastrar/CadastrarPescadorForm";
import Sidebar from "@/app/Component/Sidebar";

export default function CadastrarPescadorPage() {
    const { isOpen, toggleSidebar } = useSidebar();

    return (
        <main className="min-h-screen bg-slate-50">
            <Sidebar />

            <PageHeader
                titulo="Cadastrar Pescador"
                subtitulo="Preencha os dados para cadastrar um novo pescador"
            />

            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/30 xl:hidden"
                    onClick={toggleSidebar}
                />
            )}

            <CadastrarPescadorForm />
        </main>
    );
}