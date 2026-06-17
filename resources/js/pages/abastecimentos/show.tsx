import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Abastecimentos', href: '/abastecimentos' },
    { title: 'Detalhes', href: '#' },
];

export default function Show({ abastecimento }: { abastecimento: any }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Abastecimento #${abastecimento.id}`} />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center gap-4">
                    <Link href={route('abastecimentos.index')} className="text-slate-500 hover:text-slate-900">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-2xl font-bold">Abastecimento #{abastecimento.id}</h1>
                </div>

                <Card>
                    <CardHeader><CardTitle>Detalhes do Abastecimento</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between"><span className="text-slate-500">Posto:</span> <span className="font-medium">{abastecimento.posto?.nome}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Viatura:</span> <span className="font-medium">{abastecimento.viatura_placa}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Cliente:</span> <span className="font-medium">{abastecimento.cliente_nome}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Documento:</span> <span className="font-medium">{abastecimento.cliente_documento || '—'}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Litros:</span> <span className="font-medium">{abastecimento.litros?.toLocaleString()} L</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Valor:</span> <span className="font-medium">{abastecimento.valor?.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Data:</span> <span className="font-medium">{new Date(abastecimento.data).toLocaleString('pt-AO')}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">QR Code:</span> <span className="font-medium font-mono text-xs">{abastecimento.qr_code}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Estado:</span>
                            <Badge variant={abastecimento.estado === 'confirmado' ? 'default' : 'secondary'}>{abastecimento.estado}</Badge>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
