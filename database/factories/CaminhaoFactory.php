<?php

namespace Database\Factories;

use App\Enums\EstadoEntidade;
use App\Models\Caminhao;
use App\Models\Motorista;
use Illuminate\Database\Eloquent\Factories\Factory;

class CaminhaoFactory extends Factory
{
    protected $model = Caminhao::class;

    public function definition(): array
    {
        return [
            'placa' => $this->faker->unique()->regexify('[A-Z]{2}[0-9]{2}-[0-9]{2}-[A-Z]{2}'),
            'modelo' => $this->faker->randomElement(['Mercedes Actros', 'Volvo FH', 'Scania R450', 'DAF XF', 'Iveco Stralis']),
            'capacidade_litros' => $this->faker->randomElement([20000, 30000, 40000, 50000]),
            'motorista_id' => Motorista::factory(),
            'gps_imei' => $this->faker->unique()->numerify('################'),
            'estado' => EstadoEntidade::Ativo,
            'foto' => null,
        ];
    }
}
