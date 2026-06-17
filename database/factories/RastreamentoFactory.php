<?php

namespace Database\Factories;

use App\Models\Caminhao;
use App\Models\Rastreamento;
use App\Models\Viagem;
use Illuminate\Database\Eloquent\Factories\Factory;

class RastreamentoFactory extends Factory
{
    protected $model = Rastreamento::class;

    public function definition(): array
    {
        return [
            'caminhao_id' => Caminhao::factory(),
            'viagem_id' => null,
            'latitude' => $this->faker->latitude(-7.5, -5.5),
            'longitude' => $this->faker->longitude(12.0, 14.5),
            'velocidade' => $this->faker->randomFloat(2, 0, 90),
            'status' => $this->faker->randomElement(['movimento', 'parado', 'descarga']),
            'registrado_em' => $this->faker->dateTimeBetween('-7 days', 'now'),
        ];
    }
}
