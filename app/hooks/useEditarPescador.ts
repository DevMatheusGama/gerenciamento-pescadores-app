import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { MUNICIPIO_PERMITIDO, PescadorFormData, toPescadorRequest } from "../Component/cadastrar/pescadorSchema";
import { maskCep, maskCpf, maskTelefone } from "../lib/masks";

interface PescadorResponse {
    nome: string;
    cpf: string;
    contato: string;
    observacao: string | null;
    endereco: {
        municipio: string;
        bairro: string;
        CEP?: string | null;
        cep?: string | null;
        logradouroNumero?: string | null;
        complemento?: string | null;
    };
}

export function useEditarPescador() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const [defaultValues, setDefaultValues] = useState<PescadorFormData | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [serverError, setServerError] = useState<string | null>(null);

    useEffect(() => {
        let ativo = true;

        api.get<PescadorResponse>(`/pescadores/${id}`)
            .then(({ data }) => {
                if (!ativo) return;

                setDefaultValues({
                    nome: data.nome,
                    cpf: maskCpf(data.cpf),
                    telefone: maskTelefone(data.contato ?? ""),
                    municipio: data.endereco.municipio === MUNICIPIO_PERMITIDO ? data.endereco.municipio : "",
                    cep: maskCep(data.endereco.CEP ?? data.endereco.cep ?? ""),
                    logradouroNumero: data.endereco.logradouroNumero ?? "",
                    bairro: data.endereco.bairro ?? "",
                    complemento: data.endereco.complemento ?? "",
                    observacao: data.observacao ?? "",
                });
            })
            .catch((err) => {
                if (!ativo) return;
                setLoadError(
                    err?.response?.status === 404
                        ? "Pescador não encontrado."
                        : "Não foi possível carregar os dados do pescador."
                );
            });

        return () => {
            ativo = false;
        };
    }, [id]);

    async function handleSubmit(
        data: PescadorFormData,
        setError: (name: "cpf", error: { message: string }) => void
    ) {
        setServerError(null);

        try {
            await api.put(`/pescadores/${id}`, toPescadorRequest(data));

            router.push("/pescadores");
            router.refresh();
        } catch (err: any) {
            const status = err?.response?.status;

            if (status === 401 || status === 403) {
                setServerError("Você não tem permissão para editar pescadores.");
            } else if (status === 409) {
                setError("cpf", { message: "Já existe outro pescador com esse CPF" });
            } else if (status === 400) {
                setServerError("Dados inválidos. Revise os campos e tente novamente.");
            } else {
                setServerError("Não foi possível salvar as alterações. Tente novamente.");
            }
        }
    }

    return {
        handleSubmit,
        loadError,
        defaultValues,
        serverError 
    }
}