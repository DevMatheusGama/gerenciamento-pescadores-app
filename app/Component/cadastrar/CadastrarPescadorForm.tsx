"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { UseFormSetError } from "react-hook-form";
import { api } from "@/app/lib/api";
import PescadorForm from "@/app/Component/cadastrar/PescadorForm";
import {
    pescadorFormVazio,
    toPescadorRequest,
    type PescadorFormData,
} from "@/app/Component/cadastrar/pescadorSchema";

export default function CadastrarPescadorForm() {
    const router = useRouter();
    const [serverError, setServerError] = useState<string | null>(null);

    async function handleSubmit(
        data: PescadorFormData,
        setError: UseFormSetError<PescadorFormData>
    ) {
        setServerError(null);

        try {
            await api.post("/pescadores", toPescadorRequest(data));

            router.push("/pescadores");
            router.refresh();
        } catch (err: any) {
            const status = err?.response?.status;

            if (status === 401 || status === 403)
                setServerError("Você não tem permissão para cadastrar pescadores.");
            else if (status === 409)
                setError("cpf", { message: "Já existe um pescador cadastrado com esse CPF" });
            else if (status === 400)
                setServerError("Dados inválidos. Revise os campos e tente novamente.");
            else
                setServerError("Não foi possível cadastrar o pescador. Tente novamente.");
        }
    }

    return (
        <PescadorForm
            defaultValues={pescadorFormVazio}
            onSubmit={handleSubmit}
            submitLabel="Cadastrar pescador"
            submittingLabel="Cadastrando..."
            serverError={serverError}
        />
    );
}