import { Pescador } from "../types/types";

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export const formatCpf = (cpf: string) =>
    cpf
        .replace(/\D/g, "")
        .replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");

        
export const formatarData = (data?: string | null) =>
    data ? new Date(data).toLocaleDateString("pt-BR") : "—";

export const formatarMoeda = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function formatarMes(mes: string) {
  if (/^\d{4}-\d{2}/.test(mes) || /^\d{1,2}$/.test(mes)) {
    const n = Number(/(\d{1,2})$/.exec(mes)?.[1]);
    if (n >= 1 && n <= 12) return MESES[n - 1];
  }
  return mes;
}

export function formatarEixo(valor: number) {
  if (valor === 0) return "0";
  if (valor >= 1000) {
    return `${(valor / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`;
  }
  return valor.toLocaleString("pt-BR");
}

export function maximoBonito(valor: number) {
  if (valor <= 0) return 100;
  const exp = Math.pow(10, Math.floor(Math.log10(valor)));
  const nice = [1, 2, 2.5, 5, 10].find((n) => valor / exp <= n) ?? 10;
  return nice * exp;
}

export const contarPagas = (p: Pescador) =>
    (p.parcelas ?? []).filter((parcela) => parcela.pago).length;

export const contarPendentes = (p: Pescador) =>
    (p.parcelas ?? []).filter((parcela) => !parcela.pago).length;

export const brl = (valor?: number | null) =>
    (valor ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const formatarAcesso = (data: string | null) =>
    data
        ? new Date(data).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
        : "Nunca acessou";