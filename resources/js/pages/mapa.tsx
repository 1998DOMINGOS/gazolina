import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Mapa Inteligente', href: '/mapa' },
];

// Ícones customizados para postos e caminhões
const postoIcon = new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448609.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const caminhaoIcon = new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3448/3448636.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

export default function Mapa() {
    // Coordenadas aproximadas da Província do Zaire
    const center: [number, number] = [-6.3, 13.2];

    // Dados demo para o mapa
    const postos = [
        { id: 1, nome: 'Posto Mbanza Kongo', lat: -6.267, lng: 14.233, stock: 85 },
        { id: 2, nome: 'Posto Soyo', lat: -6.133, lng: 12.367, stock: 62 },
        { id: 3, nome: 'Posto N\'Zeto', lat: -7.233, lng: 12.867, stock: 45 },
        { id: 4, nome: 'Posto Cuimba', lat: -6.667, lng: 13.867, stock: 90 },
        { id: 5, nome: 'Posto Tomboco', lat: -6.533, lng: 13.200, stock: 30 },
    ];

    const caminhoes = [
        { id: 1, placa: 'LD-12-34-AA', lat: -6.4, lng: 13.5, velocidade: 65 },
        { id: 2, placa: 'LD-56-78-BB', lat: -6.1, lng: 12.8, velocidade: 0 },
        { id: 3, placa: 'LD-90-12-CC', lat: -6.8, lng: 13.9, velocidade: 80 },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Mapa Inteligente" />
            <div className="flex flex-col gap-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold">Mapa Inteligente</h1>
                    <p className="text-sm text-slate-500">Monitoramento em tempo real da Província do Zaire</p>
                </div>

                <Card className="overflow-hidden">
                    <CardHeader>
                        <CardTitle>Mapa de Operações</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="h-[600px] w-full">
                            <MapContainer center={center} zoom={9} style={{ height: '100%', width: '100%' }}>
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                {postos.map((posto) => (
                                    <Marker key={posto.id} position={[posto.lat, posto.lng]} icon={postoIcon}>
                                        <Popup>
                                            <div className="p-2">
                                                <h3 className="font-bold">{posto.nome}</h3>
                                                <p className="text-sm">Stock: {posto.stock}%</p>
                                            </div>
                                        </Popup>
                                    </Marker>
                                ))}
                                {caminhoes.map((caminhao) => (
                                    <Marker key={caminhao.id} position={[caminhao.lat, caminhao.lng]} icon={caminhaoIcon}>
                                        <Popup>
                                            <div className="p-2">
                                                <h3 className="font-bold">{caminhao.placa}</h3>
                                                <p className="text-sm">Velocidade: {caminhao.velocidade} km/h</p>
                                            </div>
                                        </Popup>
                                    </Marker>
                                ))}
                            </MapContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
