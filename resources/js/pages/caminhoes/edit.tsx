import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Caminhões', href: '/caminhoes' },
    { title: 'Editar', href: '#' },
];

export default function Edit({ caminhao, motoristas, estados }: { caminhao: any; motoristas: any[]; estados: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        placa: caminhao.placa,
        modelo: caminhao.modelo,
        capacidade_litros: String(caminhao.capacidade_litros),
        motorista_id: caminhao.motorista_id ? String(caminhao.motorista_id) : '',
        gps_imei: caminhao.gps_imei || '',
        estado: caminhao.estado,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('caminhoes.update', caminhao.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Caminhão" />
            <div className="flex flex-col gap-6 p-6 max-w-2xl">
                <h1 className="text-2xl font-bold">Editar Caminhão</h1>

                <Card>
                    <CardHeader>
                        <CardTitle>Dados do Caminhão</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="placa">Placa</Label>
                                <Input id="placa" value={data.placa} onChange={(e) => setData('placa', e.target.value)} />
                                {errors.placa && <p className="text-sm text-red-600 mt-1">{errors.placa}</p>}
                            </div>
                            <div>
                                <Label htmlFor="modelo">Modelo</Label>
                                <Input id="modelo" value={data.modelo} onChange={(e) => setData('modelo', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="capacidade_litros">Capacidade (litros)</Label>
                                <Input id="capacidade_litros" type="number" value={data.capacidade_litros} onChange={(e) => setData('capacidade_litros', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="motorista_id">Motorista</Label>
                                <Select value={data.motorista_id} onValueChange={(v) => setData('motorista_id', v)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">Nenhum</SelectItem>
                                        {motoristas.map((m) => (
                                            <SelectItem key={m.id} value={String(m.id)}>{m.nome}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="gps_imei">GPS IMEI</Label>
                                <Input id="gps_imei" value={data.gps_imei} onChange={(e) => setData('gps_imei', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="estado">Estado</Label>
                                <Select value={data.estado} onValueChange={(v) => setData('estado', v)}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {estados.map((e) => (
                                            <SelectItem key={e.value} value={e.value}>{e.value}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button type="submit" disabled={processing}>Atualizar</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
