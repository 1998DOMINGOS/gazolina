import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    AlertTriangle,
    BarChart3,
    Droplets,
    Fuel,
    Gauge,
    MapPin,
    TrendingDown,
    TrendingUp,
    Truck,
} from 'lucide-react';
import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    stats: {
        totalRecebido: number;
        totalDistribuido: number;
        totalVendido: number;
        stockAtual: number;
        caminhoesEmRota: number;
        postosAtivos: number;
        alertasPendentes: number;
        alertasCriticos: number;
    };
    ultimasViagens: any[];
    ultimosAlertas: any[];
    consumoPorMunicipio: any[];
    consumoDiario: any[];
}

export default function Dashboard({ stats, ultimasViagens, ultimosAlertas, consumoPorMunicipio, consumoDiario }: DashboardProps) {
    const consumoMunicipioData = {
        labels: consumoPorMunicipio.map((c) => c.municipio),
        datasets: [
            {
                label: 'Stock (litros)',
                data: consumoPorMunicipio.map((c) => c.total),
                backgroundColor: 'rgba(59, 130, 246, 0.7)',
                borderColor: 'rgb(59, 130, 246)',
                borderWidth: 1,
            },
        ],
    };

    const consumoDiarioData = {
        labels: consumoDiario.map((c) => c.dia),
        datasets: [
            {
                label: 'Litros vendidos',
                data: consumoDiario.map((c) => c.total),
                borderColor: 'rgb(16, 185, 129)',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const formatNumber = (num: number) => new Intl.NumberFormat('pt-AO').format(num);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Monitoramento de Combustível
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Província do Zaire — Painel de controle em tempo real
                        </p>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Total Recebido</CardTitle>
                            <Fuel className="h-4 w-4 text-blue-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(stats.totalRecebido)} L</div>
                            <p className="text-xs text-slate-500">Combustível recebido provincial</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Total Distribuído</CardTitle>
                            <Truck className="h-4 w-4 text-emerald-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(stats.totalDistribuido)} L</div>
                            <p className="text-xs text-slate-500">Entregue aos postos</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Stock Atual</CardTitle>
                            <Droplets className="h-4 w-4 text-amber-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(stats.stockAtual)} L</div>
                            <p className="text-xs text-slate-500">Disponível nos postos</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Alertas Críticos</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.alertasCriticos}</div>
                            <p className="text-xs text-slate-500">Requerem atenção imediata</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Total Vendido</CardTitle>
                            <BarChart3 className="h-4 w-4 text-violet-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatNumber(stats.totalVendido)} L</div>
                            <p className="text-xs text-slate-500">Abastecimentos realizados</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Caminhões em Rota</CardTitle>
                            <Gauge className="h-4 w-4 text-cyan-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.caminhoesEmRota}</div>
                            <p className="text-xs text-slate-500">Ativamente em transporte</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Postos Ativos</CardTitle>
                            <MapPin className="h-4 w-4 text-teal-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.postosAtivos}</div>
                            <p className="text-xs text-slate-500">Operacionais na província</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Alertas Pendentes</CardTitle>
                            <TrendingUp className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.alertasPendentes}</div>
                            <p className="text-xs text-slate-500">Aguardando resolução</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Gráficos */}
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Consumo Diário</CardTitle>
                            <CardDescription>Litros vendidos nos últimos 30 dias</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Line data={consumoDiarioData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Stock por Município</CardTitle>
                            <CardDescription>Distribuição provincial de combustível</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Bar data={consumoMunicipioData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
                        </CardContent>
                    </Card>
                </div>

                {/* Tabelas */}
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Últimas Viagens</CardTitle>
                            <CardDescription>Registro recente de distribuição</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Caminhão</TableHead>
                                        <TableHead>Destino</TableHead>
                                        <TableHead>Litros</TableHead>
                                        <TableHead>Estado</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {ultimasViagens.map((viagem) => (
                                        <TableRow key={viagem.id}>
                                            <TableCell className="font-medium">{viagem.caminhao?.placa}</TableCell>
                                            <TableCell>{viagem.destino_posto?.nome}</TableCell>
                                            <TableCell>{formatNumber(viagem.litros_saida)} L</TableCell>
                                            <TableCell>
                                                <Badge variant={viagem.estado_viagem === 'concluida' ? 'default' : viagem.estado_viagem === 'em_rota' ? 'secondary' : 'outline'}>
                                                    {viagem.estado_viagem}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Alertas Recentes</CardTitle>
                            <CardDescription>Incidentes pendentes de resolução</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Tipo</TableHead>
                                        <TableHead>Título</TableHead>
                                        <TableHead>Nível</TableHead>
                                        <TableHead>Ação</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {ultimosAlertas.map((alerta) => (
                                        <TableRow key={alerta.id}>
                                            <TableCell className="font-medium">{alerta.tipo}</TableCell>
                                            <TableCell>{alerta.titulo}</TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        alerta.nivel === 'critico'
                                                            ? 'destructive'
                                                            : alerta.nivel === 'medio'
                                                              ? 'secondary'
                                                              : 'outline'
                                                    }
                                                >
                                                    {alerta.nivel}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Link href={route('alertas.show', alerta.id)} className="text-sm text-blue-600 hover:underline">
                                                    Ver
                                                </Link>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
