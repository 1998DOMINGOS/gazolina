<?php

namespace Database\Factories;

use App\Enums\EstadoViagem;
use App\Models\Caminhao;
use App\Models\Motorista;
use App\Models\Posto;
use App\Models\Viagem;
use Illuminate\Database\Eloquent\Factories\Factory;

class ViagemFactory extends Factory
{
    protected $model = Viagem::class;

    public function definition(): array
    {
        $estado = $this->faker->randomElement(EstadoViagem::cases());
        $litrosSaida = $this->faker->numberBetween(5000, 45000);
        $litrosChegada = in_array($estado, [EstadoViagem::Concluida, EstadoViagem::ComPerda, EstadoViagem::ComDesvio])
            ? $litrosSaida - $this->faker->numberBetween(0, 500)
            : null;
        $dataSaida = $this->faker->dateTimeBetween('-30 days', '-1 day');
        $dataChegada = in_array($estado, [EstadoViagem::Concluida, EstadoViagem::ComPerda, EstadoViagem::ComDesvio])
            ? (clone $dataSaida)->modify('+'.$this->faker->numberBetween(2, 12).' hours')
            : null;

        return [
            'caminhao_id' => Caminhao::factory(),
            'motorista_id' => Motorista::factory(),
            'origem' => 'Depósito Central - Mbanza Kongo',
            'destino_posto_id' => Posto::factory(),
            'litros_saida' => $litrosSaida,
            'litros_chegada' => $litrosChegada,
            'data_saida' => $dataSaida,
            'data_chegada' => $dataChegada,
            'estado_viagem' => $estado,
            'observacoes' => null,
        ];
    }
}
