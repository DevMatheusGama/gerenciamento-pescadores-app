import { useMemo, useState } from "react";
import { Pescador } from "@/app/types/dashboard";
import { contarPagas } from "@/app/lib/format";

export const POR_PAGINA = 8;

export type SortKey = "nome" | "pagas" | "cadastro";
export type SortDir = "asc" | "desc";

export function useTabelaPescadores(pescadores: Pescador[]) {
    const [busca, setBuscaState] = useState("");
    const [pagina, setPagina] = useState(1);
    const [sortKey, setSortKey] = useState<SortKey>("nome");
    const [sortDir, setSortDir] = useState<SortDir>("asc");

    function setBusca(valor: string) {
        setBuscaState(valor);
        setPagina(1);
    }

    function handleSort(key: SortKey) {
        if (sortKey === key) {
            setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        } else {
            setSortKey(key);
            setSortDir("asc");
        }
        setPagina(1);
    }

    const filtrados = useMemo(() => {
        const termo = busca.trim().toLowerCase();
        const termoCpf = termo.replace(/\D/g, "");

        const lista = pescadores.filter(
            (p) =>
                termo === "" ||
                p.nome.toLowerCase().includes(termo) ||
                (termoCpf !== "" && p.cpf.replace(/\D/g, "").includes(termoCpf))
        );

        return [...lista].sort((a, b) => {
            let cmp = 0;
            if (sortKey === "nome") cmp = a.nome.localeCompare(b.nome, "pt-BR");
            if (sortKey === "pagas") cmp = contarPagas(a) - contarPagas(b);
            if (sortKey === "cadastro")
                cmp = (a.dataCadastro ?? "").localeCompare(b.dataCadastro ?? "");
            return sortDir === "asc" ? cmp : -cmp;
        });
    }, [pescadores, busca, sortKey, sortDir]);

    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
    const inicio = (pagina - 1) * POR_PAGINA;
    const visiveis = filtrados.slice(inicio, inicio + POR_PAGINA);

    return {
        busca,
        setBusca,
        pagina,
        setPagina,
        sortKey,
        sortDir,
        handleSort,
        totalFiltrados: filtrados.length,
        totalPaginas,
        inicio,
        visiveis,
    };
}