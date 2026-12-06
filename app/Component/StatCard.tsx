import { LucideIcon } from "lucide-react";

interface StatCardProps {
  titulo: string;
  valor: string | number;
  descricao: string;
  icone: LucideIcon;
  cor: string;
  fundo: string;
}

export default function StatCard({
  titulo,
  valor,
  descricao,
  icone: Icon,
  cor,
  fundo,
}: StatCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 transition-shadow hover:shadow-sm">
      <div
        className={`mb-3 flex size-9 items-center justify-center rounded-md ${fundo} ${cor}`}
      >
        <Icon size={19} />
      </div>

      <h2 className={`text-2xl font-bold ${cor}`}>
        {valor}
      </h2>

      <p className="mt-1 text-sm font-medium text-slate-800">
        {titulo}
      </p>

      <span className="text-xs text-slate-400">
        {descricao}
      </span>
    </div>
  );
}
