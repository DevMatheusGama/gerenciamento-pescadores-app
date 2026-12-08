import { SortKey, SortDir } from "@/app/hooks/useTabelaPescadores";
import { Pescador } from "@/app/types/dashboard";
import { SortableTh } from "./SortableTh";
import { PescadorRow } from "./PescadorRow";
import { Pagination } from "./Pagination";

type Props = {
    pescadores: Pescador[];
    sortKey: SortKey;
    sortDir: SortDir;
    onSort: (key: SortKey) => void;
    onDeleted?: (id: string | number) => void;
    pagina: number;
    totalPaginas: number;
    onPageChange: (pagina: number) => void;
};

export function PescadoresTable({
    pescadores,
    sortKey,
    sortDir,
    onSort,
    onDeleted,
    pagina,
    totalPaginas,
    onPageChange,
}: Props) {
    const th = { sortKey, sortDir, onSort };

    return (
        <div className="rounded-xl border border-black/10 bg-white overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-225 text-sm">
                    <thead className="border-b border-black/10">
                        <tr>
                            <SortableTh label="Nome" col="nome" {...th} />
                            <SortableTh label="CPF" {...th} />
                            <SortableTh label="Telefone" {...th} />
                            <SortableTh label="Município" {...th} />
                            <SortableTh label="Pagas / Pend." col="pagas" {...th} />
                            <SortableTh label="Cadastro" col="cadastro" {...th} />
                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-black/40">
                                Ações
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {pescadores.map((p) => (
                            <PescadorRow
                                key={p.pescador_id}
                                pescador={p}
                                onDeleted={onDeleted}
                            />
                        ))}

                        {pescadores.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-4 py-10 text-center text-black/40">
                                    Nenhum pescador encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination
                pagina={pagina}
                totalPaginas={totalPaginas}
                onChange={onPageChange}
            />
        </div>
    );
}