import { formatarAcesso } from "@/app/lib/format";
import { Usuario } from "@/app/types/types";
import { Mail } from "lucide-react";
import PerfilBadge from "./PerfilBadge";

function iniciais(name: string) {
    const partes = name.trim().split(/\s+/);
    return (partes[0][0] + (partes[1]?.[0] ?? "")).toUpperCase();
}

export default function UsuarioLinha({ usuario }: { usuario: Usuario }) {
    return (
        <tr className="hover:bg-gray-50">
            <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-xs font-bold text-sky-700">
                        {iniciais(usuario.name)}
                    </span>
                    <div>
                        <p className="font-medium text-gray-900">{usuario.name}</p>
                        <p className="flex items-center gap-1 text-xs text-gray-400">
                            <Mail size={12} />
                            {usuario.email}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-5 py-3">
                <PerfilBadge roles={usuario.roles} />
            </td>
            <td className="px-5 py-3 text-gray-500">{formatarAcesso(usuario.ultimoAcesso)}</td>
        </tr>
    )
}