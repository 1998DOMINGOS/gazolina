import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Caminhões', href: '/caminhoes' },
];

export default function Index({ caminhoes }: { caminhoes: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Caminhões" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Gestão de Caminhões</h1>
                    <Link href={route('caminhoes.create')}>
                        <Button><Plus className="mr-2 h-4 w-4" /> Novo Caminhão</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Lista de Caminhões</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Placa</TableHead>
                                    <TableHead>Modelo</TableHead>
                                    <TableHead>Capacidade</TableHead>
                                    <TableHead>Motorista</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {caminhoes.data.map((c: any) => (
                                    <TableRow key={c.id}>
                                        <TableCell className="font-medium">{c.placa}</TableCell>
                                        <TableCell>{c.modelo}</TableCell>
                                        <TableCell>{c.capacidade_litros.toLocaleString()} L</TableCell>
                                        <TableCell>{c.motorista?.nome || '—'}</TableCell>
                                        <TableCell>
                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                                                c.estado === 'ativo' ? 'bg-green-100 text-green-700' :
                                                c.estado === 'manutencao' ? 'bg-amber-100 text-amber-700' :
                                                'bg-red-100 text-red-700'
                                            }`}>
                                                {c.estado}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <Link href={route('caminhoes.show', c.id)} className="text-sm text-blue-600 hover:underline mr-3">Ver</Link>
                                            <Link href={route('caminhoes.edit', c.id)} className="text-sm text-blue-600 hover:underline">Editar</Link>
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
