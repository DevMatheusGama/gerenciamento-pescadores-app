"use client";

import Link from "next/link";
import { useForm, type UseFormSetError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";

import {
    MUNICIPIO_PERMITIDO,
    pescadorSchema,
    type PescadorFormData,
} from "@/app/Component/cadastrar/pescadorSchema";

interface PescadorFormProps {
    defaultValues: PescadorFormData;
    onSubmit: (data: PescadorFormData, setError: UseFormSetError<PescadorFormData>) => Promise<void>;
    submitLabel: string;
    submittingLabel: string;
    serverError?: string | null;
    listHref?: string;
}

import { maskCep, maskCpf, maskTelefone } from "@/app/lib/masks";
import { FormField, inputClass } from "./FormField";
import { FormSection } from "./FormSection";

export default function PescadorForm({
    defaultValues,
    onSubmit,
    submitLabel,
    submittingLabel,
    serverError,
    listHref = "/pescadores",
}: PescadorFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        setError,
        formState: { errors, isSubmitting, isSubmitted },
    } = useForm<PescadorFormData>({
        resolver: zodResolver(pescadorSchema),
        defaultValues,
    });

    const masked = (name: "cpf" | "telefone" | "cep", mask: (v: string) => string) =>
        register(name, {
            onChange: (e) => setValue(name, mask(e.target.value), { shouldValidate: isSubmitted }),
        });

    return (
        <form
            onSubmit={handleSubmit((data) => onSubmit(data, setError))}
            noValidate
            className="max-w-3xl space-y-6 px-6 py-6 xl:ml-60"
        >
            <div className="flex items-center justify-between">
                <Link
                    href={listHref}
                    className="flex items-center gap-2 text-sm text-slate-600 transition hover:text-slate-900"
                >
                    <ArrowLeft size={16} />
                    Voltar para lista
                </Link>

                <div className="flex items-center gap-2">
                    <Link
                        href={listHref}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                        Cancelar
                    </Link>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60"
                    >
                        <Save size={16} />
                        {isSubmitting ? submittingLabel : submitLabel}
                    </button>
                </div>
            </div>

            {serverError && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {serverError}
                </p>
            )}

            <FormSection title="Dados Pessoais" description="Informações de identificação do pescador">
                <FormField label="Nome completo" required error={errors.nome?.message}>
                    <input
                        {...register("nome")}
                        placeholder="Ex.: José Antônio da Silva"
                        className={inputClass(!!errors.nome)}
                    />
                </FormField>

                <FormField label="CPF" required error={errors.cpf?.message} className="sm:w-[calc(50%-0.5rem)]">
                    <input
                        {...masked("cpf", maskCpf)}
                        inputMode="numeric"
                        placeholder="000.000.000-00"
                        className={inputClass(!!errors.cpf)}
                    />
                </FormField>
            </FormSection>

            <FormSection title="Contato" description="Informações para comunicação com o pescador">
                <FormField
                    label="Telefone / WhatsApp"
                    required
                    error={errors.telefone?.message}
                    className="sm:w-[calc(50%-0.5rem)]"
                >
                    <input
                        {...masked("telefone", maskTelefone)}
                        type="tel"
                        inputMode="tel"
                        placeholder="(00) 00000-0000"
                        className={inputClass(!!errors.telefone)}
                    />
                </FormField>
            </FormSection>

            <FormSection title="Endereço" description="Localização do pescador na região">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField label="Município" required error={errors.municipio?.message}>
                        <select {...register("municipio")} className={inputClass(!!errors.municipio)}>
                            <option value="" disabled>
                                Selecione o município
                            </option>
                            <option value={MUNICIPIO_PERMITIDO}>{MUNICIPIO_PERMITIDO}</option>
                        </select>
                    </FormField>
                    <FormField label="CEP" error={errors.cep?.message}>
                        <input
                            {...masked("cep", maskCep)}
                            inputMode="numeric"
                            placeholder="00000-000"
                            className={inputClass(!!errors.cep)}
                        />
                    </FormField>
                </div>

                <FormField label="Logradouro e número" error={errors.logradouroNumero?.message}>
                    <input
                        {...register("logradouroNumero")}
                        placeholder="Ex.: Rua das Palmeiras, 142"
                        className={inputClass(!!errors.logradouroNumero)}
                    />
                </FormField>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField label="Bairro / Localidade" required error={errors.bairro?.message}>
                        <input
                            {...register("bairro")}
                            placeholder="Ex.: Centro"
                            className={inputClass(!!errors.bairro)}
                        />
                    </FormField>
                    <FormField label="Complemento" error={errors.complemento?.message}>
                        <input
                            {...register("complemento")}
                            placeholder="Apto, bloco, referência..."
                            className={inputClass(!!errors.complemento)}
                        />
                    </FormField>
                </div>
            </FormSection>

            <FormSection title="Observações" description="Informações adicionais relevantes para o cadastro">
                <FormField label="Observações" error={errors.observacao?.message}>
                    <textarea
                        {...register("observacao")}
                        rows={3}
                        placeholder="Registre aqui informações pertinentes ao cadastro deste pescador..."
                        className={`${inputClass(!!errors.observacao)} resize-none`}
                    />
                </FormField>
            </FormSection>
        </form>
    );
}