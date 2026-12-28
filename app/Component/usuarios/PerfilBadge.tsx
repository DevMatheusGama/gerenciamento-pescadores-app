import { Shield } from "lucide-react";

export default function PerfilBadge({ roles }: { roles: string[] }) {
    const isAdmin = roles.some((role) => role.includes("ADMIN"))
    const estilo = isAdmin
        ? "bg-blue-50 text-blue-700 border-blue-100"
        : "bg-sky-100 text-sky-700 border-sky-200"

    return (
        <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${estilo}`}>
            <Shield size={12} />
            {isAdmin ? "Administrador" : "Usuário"}
        </span>
    )
}