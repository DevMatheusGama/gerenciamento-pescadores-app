import { Usuario } from "@/app/types/types";
import UsuarioLinha from "./UsuarioLinha";


export default function UsuariosTabela({ usuarios }: { usuarios: Usuario[] }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-160 text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-400">
                    <tr>
                        <th className="px-5 py-3 font-semibold">Usuário</th>
                        <th className="px-5 py-3 font-semibold">Perfil</th>
                        <th className="px-5 py-3 font-semibold">Último acesso</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {usuarios.map((usuario) => (
                        <UsuarioLinha key={usuario.id} usuario={usuario} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}