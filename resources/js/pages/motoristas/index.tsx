import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Motoristas', href: '/motoristas' },
];

export default function Index({ motoristas }: { motoristas: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Motoristas" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Gestão de Motoristas</h1>
                    <Link href={route('motoristas.create')}>
                        <Button><Plus className="mr-2 h-4 w-4" /> Novo Motorista</Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Lista de Motoristas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nome</TableHead>
                                    <TableHead>BI</TableHead>
                                    <TableHead>Telefone</TableHead>
                                    <TableHead>Morada</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {motoristas.data.map((m: any) => (
                                    <TableRow key={m.id}>
                                        <TableCell className="font-medium">{m.nome}</TableCell>
                                        <TableCell>{m.bi}</TableCell>
                                        <TableCell>{m.telefone}</TableCell>
                                        <TableCell>{m.morada || '—'}</TableCell>
                                        <TableCell>
                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                                                m.estado === 'ativo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                                {m.estado}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <Link href={route('motoristas.show', m.id)} className="text-sm text-blue-600 hover:underline mr-3">Ver</Link>
                                            <Link href={route('motoristas.edit', m.id)} className="text-sm text-blue-600 hover:underline">Editar</Link>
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
