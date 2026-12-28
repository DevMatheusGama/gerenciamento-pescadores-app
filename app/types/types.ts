export type SituacaoParcela = "pago" | "pendente";

export type ParcelaLinha = {
    pescador_id: string | number;
    pescador_nome: string;
    mes: number;          
    valor: number;
    pago: boolean;
    dataPagamento: string | null;
};

export type Endereco = {
    municipio: string;
    bairro: string;
    CEP?: string;
    logradouroNumero?: string;
    complemento?: string;
};

export type Parcela = {
    parcela_id: number | string;
    nomePescador?: string;
    nomeMes: string;
    mes: number;
    valor: number;
    pago: boolean;
    dataPagamento?: string | null;
};

export type Pescador = {
    pescador_id: string;
    nome: string;
    cpf: string;
    contato?: string;
    observacao?: string | null;
    endereco?: Endereco;
    dataCadastro?: string;
    parcelas?: Parcela[];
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
}

export type LoginResponse = {
  token: string;
  roles: string[];
}

export type Usuario = {
    id: number;
    name: string;
    email: string;
    ultimoAcesso: string | null;
    roles: string[];
};