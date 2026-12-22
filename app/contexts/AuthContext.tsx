
"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";
import { UsuarioResponse } from "../types/types";
import { api } from "../lib/api";

interface AuthContextType {
    usuario: UsuarioResponse | null;
    roles: string[];
    isAdmin: boolean;
    loading: boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [usuario, setUsuario] = useState<UsuarioResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function carregarUsuario() {
            try {
                const response = await api.get<UsuarioResponse>(
                    "/usuarios/me"
                );

                setUsuario(response.data);

            } catch (error) {
                setUsuario(null);
            } finally {
                setLoading(false);
            }
        }

        carregarUsuario();
    }, []);

    const roles = usuario?.roles ?? [];

    const isAdmin = roles.includes("ROLE_ADMIN");

    function logout() {
        setUsuario(null);
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                roles,
                isAdmin,
                loading,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth deve ser usado dentro de AuthProvider");
    }

    return context;
}

