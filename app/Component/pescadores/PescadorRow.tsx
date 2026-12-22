import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { Pescador } from "@/app/types/types";
import { contarPagas, contarPendentes, formatarData } from "@/app/lib/format";
import { DeletePescadorButton } from "@/app/Component/pescadores/DeletePescadorButton";
import { useAuth } from "@/app/contexts/AuthContext";

type Props = {
    pescador: Pescador;
    onDeleted?: (id: string | number) => void;
};

export function PescadorRow({ pescador: p, onDeleted }: Props) {
    const pagas = contarPagas(p);
    const pendentes = contarPendentes(p);

    const { isAdmin } = useAuth();

    return (
        <tr className="border-b border-black/5 last:border-0 hover:bg-gray-50/60">
            <td className="px-4 py-4">
                <p className="font-medium text-black/90">{p.nome}</p>
                <p className="text-xs text-black/40">ID {p.pescador_id}</p>
            </td>
            <td className="px-4 py-4 font-mono text-xs text-black/50">{p.cpf}</td>
            <td className="px-4 py-4 text-black/60">{p?.contato}</td>
            <td className="px-4 py-4 text-black/60">{p?.endereco?.municipio}</td>
            <td className="px-4 py-4 text-xs font-semibold">
                <span className="text-green-700">{pagas} pagas</span>
                <span className="mx-1.5 font-normal text-black/30">/</span>
                <span className={pendentes > 0 ? "text-orange-600" : "text-black/40"}>
                    {pendentes} pend.
                </span>
            </td>
            <td className="px-4 py-4 text-black/50">{formatarData(p.dataCadastro)}</td>
            <td className="px-4 py-4">
                <div className="flex items-center justify-end gap-3 text-black/30">
                    <Link
                        href={`/pescadores/${p.pescador_id}`}
                        className="hover:text-black/60"
                        aria-label="Visualizar"
                    >
                        <Eye size={16} />
                    </Link>

                    {isAdmin &&
                        <Link
                            href={`/pescadores/${p.pescador_id}/editar`}
                            className="hover:text-black/60"
                            aria-label="Editar"
                        >
                            <Pencil size={16} />
                        </Link>}

                    {isAdmin &&
                        <DeletePescadorButton
                            id={p.pescador_id}
                            nome={p.nome}
                            onDeleted={onDeleted}
                        />}
                </div>
            </td>
        </tr>
    );
}