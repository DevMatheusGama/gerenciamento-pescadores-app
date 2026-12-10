type Props = {
    valor: string;
    label: string;
    cor?: string;
};

export default function Indicador({ valor, label, cor = "text-slate-900" }: Props) {
    return (
        <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-3">
            <p className={`text-xl font-bold ${cor}`}>{valor}</p>
            <p className="mt-0.5 text-xs text-slate-500">{label}</p>
        </div>
    );
}