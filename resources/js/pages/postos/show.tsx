import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Postos', href: '/postos' },
    { title: 'Detalhes', href: '#' },
];

export default function Show({ posto }: { posto: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={posto.nome} />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={route('postos.index')} className="text-slate-500 hover:text-slate-900">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-2xl font-bold">{posto.nome}</h1>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader><CardTitle>Informações do Posto</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between"><span className="text-slate-500">Localização:</span> <span className="font-medium">{posto.localizacao}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Município:</span> <span className="font-medium">{posto.municipio}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Responsável:</span> <span className="font-medium">{posto.responsavel}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Capacidade:</span> <span className="font-medium">{posto.capacidade_stock.toLocaleString()} L</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Stock Atual:</span> <span className="font-medium">{posto.stock_atual.toLocaleString()} L</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Estado:</span>
                                <Badge variant={posto.estado === 'ativo' ? 'default' : 'secondary'}>{posto.estado}</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Abastecimentos Recentes</CardTitle></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Viatura</TableHead>
                                        <TableHead>Litros</TableHead>
                                        <TableHead>Data</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {posto.abastecimentos?.slice(0, 5).map((a: any) => (
                                        <TableRow key={a.id}>
                                            <TableCell>{a.viatura_placa}</TableCell>
                                            <TableCell>{a.litros?.toLocaleString()} L</TableCell>
                                            <TableCell>{new Date(a.data).toLocaleDateString('pt-AO')}</TableCell>
                                        </TableRow>
                                    )) || (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center text-slate-500">Sem abastecimentos</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
