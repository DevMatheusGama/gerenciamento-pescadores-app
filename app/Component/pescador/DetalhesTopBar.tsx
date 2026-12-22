"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { useAuth } from "@/app/contexts/AuthContext";

type Props = {
    id: string;
};

export function DetalhesTopBar({ id }: Props) {
    const router = useRouter();

    const { isAdmin } = useAuth();

    return (
        <div className="flex items-center justify-between">
            <button
                onClick={() => router.push("/pescadores")}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
            >
                <ArrowLeft size={16} />
                Voltar para lista
            </button>
            
            {isAdmin && <button
                onClick={() => router.push(`/pescadores/${id}/editar`)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
                <Pencil size={14} />
                Editar cadastro
            </button>}
        </div>
    );
}