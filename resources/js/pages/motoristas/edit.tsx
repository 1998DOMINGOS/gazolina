import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Motoristas', href: '/motoristas' },
    { title: 'Editar', href: '#' },
];

export default function Edit({ motorista, estados }: { motorista: any; estados: any[] }) {
    const { data, setData, put, processing, errors } = useForm({
        nome: motorista.nome,
        bi: motorista.bi,
        telefone: motorista.telefone,
        morada: motorista.morada || '',
        estado: motorista.estado,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('motoristas.update', motorista.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Editar Motorista" />
            <div className="flex flex-col gap-6 p-6 max-w-2xl">
                <h1 className="text-2xl font-bold">Editar Motorista</h1>
                <Card>
                    <CardHeader><CardTitle>Dados do Motorista</CardTitle></CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="nome">Nome Completo</Label>
                                <Input id="nome" value={data.nome} onChange={(e) => setData('nome', e.target.value)} />
                                {errors.nome && <p className="text-sm text-red-600 mt-1">{errors.nome}</p>}
                            </div>
                            <div>
                                <Label htmlFor="bi">Bilhete de Identidade</Label>
                                <Input id="bi" value={data.bi} onChange={(e) => setData('bi', e.target.value)} />
                                {errors.bi && <p className="text-sm text-red-600 mt-1">{errors.bi}</p>}
                            </div>
                            <div>
                                <Label htmlFor="telefone">Telefone</Label>
                                <Input id="telefone" value={data.telefone} onChange={(e) => setData('telefone', e.target.value)} />
                            </div>
                            <div>
                                <Label htmlFor="morada">Morada</Label>
                                <Input id="morada" value={data.morada} onChange={(e) => setData('morada', e.target.value)} />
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
