import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Alertas', href: '/alertas' },
    { title: 'Detalhes', href: '#' },
];

export default function Show({ alerta }: { alerta: any }) {
    const handleResolve = () => {
        router.post(route('alertas.resolve', alerta.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Alerta #${alerta.id}`} />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={route('alertas.index')} className="text-slate-500 hover:text-slate-900">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-2xl font-bold">Alerta #{alerta.id}</h1>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Detalhes do Alerta</CardTitle>
                        {!alerta.resolvido && (
                            <Button onClick={handleResolve}>Marcar como Resolvido</Button>
                        )}
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between"><span className="text-slate-500">Tipo:</span> <span className="font-medium">{alerta.tipo}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Título:</span> <span className="font-medium">{alerta.titulo}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Mensagem:</span> <span className="font-medium">{alerta.mensagem}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Nível:</span>
                            <Badge variant={alerta.nivel === 'critico' ? 'destructive' : alerta.nivel === 'medio' ? 'secondary' : 'outline'}>{alerta.nivel}</Badge>
                        </div>
                        <div className="flex justify-between"><span className="text-slate-500">Caminhão:</span> <span className="font-medium">{alerta.caminhao?.placa || '—'}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Posto:</span> <span className="font-medium">{alerta.posto?.nome || '—'}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Estado:</span>
                            <Badge variant={alerta.resolvido ? 'default' : 'secondary'}>{alerta.resolvido ? 'Resolvido' : 'Pendente'}</Badge>
                        </div>
                        {alerta.resolvido && (
                            <>
                                <div className="flex justify-between"><span className="text-slate-500">Resolvido em:</span> <span className="font-medium">{new Date(alerta.resolvido_em).toLocaleString('pt-AO')}</span></div>
                                <div className="flex justify-between"><span className="text-slate-500">Resolvido por:</span> <span className="font-medium">{alerta.resolvedor?.name || '—'}</span></div>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
