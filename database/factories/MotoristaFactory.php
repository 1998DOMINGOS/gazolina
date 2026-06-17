<?php

namespace Database\Factories;

use App\Enums\EstadoEntidade;
use App\Models\Motorista;
use Illuminate\Database\Eloquent\Factories\Factory;

class MotoristaFactory extends Factory
{
    protected $model = Motorista::class;

    public function definition(): array
    {
        return [
            'nome' => $this->faker->name(),
            'bi' => '00'.$this->faker->unique()->numerify('#########').'AO'.$this->faker->numerify('##'),
            'telefone' => '+2449'.$this->faker->numerify('########'),
            'morada' => $this->faker->address(),
            'fotografia' => null,
            'estado' => $this->faker->randomElement([EstadoEntidade::Ativo, EstadoEntidade::Inativo]),
        ];
    }
}
