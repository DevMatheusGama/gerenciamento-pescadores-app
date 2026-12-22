import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { useAuth } from "@/app/contexts/AuthContext";

export default function HeroBanner() {
  const { isAdmin } = useAuth();
  return (
    <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-sky-600 via-sky-500 to-cyan-400 px-6 py-7 text-white shadow-sm sm:px-7">
      <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-32 right-24 size-72 rounded-full bg-white/5" />

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <span className="mb-3 inline-block rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
            Visão geral
          </span>
          <h2 className="text-2xl font-bold tracking-tight">
            Gestão da associação em um só lugar
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/90">
            Acompanhe associados, recebimentos e pendências para tomar decisões
            com mais agilidade.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/pescadores"
            className="flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20"
          >
            <Search size={16} />
            Buscar associado
          </Link>
          {isAdmin && <Link
            href="/cadastrar"
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-sky-600 shadow-sm transition hover:bg-sky-50"
          >
            <Plus size={16} />
            Novo pescador
          </Link>}
        </div>
      </div>
    </section>
  );
}