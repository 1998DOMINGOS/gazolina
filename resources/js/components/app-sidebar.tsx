import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import {
    AlertTriangle,
    BarChart3,
    BookOpen,
    Fuel,
    Gauge,
    LayoutGrid,
    Map,
    MapPin,
    Receipt,
    ShieldAlert,
    Truck,
    Users,
} from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Mapa Inteligente',
        url: '/mapa',
        icon: Map,
    },
    {
        title: 'Caminhões',
        url: '/caminhoes',
        icon: Truck,
    },
    {
        title: 'Motoristas',
        url: '/motoristas',
        icon: Users,
    },
    {
        title: 'Viagens',
        url: '/viagens',
        icon: Gauge,
    },
    {
        title: 'Postos',
        url: '/postos',
        icon: MapPin,
    },
    {
        title: 'Abastecimentos',
        url: '/abastecimentos',
        icon: Fuel,
    },
    {
        title: 'Alertas',
        url: '/alertas',
        icon: AlertTriangle,
    },
    {
        title: 'Relatórios',
        url: '/relatorios',
        icon: BarChart3,
    },
    {
        title: 'Auditoria',
        url: '/auditoria',
        icon: ShieldAlert,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Documentação',
        url: '#',
        icon: BookOpen,
    },
    {
        title: 'Suporte Técnico',
        url: '#',
        icon: Receipt,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
