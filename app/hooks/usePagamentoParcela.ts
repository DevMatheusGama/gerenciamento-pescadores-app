import { useState } from "react";
import { api } from "@/app/lib/api";
import { Parcela } from "@/app/types/dashboard";

export function usePagamentoParcela(id: string, aoPagar: () => Promise<void> | void) {
    const [parcelaSelecionada, setParcelaSelecionada] = useState<Parcela | null>(null);
    const [pagando, setPagando] = useState(false);
    const [erroPagamento, setErroPagamento] = useState<string | null>(null);

    async function confirmarPagamento() {
        if (!parcelaSelecionada) return;
        setPagando(true);
        setErroPagamento(null);
        try {
            await api.patch(`/pescadores/${id}/parcelas/${parcelaSelecionada.mes}/pagar`);
            setParcelaSelecionada(null);
            await aoPagar();
        } catch {
            setErroPagamento("Não foi possível registrar o pagamento. Tente novamente.");
        } finally {
            setPagando(false);
        }
    }

    function fecharModal() {
        if (pagando) return;
        setParcelaSelecionada(null);
        setErroPagamento(null);
    }

    return {
        parcelaSelecionada,
        selecionarParcela: setParcelaSelecionada,
        pagando,
        erroPagamento,
        confirmarPagamento,
        fecharModal,
    };
}