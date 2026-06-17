import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Alertas', href: '/alertas' },
];

export default function Index({ alertas }: { alertas: any }) {
    const handleResolve = (id: number) => {
        router.post(route('alertas.resolve', id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Alertas" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Sistema de Alertas</h1>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Alertas de Monitoramento</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Tipo</TableHead>
                                    <TableHead>Título</TableHead>
                                    <TableHead>Nível</TableHead>
                                    <TableHead>Entidade</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead>Ações</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {alertas.data.map((a: any) => (
                                    <TableRow key={a.id}>
                                        <TableCell className="font-medium">{a.tipo}</TableCell>
                                        <TableCell>{a.titulo}</TableCell>
                                        <TableCell>
                                            <Badge variant={
                                                a.nivel === 'critico' ? 'destructive' :
                                                a.nivel === 'medio' ? 'secondary' : 'outline'
                                            }>
                                                {a.nivel}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {a.caminhao?.placa || a.posto?.nome || '—'}
                                        </TableCell>
                                        <TableCell>
                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                                                a.resolvido ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                                {a.resolvido ? 'Resolvido' : 'Pendente'}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <Link href={route('alertas.show', a.id)} className="text-sm text-blue-600 hover:underline mr-3">Ver</Link>
                                            {!a.resolvido && (
                                                <Button variant="ghost" size="sm" onClick={() => handleResolve(a.id)}>
                                                    Resolver
                                                </Button>
                                            )}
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
