import { useMemo, useState } from "react";
import { useParcelas } from "@/app/hooks/useParcelas";
import { api } from "@/app/lib/api";
import { estaPago, referencia, situacaoDe } from "@/app/lib/parcelas";
import { ParcelaLinha, SituacaoParcela } from "@/app/types/types";

export type FiltroParcela = "todas" | SituacaoParcela;

export function useParcelasPage() {
    const { parcelas, carregando, recarregar } = useParcelas();

    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState<FiltroParcela>("todas");

    const [selecionada, setSelecionada] = useState<ParcelaLinha | null>(null);
    const [pagando, setPagando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    const totais = useMemo(() => {
        const arrecadado = parcelas.filter(estaPago).reduce((s, p) => s + p.valor, 0);
        const pendente = parcelas.filter((p) => !estaPago(p)).reduce((s, p) => s + p.valor, 0);
        return { arrecadado, pendente, total: parcelas.length };
    }, [parcelas]);

    const filtradas = useMemo(() => {
        const termo = busca.trim().toLowerCase();
        return parcelas.filter((p) => {
            const okBusca =
                !termo ||
                p.pescador_nome.toLowerCase().includes(termo) ||
                referencia(p).toLowerCase().includes(termo);
            const okFiltro = filtro === "todas" || situacaoDe(p) === filtro;
            return okBusca && okFiltro;
        });
    }, [parcelas, busca, filtro]);

    async function confirmarPagamento() {
        if (!selecionada) return;
        setPagando(true);
        setErro(null);
        try {
            await api.patch(`/pescadores/${selecionada.pescador_id}/parcelas/${selecionada.mes}/pagar`);
            setSelecionada(null);
            await recarregar();
        } catch {
            setErro("Não foi possível registrar o pagamento. Tente novamente.");
        } finally {
            setPagando(false);
        }
    }

    function fecharModal() {
        if (pagando) return;
        setSelecionada(null);
        setErro(null);
    }

    return {
        carregando,
        filtradas,
        totais,
        busca, setBusca,
        filtro, setFiltro,
        selecionada, setSelecionada,
        pagando,
        erro,
        confirmarPagamento,
        fecharModal,
    };
}