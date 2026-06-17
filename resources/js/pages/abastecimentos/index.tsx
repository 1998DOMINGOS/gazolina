import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Abastecimentos', href: '/abastecimentos' },
];

export default function Index({ abastecimentos }: { abastecimentos: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Abastecimentos" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Controle de Abastecimento</h1>
                    <Link href={route('abastecimentos.create')}>
                        <Button><Plus className="mr-2 h-4 w-4" /> Novo Abastecimento</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Registros de Abastecimento</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Posto</TableHead>
                                    <TableHead>Viatura</TableHead>
                                    <TableHead>Cliente</TableHead>
                                    <TableHead>Litros</TableHead>
                                    <TableHead>Valor</TableHead>
                                    <TableHead>Data</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {abastecimentos.data.map((a: any) => (
                                    <TableRow key={a.id}>
                                        <TableCell className="font-medium">{a.posto?.nome}</TableCell>
                                        <TableCell>{a.viatura_placa}</TableCell>
                                        <TableCell>{a.cliente_nome}</TableCell>
                                        <TableCell>{a.litros.toLocaleString()} L</TableCell>
                                        <TableCell>{a.valor?.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                        <TableCell>{new Date(a.data).toLocaleDateString('pt-AO')}</TableCell>
                                        <TableCell>
                                            <Link href={route('abastecimentos.show', a.id)} className="text-sm text-blue-600 hover:underline mr-3">Ver</Link>
                                            <Link href={route('abastecimentos.edit', a.id)} className="text-sm text-blue-600 hover:underline">Editar</Link>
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
