import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Postos', href: '/postos' },
    { title: 'Editar', href: '#' },
];

export default function Edit({ posto, municipios, estados }: { posto: any; municipios: string[]; estados: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        nome: posto.nome,
        localizacao: posto.localizacao,
        municipio: posto.municipio,
        responsavel: posto.responsavel,
        capacidade_stock: String(posto.capacidade_stock),
        stock_atual: String(posto.stock_atual),
        latitude: posto.latitude ? String(posto.latitude) : '',
        longitude: posto.longitude ? String(posto.longitude) : '',
        estado: posto.estado,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('postos.update', posto.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Posto" />
            <div className="flex flex-col gap-6 p-6 max-w-2xl">
                <h1 className="text-2xl font-bold">Editar Posto</h1>
                <Card>
                    <CardHeader><CardTitle>Dados do Posto</CardTitle></CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="nome">Nome</Label>
                                <Input id="nome" value={data.nome} onChange={(e) => setData('nome', e.target.value)} />
                                {errors.nome && <p className="text-sm text-red-600 mt-1">{errors.nome}</p>}
                            </div>
                            <div>
                                <Label htmlFor="localizacao">Localização</Label>
                                <Input id="localizacao" value={data.localizacao} onChange={(e) => setData('localizacao', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="municipio">Município</Label>
                                <Select value={data.municipio} onValueChange={(v) => setData('municipio', v)}>
                                    <SelectTrigger><SelectValue placeholder="Selecione..." /></SelectTrigger>
                                    <SelectContent>
                                        {municipios.map((m) => (
                                            <SelectItem key={m} value={m}>{m}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="responsavel">Responsável</Label>
                                <Input id="responsavel" value={data.responsavel} onChange={(e) => setData('responsavel', e.target.value)} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="capacidade_stock">Capacidade (L)</Label>
                                    <Input id="capacidade_stock" type="number" value={data.capacidade_stock} onChange={(e) => setData('capacidade_stock', e.target.value)} />
                                </div>
                                <div>
                                    <Label htmlFor="stock_atual">Stock Atual (L)</Label>
                                    <Input id="stock_atual" type="number" value={data.stock_atual} onChange={(e) => setData('stock_atual', e.target.value)} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="latitude">Latitude</Label>
                                    <Input id="latitude" value={data.latitude} onChange={(e) => setData('latitude', e.target.value)} />
                                </div>
                                <div>
                                    <Label htmlFor="longitude">Longitude</Label>
                                    <Input id="longitude" value={data.longitude} onChange={(e) => setData('longitude', e.target.value)} />
                                </div>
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
