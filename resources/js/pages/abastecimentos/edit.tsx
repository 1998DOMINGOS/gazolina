import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Abastecimentos', href: '/abastecimentos' },
    { title: 'Editar', href: '#' },
];

export default function Edit({ abastecimento, postos }: { abastecimento: any; postos: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        posto_id: String(abastecimento.posto_id),
        viatura_placa: abastecimento.viatura_placa,
        cliente_nome: abastecimento.cliente_nome,
        cliente_documento: abastecimento.cliente_documento || '',
        litros: String(abastecimento.litros),
        valor: String(abastecimento.valor),
        data: abastecimento.data ? abastecimento.data.slice(0, 16) : '',
        estado: abastecimento.estado,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('abastecimentos.update', abastecimento.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Abastecimento" />
            <div className="flex flex-col gap-6 p-6 max-w-2xl">
                <h1 className="text-2xl font-bold">Editar Abastecimento</h1>
                <Card>
                    <CardHeader><CardTitle>Dados do Abastecimento</CardTitle></CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="posto_id">Posto</Label>
                                <Select value={data.posto_id} onValueChange={(v) => setData('posto_id', v)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        {postos.map((p) => (
                                            <SelectItem key={p.id} value={String(p.id)}>{p.nome}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="viatura_placa">Placa da Viatura</Label>
                                <Input id="viatura_placa" value={data.viatura_placa} onChange={(e) => setData('viatura_placa', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="cliente_nome">Nome do Cliente</Label>
                                <Input id="cliente_nome" value={data.cliente_nome} onChange={(e) => setData('cliente_nome', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="cliente_documento">Documento do Cliente</Label>
                                <Input id="cliente_documento" value={data.cliente_documento} onChange={(e) => setData('cliente_documento', e.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="litros">Litros</Label>
                                    <Input id="litros" type="number" value={data.litros} onChange={(e) => setData('litros', e.target.value)} />
                                </div>
                                <div>
                                    <Label htmlFor="valor">Valor (Kz)</Label>
                                    <Input id="valor" type="number" value={data.valor} onChange={(e) => setData('valor', e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="data">Data</Label>
                                <Input id="data" type="datetime-local" value={data.data} onChange={(e) => setData('data', e.target.value)} />
                            </div>
                            <Button type="submit" disabled={processing}>Atualizar</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
