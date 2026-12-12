import { z } from "zod";

export const MUNICIPIO_PERMITIDO = "Xique-Xique";

export function cpfValido(valor: string) {
    const cpf = valor.replace(/\D/g, "");
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    const calcDigito = (base: string, pesoInicial: number) => {
        const soma = base
            .split("")
            .reduce((acc, num, i) => acc + Number(num) * (pesoInicial - i), 0);
        const resto = (soma * 10) % 11;
        return resto === 10 ? 0 : resto;
    };

    return (
        calcDigito(cpf.slice(0, 9), 10) === Number(cpf[9]) &&
        calcDigito(cpf.slice(0, 10), 11) === Number(cpf[10])
    );
}

export const pescadorSchema = z.object({
    nome: z.string().trim().min(1, "Informe o nome completo"),
    cpf: z.string().min(1, "Informe o CPF").refine(cpfValido, "CPF inválido"),
    telefone: z
        .string()
        .min(1, "Informe o telefone")
        .refine((v) => [10, 11].includes(v.replace(/\D/g, "").length), "Telefone inválido"),
    municipio: z
        .string()
        .min(1, "Selecione o município")
        .refine(
            (v): boolean => v === MUNICIPIO_PERMITIDO,
            `Só é permitido o município de ${MUNICIPIO_PERMITIDO}`
        ),
    cep: z.string().refine((v) => v === "" || v.replace(/\D/g, "").length === 8, "CEP inválido"),
    logradouroNumero: z.string(),
    bairro: z.string().trim().min(1, "Informe o bairro / localidade"),
    complemento: z.string(),
    observacao: z.string(),
});

export type PescadorFormData = z.infer<typeof pescadorSchema>;

export const pescadorFormVazio: PescadorFormData = {
    nome: "",
    cpf: "",
    telefone: "",
    municipio: MUNICIPIO_PERMITIDO,
    cep: "",
    logradouroNumero: "",
    bairro: "",
    complemento: "",
    observacao: "",
};

export function toPescadorRequest(data: PescadorFormData) {
    return {
        nome: data.nome,
        cpf: data.cpf.replace(/\D/g, ""),
        contato: data.telefone,
        observacao: data.observacao.trim() || null,
        endereco: {
            municipio: data.municipio,
            bairro: data.bairro,
            cep: data.cep || null,
            logradouroNumero: data.logradouroNumero.trim() || null,
            complemento: data.complemento.trim() || null,
        },
    };
}