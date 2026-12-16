import { BADGE, LABEL } from "@/app/lib/parcelas";
import { SituacaoParcela } from "@/app/types/types";

export default function BadgeSituacao({ situacao }: { situacao: SituacaoParcela }) {
    return (
        <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${BADGE[situacao]}`}>
            {LABEL[situacao]}
        </span>
    );
}