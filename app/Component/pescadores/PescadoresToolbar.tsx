import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { useAuth } from "@/app/contexts/AuthContext";

type Props = {
    busca: string;
    onBuscaChange: (valor: string) => void;
};

export function PescadoresToolbar({ busca, onBuscaChange }: Props) {
    const { isAdmin } = useAuth();

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 w-full sm:max-w-sm rounded-lg border border-black/10 bg-white px-3 py-2.5">
                <Search size={16} className="text-black/40" />
                <input
                    type="text"
                    value={busca}
                    onChange={(e) => onBuscaChange(e.target.value)}
                    placeholder="Buscar por nome ou CPF..."
                    className="w-full bg-transparent text-sm text-black/80 outline-none placeholder:text-black/40"
                />
            </div>

            {isAdmin && <Link
                href="/cadastrar"
                className="flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
            >
                <Plus size={16} />
                Cadastrar pescador
            </Link>}
        </div>
    );
}