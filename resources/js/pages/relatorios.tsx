import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { FileBarChart, FileSpreadsheet, Fuel, MapPin, TrendingDown, Truck } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Relatórios', href: '/relatorios' },
];

export default function Relatorios() {
    const relatorios = [
        { titulo: 'Consumo Provincial', descricao: 'Análise de consumo por período e município', icon: Fuel },
        { titulo: 'Stock por Posto', descricao: 'Níveis de stock e abastecimento', icon: MapPin },
        { titulo: 'Perdas e Desvios', descricao: 'Identificação de perdas durante transporte', icon: TrendingDown },
        { titulo: 'Viagens Detalhadas', descricao: 'Registro completo de todas as viagens', icon: Truck },
        { titulo: 'Postos Suspeitos', descricao: 'Análise de comportamento anormal', icon: FileBarChart },
        { titulo: 'Abastecimentos', descricao: 'Histórico completo de vendas', icon: FileSpreadsheet },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Relatórios" />
            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold">Relatórios Inteligentes</h1>
                    <p className="text-sm text-slate-500">Geração e exportação de relatórios governamentais</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {relatorios.map((rel) => {
                        const Icon = rel.icon;
                        return (
                            <Card key={rel.titulo}>
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-blue-50 p-2 dark:bg-blue-900">
                                            <Icon className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-base">{rel.titulo}</CardTitle>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="mb-4">{rel.descricao}</CardDescription>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm">PDF</Button>
                                        <Button variant="outline" size="sm">Excel</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </AppLayout>
    );
}
