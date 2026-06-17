import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Viagens', href: '/viagens' },
    { title: 'Detalhes', href: '#' },
];

export default function Show({ viagem }: { viagem: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Viagem #${viagem.id}`} />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={route('viagens.index')} className="text-slate-500 hover:text-slate-900">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-2xl font-bold">Viagem #{viagem.id}</h1>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader><CardTitle>Informações da Viagem</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between"><span className="text-slate-500">Caminhão:</span> <span className="font-medium">{viagem.caminhao?.placa}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Motorista:</span> <span className="font-medium">{viagem.motorista?.nome}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Origem:</span> <span className="font-medium">{viagem.origem}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Destino:</span> <span className="font-medium">{viagem.destino_posto?.nome}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Litros Saída:</span> <span className="font-medium">{viagem.litros_saida?.toLocaleString()} L</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Litros Chegada:</span> <span className="font-medium">{viagem.litros_chegada ? `${viagem.litros_chegada.toLocaleString()} L` : '—'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Diferença:</span>
                                <span className={`font-medium ${viagem.litros_diferenca > 100 ? 'text-red-600' : 'text-green-600'}`}>
                                    {viagem.litros_diferenca !== null ? `${viagem.litros_diferenca.toLocaleString()} L` : '—'}
                                </span>
                            </div>
                            <div className="flex justify-between"><span className="text-slate-500">Estado:</span>
                                <Badge variant={viagem.estado_viagem === 'concluida' ? 'default' : 'secondary'}>{viagem.estado_viagem}</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Observações</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-slate-600">{viagem.observacoes || 'Sem observações registradas.'}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
