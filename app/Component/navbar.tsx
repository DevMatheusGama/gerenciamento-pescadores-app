"use client"

import { CreditCard, LayoutDashboard, Settings, UserCog, Users } from 'lucide-react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';

const inter = Inter({ subsets: ['latin'] });

type NavLink = {
    href: string;
    label: string;
    icon: React.ReactNode;
    adminOnly?: boolean;
};

const navLinks: NavLink[] = [
    { href: "/home", label: "Visão Geral", icon: <LayoutDashboard size={18} /> },
    { href: "/pescadores", label: "Pescadores", icon: <Users size={18} /> },
    { href: "/parcelas", label: "Parcelas e Pagamentos", icon: <CreditCard size={18} /> },
    { href: "/usuarios", label: "Usuários", icon: <UserCog size={18} />, adminOnly: true },
];

export default function SidebarNav() {
    const { toggleSidebar } = useSidebar()
    const { isAdmin, loading } = useAuth();
    const pathname = usePathname()

    if (loading) return null;

    const linksPermitidos = navLinks.filter(
        link => !link.adminOnly || isAdmin
    );

    return (
        <nav className={`${inter.className} mt-6 antialiased`}>
            <ul className="flex flex-col gap-1">
                {linksPermitidos.map((link) => {
                    const ativo = pathname === link.href;

                    return (
                        <li key={link.href} onClick={toggleSidebar}>
                            <Link
                                href={link.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200
                                ${ativo
                                        ? "bg-blue-50 text-sky-700"
                                        : "text-gray-500 hover:bg-sky-50/60 hover:text-gray-900"
                                    }`}
                            >
                                {link.icon}
                                <span className="whitespace-nowrap">{link.label}</span>

                                {link.adminOnly && (
                                    <span className="ml-auto rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-sky-700">
                                        ADMIN
                                    </span>
                                )}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}