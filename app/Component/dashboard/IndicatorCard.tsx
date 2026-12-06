import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  titulo: string;
  valor: string | number;
  rodape: ReactNode;
  icone: LucideIcon;
  cor: string;   
  fundo: string; 
  selo?: ReactNode;
};

export default function IndicatorCard({ titulo, valor, rodape, icone: Icone, cor, fundo, selo }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-600">{titulo}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{valor}</p>
        </div>
        <span className={`flex size-10 items-center justify-center rounded-xl ${fundo} ${cor}`}>
          <Icone size={18} />
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-[11px] text-slate-400">{rodape}</span>
        {selo}
      </div>
    </div>
  );
}