import { Download, Filter, Search } from "lucide-react";
import { FiltroParcela } from "@/app/hooks/useParcelasPage";

type Props = {
    busca: string;
    onBusca: (v: string) => void;
    filtro: FiltroParcela;
    onFiltro: (v: FiltroParcela) => void;
};

export default function ParcelasToolbar({ busca, onBusca, filtro, onFiltro }: Props) {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full max-w-xs flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    value={busca}
                    onChange={(e) => onBusca(e.target.value)}
                    placeholder="Buscar por pescador ou referência..."
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-sky-500"
                />
            </div>

            <div className="relative">
                <Filter size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select
                    value={filtro}
                    onChange={(e) => onFiltro(e.target.value as FiltroParcela)}
                    className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm outline-none focus:border-sky-500"
                >
                    <option value="todas">Todas</option>
                    <option value="pago">Pagas</option>
                    <option value="pendente">Pendentes</option>
                </select>
            </div>
        </div>
    );
}