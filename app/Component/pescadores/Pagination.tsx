import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = {
    pagina: number;
    totalPaginas: number;
    onChange: (pagina: number) => void;
};

export function Pagination({ pagina, totalPaginas, onChange }: Props) {
    return (
        <div className="flex items-center justify-between border-t border-black/10 px-4 py-3">
            <span className="text-xs text-black/40">
                Página {pagina} de {totalPaginas}
            </span>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => onChange(Math.max(1, pagina - 1))}
                    disabled={pagina === 1}
                    className="p-1.5 text-black/40 hover:text-black/70 disabled:opacity-40 disabled:hover:text-black/40"
                    aria-label="Página anterior"
                >
                    <ArrowLeft size={16} />
                </button>

                {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                    <button
                        key={n}
                        onClick={() => onChange(n)}
                        className={`h-8 w-8 rounded-md text-sm font-medium transition-colors ${
                            n === pagina
                                ? "bg-sky-600 text-white"
                                : "text-black/60 hover:bg-gray-100"
                        }`}
                    >
                        {n}
                    </button>
                ))}

                <button
                    onClick={() => onChange(Math.min(totalPaginas, pagina + 1))}
                    disabled={pagina === totalPaginas}
                    className="p-1.5 text-black/40 hover:text-black/70 disabled:opacity-40 disabled:hover:text-black/40"
                    aria-label="Próxima página"
                >
                    <ArrowRight size={16} />
                </button>
            </div>
        </div>
    );
}