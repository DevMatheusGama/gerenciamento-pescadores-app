import { brl } from "@/app/lib/format";

type Props = {
    arrecadado: number;
    pendente: number;
    total: number;
};

function CardResumo({ valor, titulo, cor }: { valor: string | number; titulo: string; cor: string }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className={`text-xl font-semibold ${cor}`}>{valor}</p>
            <p className="text-sm text-slate-500">{titulo}</p>
        </div>
    );
}

export default function ParcelasResumo({ arrecadado, pendente, total }: Props) {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <CardResumo valor={brl(arrecadado)} titulo="Total arrecadado" cor="text-emerald-700" />
            <CardResumo valor={brl(pendente)} titulo="Total pendente" cor="text-amber-700" />
            <CardResumo valor={total} titulo="Total de parcelas" cor="text-sky-600" />
        </div>
    );
}