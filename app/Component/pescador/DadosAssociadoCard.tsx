import { MapPin, Phone, User } from "lucide-react";
import Campo from "@/app/Component/pescador/Campo";
import { formatCpf, formatarData } from "@/app/lib/format";
import { Pescador } from "@/app/types/dashboard";

type Props = {
    pescador: Pescador;
};

export function DadosAssociadoCard({ pescador }: Props) {
    const { endereco } = pescador;

    return (
        <section className="rounded-xl border border-slate-200 bg-white">
            <header className="flex items-center gap-2 border-b border-slate-100 px-5 py-3 text-xs font-semibold tracking-wide text-slate-500">
                <User size={14} />
                DADOS DO ASSOCIADO
            </header>

            <div className="divide-y divide-slate-100 px-5">
                <Campo label="Nome completo">
                    <span className="font-semibold text-slate-900">{pescador.nome}</span>
                </Campo>

                <Campo label="CPF">
                    <span className="font-mono text-sm text-slate-800">
                        {formatCpf(pescador.cpf)}
                    </span>
                </Campo>

                <Campo label="Telefone" icon={<Phone size={12} />}>
                    <span className="text-slate-900">{pescador.contato}</span>
                </Campo>

                {endereco && (
                    <Campo label="Endereço" icon={<MapPin size={12} />}>
                        <div className="text-sm leading-relaxed text-slate-900">
                            <p>
                                {endereco.logradouroNumero}, {endereco.bairro}
                            </p>
                            {endereco.complemento && <p>{endereco.complemento}</p>}
                            <p>{endereco.municipio}</p>
                            <p>CEP {endereco.CEP}</p>
                        </div>
                    </Campo>
                )}

                {pescador.observacao && (
                    <Campo label="Observação">
                        <span className="text-sm text-slate-900">{pescador.observacao}</span>
                    </Campo>
                )}

                <Campo label="Cadastrado em">
                    <span className="text-sm text-slate-900">
                        {formatarData(pescador.dataCadastro)}
                    </span>
                </Campo>
            </div>
        </section>
    );
}