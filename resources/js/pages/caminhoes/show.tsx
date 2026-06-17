import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Caminhões', href: '/caminhoes' },
    { title: 'Detalhes', href: '#' },
];

export default function Show({ caminhao }: { caminhao: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Caminhão ${caminhao.placa}`} />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={route('caminhoes.index')} className="text-slate-500 hover:text-slate-900">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-2xl font-bold">Caminhão {caminhao.placa}</h1>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informações Gerais</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between"><span className="text-slate-500">Placa:</span> <span className="font-medium">{caminhao.placa}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Modelo:</span> <span className="font-medium">{caminhao.modelo}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Capacidade:</span> <span className="font-medium">{caminhao.capacidade_litros.toLocaleString()} L</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Motorista:</span> <span className="font-medium">{caminhao.motorista?.nome || '—'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">GPS IMEI:</span> <span className="font-medium">{caminhao.gps_imei || '—'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Estado:</span>
                                <Badge variant={caminhao.estado === 'ativo' ? 'default' : 'secondary'}>{caminhao.estado}</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Histórico de Viagens</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Destino</TableHead>
                                        <TableHead>Litros</TableHead>
                                        <TableHead>Estado</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {caminhao.viagens?.slice(0, 5).map((v: any) => (
                                        <TableRow key={v.id}>
                                            <TableCell>{v.destino_posto?.nome}</TableCell>
                                            <TableCell>{v.litros_saida?.toLocaleString()} L</TableCell>
                                            <TableCell><Badge variant="outline">{v.estado_viagem}</Badge></TableCell>
                                        </TableRow>
                                    )) || (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center text-slate-500">Sem viagens registradas</TableCell>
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
