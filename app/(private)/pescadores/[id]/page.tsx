import { Suspense } from "react";
import PescadorDetalhes from "./PescadorDetalhes";

export default function PescadorDetalhesPage() {
    return (
        <Suspense
            fallback={<p className="p-6 text-sm text-slate-500">Carregando...</p>}
        >
            <PescadorDetalhes />
        </Suspense>
    );
}