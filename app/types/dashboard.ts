export type Parcela = {
  parcela_id: string;
  nomePescador: string;
  nomeMes: string;
  mes: number;
  valor: number;
  pago: boolean;
  dataPagamento: string | null;
};

export type Pescador = {
  pescador_id: string;
  nome: string;
  parcelas: Parcela[];
};

export type PagamentoMes = {
  mes: string;
  valorPago: number;
  valorPendente: number;
};

export type Dashboard = {
  totalPescadores: number;
  parcelasPagas: number;
  parcelasPendentes: number;
  totalArrecadado: number;
  pagamentosPorMes: PagamentoMes[];
};

export type PagamentoRecente = {
  id: string;
  nome: string;
  referencia: string;
  valor: number;
  data: Date;
};