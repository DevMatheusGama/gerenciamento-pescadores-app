"use client"

import { CreditCard, LayoutDashboard, Settings, UserCog, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';

export default function SidebarNav() {

    const { toggleSidebar } = useSidebar()
    const { isAdmin, loading } = useAuth();

    const pathname = usePathname()

    type NavLinks = {
        href: string,
        label: string,
        icon: React.ReactNode;
        adminOnly?: boolean;
    }

    const navLinks: NavLinks[] = [
        { href: "/home", label: "Visão Geral", icon: <LayoutDashboard size={18} /> },
        { href: "/pescadores", label: "Pescadores", icon: <Users size={18} /> },
        { href: "/parcelas", label: "Parcelase Pagamentos", icon: <CreditCard size={18} /> },
        {
            href: "/usuarios",
            label: "Usuários",
            icon: <UserCog size={18} />,
            adminOnly: true
        },
        {
            href: "/configuracoes",
            label: "Configurações",
            icon: <Settings size={18} />,
            adminOnly: true
        },
    ];

    if (loading) return null;

    const linksPermitidos = navLinks.filter(
        link => !link.adminOnly || isAdmin
    );

    return (
        <nav className="mt-6">
            <ul className="flex flex-col gap-1">
                {linksPermitidos.map((link) => {

                    const ativo = pathname === link.href;

                    return (
                        <li key={link.href} onClick={toggleSidebar}>
                            <Link
                                href={link.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors duration-200
                                ${ativo
                                        ? "bg-sky-100 text-sky-700 font-medium"
                                        : "text-gray-600 hover:bg-sky-50/60 hover:text-gray-900"
                                    }`}
                            >
                                {link.icon}
                                <span>{link.label}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}