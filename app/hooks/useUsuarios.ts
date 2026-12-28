
import { api } from "@/app/lib/api";
import { useCallback, useEffect, useState } from "react";
import { Usuario } from "../types/types";

export function useUsuarios() {
    const [usuarios, setUsuarios] = useState<Usuario[]>([])

    const recarregar = useCallback(async () => {
        try {
            const response = await api.get<Usuario[]>("/usuarios")
            setUsuarios(response.data)
        } catch (error) {
            console.log(error)
        }
    }, [])

    useEffect(() => {
        recarregar()
    }, [recarregar])

    return { usuarios, recarregar }
}