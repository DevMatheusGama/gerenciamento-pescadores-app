"use client";

import { Menu } from "lucide-react";
import { useSidebar } from "@/app/contexts/SidebarContext";

type Props = { titulo: string; subtitulo?: string };

export default function PageHeader({ titulo, subtitulo }: Props) {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-5 xl:ml-60">
      <button
        onClick={toggleSidebar}
        aria-label="Abrir menu"
        className="text-slate-500 transition hover:text-sky-600 xl:hidden"
      >
        <Menu size={22} />
      </button>

      <div>
        <h1 className="text-lg font-semibold text-slate-800">{titulo}</h1>
        {subtitulo && (
          <p className="hidden text-xs text-slate-500 sm:block">{subtitulo}</p>
        )}
      </div>
    </header>
  );
}