"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { api } from "@/app/lib/api";

interface DeletePescadorButtonProps {
  id: string | number;
  nome: string;
  onDeleted?: (id: string | number) => void;
}

export function DeletePescadorButton({ id, nome, onDeleted }: DeletePescadorButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setLoading(true);
    setError(null);

    try {
      await api.delete(`/pescadores/${id}`);

      setOpen(false);
      onDeleted?.(id);
      router.refresh(); 
    } catch (err: any) {
      const status = err?.response?.status;

      if (status === 403 || status === 401) {
        setError("Você não tem permissão para excluir este pescador.");
      } else if (status === 404) {
        setError("Pescador não encontrado.");
      } else {
        setError("Não foi possível excluir o pescador. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Excluir pescador"
        aria-label={`Excluir ${nome}`}
        className="rounded-md p-1.5 text-slate-300 transition-colors hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 size={16} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => !loading && setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold text-slate-900">Excluir pescador</h2>
            <p className="mt-2 text-sm text-slate-600">
              Tem certeza que deseja excluir <strong>{nome}</strong>? Essa ação não pode ser
              desfeita.
            </p>

            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={loading}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={loading}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {loading && <Loader2 size={14} className="animate-spin" />}
                {loading ? "Excluindo..." : "Excluir"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}