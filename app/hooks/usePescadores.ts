import { useCallback, useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import { Pescador } from "@/app/types/dashboard";

export function usePescadores() {
    const [pescadores, setPescadores] = useState<Pescador[]>([]);

    const carregar = useCallback(async () => {
        try {
            const response = await api.get<Pescador[]>("/pescadores");
            setPescadores(response.data);
        } catch (error) {
            console.log(error);
        }
    }, []);

    useEffect(() => {
        carregar();
    }, [carregar]);

    const remover = useCallback((id: string | number) => {
        setPescadores((prev) => prev.filter((p) => p.pescador_id !== id));
    }, []);

    return { pescadores, remover, recarregar: carregar };
}