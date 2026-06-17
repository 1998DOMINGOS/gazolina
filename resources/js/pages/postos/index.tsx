import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Postos', href: '/postos' },
];

export default function Index({ postos }: { postos: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Postos" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Gestão de Postos</h1>
                    <Link href={route('postos.create')}>
                        <Button><Plus className="mr-2 h-4 w-4" /> Novo Posto</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Lista de Postos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nome</TableHead>
                                    <TableHead>Município</TableHead>
                                    <TableHead>Responsável</TableHead>
                                    <TableHead>Stock</TableHead>
                                    <TableHead>Capacidade</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {postos.data.map((p: any) => (
                                    <TableRow key={p.id}>
                                        <TableCell className="font-medium">{p.nome}</TableCell>
                                        <TableCell>{p.municipio}</TableCell>
                                        <TableCell>{p.responsavel}</TableCell>
                                        <TableCell>
                                            <div className="w-full">
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span>{p.stock_atual.toLocaleString()} L</span>
                                                    <span>{Math.round((p.stock_atual / p.capacidade_stock) * 100)}%</span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-slate-200">
                                                    <div
                                                        className="h-2 rounded-full bg-blue-600"
                                                        style={{ width: `${(p.stock_atual / p.capacidade_stock) * 100}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{p.capacidade_stock.toLocaleString()} L</TableCell>
                                        <TableCell>
                                            <Link href={route('postos.show', p.id)} className="text-sm text-blue-600 hover:underline mr-3">Ver</Link>
                                            <Link href={route('postos.edit', p.id)} className="text-sm text-blue-600 hover:underline">Editar</Link>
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
