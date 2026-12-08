import { SortKey, SortDir } from "@/app/hooks/useTabelaPescadores";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";


type Props = {
    label: string;
    col?: SortKey;
    sortKey: SortKey;
    sortDir: SortDir;
    onSort: (key: SortKey) => void;
};

export function SortableTh({ label, col, sortKey, sortDir, onSort }: Props) {
    return (
        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-black/40">
            {col ? (
                <button
                    onClick={() => onSort(col)}
                    className="flex items-center gap-1 uppercase hover:text-black/60"
                >
                    {label}
                    {sortKey !== col ? (
                        <ChevronsUpDown size={12} className="text-black/30" />
                    ) : sortDir === "asc" ? (
                        <ArrowUp size={12} className="text-black/50" />
                    ) : (
                        <ArrowDown size={12} className="text-black/50" />
                    )}
                </button>
            ) : (
                label
            )}
        </th>
    );
}