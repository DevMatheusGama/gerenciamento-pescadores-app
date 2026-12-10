import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "@/app/lib/api";
import { Pescador } from "@/app/types/dashboard";

export type ResumoFinanceiro = {
    pagas: number;
    pendentes: number;
    totalPago: number;
    totalPendente: number;
};

export function usePescadorDetalhes(id: string) {
    const [pescador, setPescador] = useState<Pescador | null>(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    const carregar = useCallback(async () => {
        setLoading(true);
        setErro(null);
        try {
            const { data } = await api.get<Pescador>(`/pescadores/${id}`);
            setPescador(data);
        } catch {
            setErro("Não foi possível carregar os dados do pescador.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        carregar();
    }, [carregar]);

    const parcelas = useMemo(
        () => [...(pescador?.parcelas ?? [])].sort((a, b) => a.mes - b.mes),
        [pescador]
    );

    const resumo: ResumoFinanceiro = useMemo(() => {
        const pagas = parcelas.filter((p) => p.pago);
        const pendentes = parcelas.filter((p) => !p.pago);
        return {
            pagas: pagas.length,
            pendentes: pendentes.length,
            totalPago: pagas.reduce((s, p) => s + p.valor, 0),
            totalPendente: pendentes.reduce((s, p) => s + p.valor, 0),
        };
    }, [parcelas]);

    return { pescador, parcelas, resumo, loading, erro, carregar };
}