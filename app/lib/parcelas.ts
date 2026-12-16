import { ParcelaLinha, SituacaoParcela } from "@/app/types/types";

const MESES = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export const BADGE: Record<SituacaoParcela, string> = {
    pago: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pendente: "bg-amber-50 text-amber-700 border-amber-200",
};

export const LABEL: Record<SituacaoParcela, string> = {
    pago: "Pago",
    pendente: "Pendente",
};

export const formatarData = (iso: string | null) => {
    if (!iso) return "—";
    const [ano, mes, dia] = iso.slice(0, 10).split("-");
    return `${dia}/${mes}/${ano}`;
};

export const referencia = (p: ParcelaLinha) => MESES[p.mes - 1] ?? `Mês ${p.mes}`;

export const estaPago = (p: ParcelaLinha) => p.pago ?? !!p.dataPagamento;

export const situacaoDe = (p: ParcelaLinha): SituacaoParcela =>
    estaPago(p) ? "pago" : "pendente";
