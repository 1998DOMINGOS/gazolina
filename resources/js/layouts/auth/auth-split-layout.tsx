import { Fuel, MapPin, Shield, Truck } from 'lucide-react';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
}

export default function AuthSplitLayout({ children, title, description }: AuthLayoutProps) {
    const { name } = usePage<SharedData>().props;

    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            {/* Lado esquerdo - Painel Governamental */}
            <div className="relative hidden h-full flex-col justify-between p-10 text-white lg:flex"
                style={{
                    background: 'linear-gradient(135deg, #0f2744 0%, #1e3a5f 50%, #2a4a73 100%)',
                }}
            >
                {/* Padrão de fundo sutil */}
                <div className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                {/* Topo - Logo e nome */}
                <div className="relative z-20">
                    <Link href={route('home')} className="flex items-center gap-3 text-lg font-medium">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                            <Fuel className="h-6 w-6 text-amber-400" />
                        </div>
                        <div>
                            <span className="text-xl font-bold tracking-tight">FuelGuard</span>
                            <span className="ml-2 text-sm font-medium text-amber-400">Zaire</span>
                        </div>
                    </Link>
                </div>

                {/* Centro - Conteúdo principal */}
                <div className="relative z-20 my-auto">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold leading-tight tracking-tight mb-4">
                            Plataforma de Monitoramento<br />
                            <span className="text-amber-400">Inteligente de Combustível</span>
                        </h2>
                        <p className="text-base text-blue-100/80 max-w-md leading-relaxed">
                            Sistema oficial da Província do Zaire para controle, rastreamento e gestão 
                            de combustível em tempo real. Combate ao contrabando, desvios e desaparecimento.
                        </p>
                    </div>

                    {/* Stats visuais */}
                    <div className="grid grid-cols-3 gap-4 max-w-md">
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <Truck className="h-5 w-5 text-amber-400 mb-2" />
                            <div className="text-2xl font-bold">10+</div>
                            <div className="text-xs text-blue-200/70">Caminhões</div>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <MapPin className="h-5 w-5 text-amber-400 mb-2" />
                            <div className="text-2xl font-bold">12</div>
                            <div className="text-xs text-blue-200/70">Postos</div>
                        </div>
                        <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <Shield className="h-5 w-5 text-amber-400 mb-2" />
                            <div className="text-2xl font-bold">6</div>
                            <div className="text-xs text-blue-200/70">Municípios</div>
                        </div>
                    </div>
                </div>

                {/* Rodapé */}
                <div className="relative z-20">
                    <div className="flex items-center gap-3 text-sm text-blue-200/60">
                        <div className="h-px flex-1 bg-white/10" />
                        <span>República de Angola · Governo Provincial do Zaire · 2026</span>
                        <div className="h-px flex-1 bg-white/10" />
                    </div>
                </div>
            </div>

            {/* Lado direito - Formulário */}
            <div className="w-full lg:p-8" style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)' }}>
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px]">
                    {/* Logo mobile */}
                    <Link href={route('home')} className="relative z-20 flex items-center justify-center gap-3 lg:hidden">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a5f]">
                            <Fuel className="h-5 w-5 text-amber-400" />
                        </div>
                        <div>
                            <span className="text-lg font-bold text-[#1e3a5f]">FuelGuard</span>
                            <span className="ml-1 text-sm font-medium text-amber-600">Zaire</span>
                        </div>
                    </Link>

                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
                        <p className="text-muted-foreground text-sm text-balance">{description}</p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
