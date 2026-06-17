import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Viagens', href: '/viagens' },
    { title: 'Editar', href: '#' },
];

export default function Edit({ viagem, caminhoes, motoristas, postos, estados }: { viagem: any; caminhoes: any[]; motoristas: any[]; postos: any[]; estados: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        caminhao_id: String(viagem.caminhao_id),
        motorista_id: String(viagem.motorista_id),
        origem: viagem.origem,
        destino_posto_id: String(viagem.destino_posto_id),
        litros_saida: String(viagem.litros_saida),
        litros_chegada: viagem.litros_chegada ? String(viagem.litros_chegada) : '',
        data_saida: viagem.data_saida ? viagem.data_saida.slice(0, 16) : '',
        data_chegada: viagem.data_chegada ? viagem.data_chegada.slice(0, 16) : '',
        estado_viagem: viagem.estado_viagem,
        observacoes: viagem.observacoes || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('viagens.update', viagem.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Viagem" />
            <div className="flex flex-col gap-6 p-6 max-w-2xl">
                <h1 className="text-2xl font-bold">Editar Viagem</h1>
                <Card>
                    <CardHeader><CardTitle>Dados da Viagem</CardTitle></CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="caminhao_id">Caminhão</Label>
                                <Select value={data.caminhao_id} onValueChange={(v) => setData('caminhao_id', v)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        {caminhoes.map((c) => (
                                            <SelectItem key={c.id} value={String(c.id)}>{c.placa} - {c.modelo}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="motorista_id">Motorista</Label>
                                <Select value={data.motorista_id} onValueChange={(v) => setData('motorista_id', v)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        {motoristas.map((m) => (
                                            <SelectItem key={m.id} value={String(m.id)}>{m.nome}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="origem">Origem</Label>
                                <Input id="origem" value={data.origem} onChange={(e) => setData('origem', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="destino_posto_id">Destino</Label>
                                <Select value={data.destino_posto_id} onValueChange={(v) => setData('destino_posto_id', v)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        {postos.map((p) => (
                                            <SelectItem key={p.id} value={String(p.id)}>{p.nome}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="litros_saida">Litros Saída</Label>
                                    <Input id="litros_saida" type="number" value={data.litros_saida} onChange={(e) => setData('litros_saida', e.target.value)} />
                                </div>
                                <div>
                                    <Label htmlFor="litros_chegada">Litros Chegada</Label>
                                    <Input id="litros_chegada" type="number" value={data.litros_chegada} onChange={(e) => setData('litros_chegada', e.target.value)} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="data_saida">Data Saída</Label>
                                    <Input id="data_saida" type="datetime-local" value={data.data_saida} onChange={(e) => setData('data_saida', e.target.value)} />
                                </div>
                                <div>
                                    <Label htmlFor="data_chegada">Data Chegada</Label>
                                    <Input id="data_chegada" type="datetime-local" value={data.data_chegada} onChange={(e) => setData('data_chegada', e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="estado_viagem">Estado</Label>
                                <Select value={data.estado_viagem} onValueChange={(v) => setData('estado_viagem', v)}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {estados.map((e) => (
                                            <SelectItem key={e.value} value={e.value}>{e.value}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="observacoes">Observações</Label>
                                <Input id="observacoes" value={data.observacoes} onChange={(e) => setData('observacoes', e.target.value)} />
                            </div>
                            <Button type="submit" disabled={processing}>Atualizar</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
