import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Auditoria', href: '/auditoria' },
];

export default function Auditoria() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Auditoria" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="h-8 w-8 text-blue-600" />
                    <div>
                        <h1 className="text-2xl font-bold">Auditoria e Logs</h1>
                        <p className="text-sm text-slate-500">Registro de atividades e alterações no sistema</p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Histórico de Auditoria</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Data</TableHead>
                                    <TableHead>Usuário</TableHead>
                                    <TableHead>Ação</TableHead>
                                    <TableHead>Entidade</TableHead>
                                    <TableHead>IP</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                                        Módulo de auditoria em desenvolvimento. Logs serão exibidos aqui.
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
