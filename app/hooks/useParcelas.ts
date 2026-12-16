import { useCallback, useEffect, useState } from "react";
import { api } from "@/app/lib/api";
import { ParcelaLinha } from "../types/types";

export function useParcelas() {
    const [parcelas, setParcelas] = useState<ParcelaLinha[]>([]);
    const [carregando, setCarregando] = useState(true);

    const carregar = useCallback(async () => {
        try {
            const response = await api.get<ParcelaLinha[]>("/parcelas");
            setParcelas(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregar();
    }, [carregar]);

    return { parcelas, carregando, recarregar: carregar };
}