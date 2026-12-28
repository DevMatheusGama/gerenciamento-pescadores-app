"use client"

import { api } from "@/app/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
    email: z.string().trim().email("Informe um e-mail válido"),
    password: z.string().min(6, "Use ao menos 6 caracteres"),
    name: z.string().trim().min(1, "Informe o nome completo"),
    role: z.enum(["ADMIN", "USER"]),
});

type NovoUsuario = z.infer<typeof schema>;

const descricaoPerfil = {
    ADMIN: "Pode alterar cadastros, registrar pagamentos e gerenciar usuários.",
    USER: "Acesso limitado, sem gerenciar usuários.",
};

const campo = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-sky-600 focus:outline-2 focus:outline-sky-600";

type Props = {
    onClose: () => void;
    onCreated: () => void;
};

export default function NovoUsuarioForm({ onClose, onCreated }: Props) {
    const [erro, setErro] = useState("")

    const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<NovoUsuario>({
        resolver: zodResolver(schema),
        defaultValues: { name: "", email: "", password: "", role: "USER" },
    })

    const role = useWatch({ control, name: "role" })

    async function salvar(dados: NovoUsuario) {
        setErro("")
        try {
            await api.post("/auth/register", dados)
            onCreated()
            onClose()
        } catch (error) {
            console.log(error)
            setErro("Não foi possível criar o usuário. Verifique os dados e tente novamente.")
        }
    }

    return (
        <form onSubmit={handleSubmit(salvar)} noValidate className="mb-4 rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-gray-900">Cadastrar usuário</h2>

            <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-slate-700">
                    Nome completo
                    <input {...register("name")} className={campo} autoComplete="off" />
                    {errors.name && <span className="text-xs text-red-600">{errors.name.message}</span>}
                </label>

                <label className="text-sm text-slate-700">
                    E-mail
                    <input type="email" {...register("email")} className={campo} autoComplete="off" />
                    {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
                </label>

                <label className="text-sm text-slate-700">
                    Senha inicial
                    <input type="password" {...register("password")} className={campo} autoComplete="new-password" />
                    <span className={`mt-1 block text-xs ${errors.password ? "text-red-600" : "text-slate-500"}`}>
                        {errors.password?.message ?? "Use ao menos 6 caracteres."}
                    </span>
                </label>

                <label className="text-sm text-slate-700">
                    Perfil de acesso
                    <select {...register("role")} className={campo}>
                        <option value="USER">Usuário</option>
                        <option value="ADMIN">Administrador</option>
                    </select>
                    <span className="mt-1 block text-xs text-slate-500">{descricaoPerfil[role]}</span>
                </label>
            </div>

            {erro && <p role="alert" className="mt-4 text-sm text-red-600">{erro}</p>}

            <div className="mt-5 flex justify-end gap-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                    Cancelar
                </button>
                <button type="submit" disabled={isSubmitting} className="rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-60">
                    {isSubmitting ? "Criando..." : "Criar usuário"}
                </button>
            </div>
        </form>
    )
}