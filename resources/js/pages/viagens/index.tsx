import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Viagens', href: '/viagens' },
];

export default function Index({ viagens }: { viagens: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Viagens" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Controle de Viagens</h1>
                    <Link href={route('viagens.create')}>
                        <Button><Plus className="mr-2 h-4 w-4" /> Nova Viagem</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Lista de Viagens</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Caminhão</TableHead>
                                    <TableHead>Destino</TableHead>
                                    <TableHead>Saída</TableHead>
                                    <TableHead>Chegada</TableHead>
                                    <TableHead>Diferença</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {viagens.data.map((v: any) => (
                                    <TableRow key={v.id}>
                                        <TableCell className="font-medium">{v.caminhao?.placa}</TableCell>
                                        <TableCell>{v.destino_posto?.nome}</TableCell>
                                        <TableCell>{v.litros_saida?.toLocaleString()} L</TableCell>
                                        <TableCell>{v.litros_chegada ? `${v.litros_chegada.toLocaleString()} L` : '—'}</TableCell>
                                        <TableCell>
                                            {v.litros_diferenca !== null ? (
                                                <span className={v.litros_diferenca > 100 ? 'text-red-600 font-medium' : 'text-green-600'}>
                                                    {v.litros_diferenca > 0 ? `-${v.litros_diferenca.toLocaleString()} L` : '0 L'}
                                                </span>
                                            ) : '—'}
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                                                v.estado_viagem === 'concluida' ? 'bg-green-100 text-green-700' :
                                                v.estado_viagem === 'em_rota' ? 'bg-blue-100 text-blue-700' :
                                                v.estado_viagem === 'com_perda' ? 'bg-red-100 text-red-700' :
                                                'bg-slate-100 text-slate-700'
                                            }`}>
                                                {v.estado_viagem}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <Link href={route('viagens.show', v.id)} className="text-sm text-blue-600 hover:underline mr-3">Ver</Link>
                                            <Link href={route('viagens.edit', v.id)} className="text-sm text-blue-600 hover:underline">Editar</Link>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
